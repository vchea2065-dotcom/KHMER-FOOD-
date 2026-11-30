import 'dotenv/config';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'fs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { getDataDirs, initDatabase, type DbCategoryRow, type DbMenuItemRow } from './src/server/db.ts';

const PORT = Number(process.env.PORT || 3000);
const JWT_SECRET = process.env.JWT_SECRET || crypto.randomBytes(32).toString('hex');

const db = initDatabase();
const { uploadsDir } = getDataDirs();

interface AdminJwtPayload {
  sub: string;
  username: string;
}

interface AuthenticatedRequest extends Request {
  admin?: AdminJwtPayload;
}

function mapCategory(row: DbCategoryRow) {
  return {
    id: row.id,
    slug: row.slug,
    nameEn: row.name_en,
    nameKm: row.name_km,
    sortOrder: row.sort_order,
  };
}

function mapMenuItem(row: DbMenuItemRow) {
  return {
    id: row.id,
    categoryId: row.category_id,
    categoryNameEn: row.category_name_en,
    categoryNameKm: row.category_name_km,
    nameEn: row.name_en,
    nameKm: row.name_km,
    descriptionEn: row.description_en,
    descriptionKm: row.description_km,
    price: Number(row.price),
    imageUrl: row.image_url,
    badge: row.badge as '' | 'popular' | 'recommended',
    isAvailable: row.is_available === 1,
    spiceLevel: (row.spice_level || 'mild') as 'mild' | 'medium' | 'hot',
    prepTime: row.prep_time || '15 min',
    createdAt: row.created_at,
  };
}

function isSafeImageUrl(url: string): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (trimmed.startsWith('svg:')) return /^svg:[a-z0-9-]+$/i.test(trimmed);
  if (trimmed.startsWith('/src/assets/images/') || trimmed.startsWith('/uploads/')) {
    return !trimmed.includes('..');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function safeComparePasscode(input: string, expected: string): boolean {
  const hashA = crypto.createHash('sha256').update(input).digest();
  const hashB = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as AdminJwtPayload;
    req.admin = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
  }
}

const allowedMimeToExt: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (_req, file, cb) => {
    const ext = allowedMimeToExt[file.mimetype] || '.jpg';
    cb(null, `dish-${crypto.randomUUID()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (allowedMimeToExt[file.mimetype]) {
      cb(null, true);
    } else {
      cb(new Error('Only JPG, PNG, and WebP images are supported.'));
    }
  },
});

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.use('/uploads', express.static(uploadsDir, { maxAge: '7d' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Public categories
  app.get('/api/categories', (_req, res) => {
    const rows = db
      .prepare('SELECT id, slug, name_en, name_km, sort_order FROM categories ORDER BY sort_order ASC, id ASC')
      .all() as DbCategoryRow[];
    res.json(rows.map(mapCategory));
  });

  // Public menu (only available items unless admin explicitly asks all)
  app.get('/api/menu', (_req, res) => {
    const rows = db
      .prepare(`
        SELECT m.*, c.name_en AS category_name_en, c.name_km AS category_name_km
        FROM menu_items m
        JOIN categories c ON m.category_id = c.id
        WHERE m.is_available = 1
        ORDER BY c.sort_order ASC, CASE WHEN m.badge != '' THEN 0 ELSE 1 END ASC, m.id ASC
      `)
      .all() as DbMenuItemRow[];
    res.json(rows.map(mapMenuItem));
  });

  // Public order creation (computes prices server-side)
  app.post('/api/orders', (req, res) => {
    const { customerName, customerPhone, orderType, tableOrAddress, notes, items } = req.body ?? {};
    if (
      typeof customerName !== 'string' ||
      customerName.trim().length < 2 ||
      typeof customerPhone !== 'string' ||
      customerPhone.trim().length < 6
    ) {
      res.status(400).json({ error: 'Please provide a valid customer name and phone number.' });
      return;
    }
    if (!['dine_in', 'pickup', 'delivery'].includes(orderType)) {
      res.status(400).json({ error: 'Invalid order type.' });
      return;
    }
    if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
      res.status(400).json({ error: 'Order must contain between 1 and 50 items.' });
      return;
    }

    const findDish = db.prepare(
      'SELECT id, name_en, name_km, price, is_available FROM menu_items WHERE id = ?'
    );

    const validatedLines: Array<{
      menuItemId: number;
      nameEn: string;
      nameKm: string;
      quantity: number;
      unitPrice: number;
    }> = [];

    let totalAmount = 0;

    for (const line of items) {
      const menuItemId = Number(line?.menuItemId);
      const quantity = Number(line?.quantity);
      if (!Number.isInteger(menuItemId) || !Number.isInteger(quantity) || quantity < 1 || quantity > 30) {
        res.status(400).json({ error: 'Invalid item quantity in order.' });
        return;
      }
      const dish = findDish.get(menuItemId) as
        | { id: number; name_en: string; name_km: string; price: number; is_available: number }
        | undefined;
      if (!dish || dish.is_available !== 1) {
        res.status(400).json({ error: 'One or more selected dishes are no longer available.' });
        return;
      }
      const unitPrice = Number(dish.price);
      totalAmount += unitPrice * quantity;
      validatedLines.push({
        menuItemId: dish.id,
        nameEn: dish.name_en,
        nameKm: dish.name_km,
        quantity,
        unitPrice,
      });
    }

    const roundedTotal = Math.round(totalAmount * 100) / 100;
    const orderNumber = `SVN-${Date.now().toString(36).toUpperCase().slice(-5)}-${crypto
      .randomBytes(2)
      .toString('hex')
      .toUpperCase()}`;

    const insertOrder = db.prepare(`
      INSERT INTO orders (order_number, customer_name, customer_phone, order_type, table_or_address, notes, total_amount, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')
    `);
    const insertOrderItem = db.prepare(`
      INSERT INTO order_items (order_id, menu_item_id, name_en, name_km, quantity, unit_price)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const createOrderTx = db.transaction(() => {
      const result = insertOrder.run(
        orderNumber,
        customerName.trim().slice(0, 120),
        customerPhone.trim().slice(0, 40),
        orderType,
        typeof tableOrAddress === 'string' ? tableOrAddress.trim().slice(0, 240) : '',
        typeof notes === 'string' ? notes.trim().slice(0, 400) : '',
        roundedTotal
      );
      const orderId = Number(result.lastInsertRowid);
      for (const line of validatedLines) {
        insertOrderItem.run(
          orderId,
          line.menuItemId,
          line.nameEn,
          line.nameKm,
          line.quantity,
          line.unitPrice
        );
      }
      return orderId;
    });

    const orderId = createOrderTx();
    res.status(201).json({
      id: orderId,
      orderNumber,
      totalAmount: roundedTotal,
      status: 'pending',
    });
  });

  // Admin auth status
  app.get('/api/admin/auth/status', (_req, res) => {
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    const row = db.prepare('SELECT COUNT(*) as count FROM admin_users').get() as { count: number };
    const setupRequired = envPasscode.length === 0 && row.count === 0;
    res.json({
      setupRequired,
      envPasscodeActive: envPasscode.length > 0,
    });
  });

  // First-run owner account claim (only active when no env passcode and 0 admin users exist)
  app.post('/api/admin/auth/setup', (req, res) => {
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPasscode.length > 0) {
      res.status(403).json({ error: 'Owner account setup is disabled when ADMIN_PASSCODE is configured.' });
      return;
    }

    const { username, password } = req.body ?? {};
    if (typeof username !== 'string' || username.trim().length < 3 || username.trim().length > 60) {
      res.status(400).json({ error: 'Username must be between 3 and 60 characters.' });
      return;
    }
    if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Password must be at least 8 characters.' });
      return;
    }

    const cleanUsername = username.trim().toLowerCase();
    const hash = bcrypt.hashSync(password, 10);

    try {
      const claimTx = db.transaction(() => {
        const existing = db.prepare('SELECT COUNT(*) as count FROM admin_users').get() as { count: number };
        if (existing.count > 0) {
          return null;
        }
        const result = db
          .prepare('INSERT INTO admin_users (username, password_hash) VALUES (?, ?)')
          .run(cleanUsername, hash);
        return Number(result.lastInsertRowid);
      });

      const userId = claimTx();
      if (!userId) {
        res.status(409).json({ error: 'Owner account has already been claimed.' });
        return;
      }

      const token = jwt.sign({ sub: String(userId), username: cleanUsername }, JWT_SECRET, {
        expiresIn: '12h',
      });
      res.status(201).json({ token, username: cleanUsername });
    } catch {
      res.status(500).json({ error: 'Could not complete owner setup.' });
    }
  });

  // Admin sign-in
  app.post('/api/admin/auth/login', (req, res) => {
    const { username, password } = req.body ?? {};
    if (typeof password !== 'string' || password.length === 0) {
      res.status(400).json({ error: 'Please enter your password or passcode.' });
      return;
    }

    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPasscode.length > 0 && safeComparePasscode(password, envPasscode)) {
      const label = typeof username === 'string' && username.trim() ? username.trim() : 'Owner';
      const token = jwt.sign({ sub: 'env-admin', username: label }, JWT_SECRET, {
        expiresIn: '12h',
      });
      res.json({ token, username: label });
      return;
    }

    const cleanUsername = typeof username === 'string' ? username.trim().toLowerCase() : '';
    const adminRow = cleanUsername
      ? (db.prepare('SELECT id, username, password_hash FROM admin_users WHERE username = ?').get(cleanUsername) as
          | { id: number; username: string; password_hash: string }
          | undefined)
      : (db.prepare('SELECT id, username, password_hash FROM admin_users ORDER BY id ASC LIMIT 1').get() as
          | { id: number; username: string; password_hash: string }
          | undefined);

    if (!adminRow || !bcrypt.compareSync(password, adminRow.password_hash)) {
      res.status(401).json({ error: 'Invalid credentials.' });
      return;
    }

    const token = jwt.sign({ sub: String(adminRow.id), username: adminRow.username }, JWT_SECRET, {
      expiresIn: '12h',
    });
    res.json({ token, username: adminRow.username });
  });

  app.get('/api/admin/me', requireAdmin, (req: AuthenticatedRequest, res) => {
    res.json({ username: req.admin?.username || 'Owner' });
  });

  // Admin: list all dishes (including unavailable)
  app.get('/api/admin/menu', requireAdmin, (_req, res) => {
    const rows = db
      .prepare(`
        SELECT m.*, c.name_en AS category_name_en, c.name_km AS category_name_km
        FROM menu_items m
        JOIN categories c ON m.category_id = c.id
        ORDER BY c.sort_order ASC, m.id DESC
      `)
      .all() as DbMenuItemRow[];
    res.json(rows.map(mapMenuItem));
  });

  // Admin: upload dish photo
  app.post('/api/admin/upload', requireAdmin, (req, res) => {
    upload.single('image')(req, res, (err) => {
      if (err) {
        res.status(400).json({ error: err.message || 'Image upload failed.' });
        return;
      }
      if (!req.file) {
        res.status(400).json({ error: 'No image file provided.' });
        return;
      }
      res.status(201).json({ imageUrl: `/uploads/${req.file.filename}` });
    });
  });

  // Admin: create dish
  app.post('/api/admin/menu', requireAdmin, (req, res) => {
    const {
      categoryId,
      nameEn,
      nameKm,
      descriptionEn,
      descriptionKm,
      price,
      imageUrl,
      badge,
      isAvailable,
      spiceLevel,
      prepTime,
    } = req.body ?? {};

    const catId = Number(categoryId);
    const numPrice = Number(price);
    if (!Number.isInteger(catId) || !Number.isFinite(numPrice) || numPrice <= 0 || numPrice > 500) {
      res.status(400).json({ error: 'Valid category and price ($0.01 - $500) are required.' });
      return;
    }
    if (typeof nameEn !== 'string' || !nameEn.trim() || typeof nameKm !== 'string' || !nameKm.trim()) {
      res.status(400).json({ error: 'Both English and Khmer dish names are required.' });
      return;
    }

    const catExists = db.prepare('SELECT id FROM categories WHERE id = ?').get(catId);
    if (!catExists) {
      res.status(400).json({ error: 'Selected category does not exist.' });
      return;
    }

    const safeImg = isSafeImageUrl(String(imageUrl || '')) ? String(imageUrl).trim() : 'svg:khmer-bowl';
    const safeBadge = ['popular', 'recommended'].includes(badge) ? badge : '';
    const safeSpice = ['mild', 'medium', 'hot'].includes(spiceLevel) ? spiceLevel : 'mild';

    const result = db
      .prepare(`
        INSERT INTO menu_items (
          category_id, name_en, name_km, description_en, description_km,
          price, image_url, badge, is_available, spice_level, prep_time
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .run(
        catId,
        nameEn.trim().slice(0, 120),
        nameKm.trim().slice(0, 120),
        typeof descriptionEn === 'string' ? descriptionEn.trim().slice(0, 500) : '',
        typeof descriptionKm === 'string' ? descriptionKm.trim().slice(0, 500) : '',
        Math.round(numPrice * 100) / 100,
        safeImg,
        safeBadge,
        isAvailable === false ? 0 : 1,
        safeSpice,
        typeof prepTime === 'string' && prepTime.trim() ? prepTime.trim().slice(0, 40) : '15 min'
      );

    const created = db
      .prepare(`
        SELECT m.*, c.name_en AS category_name_en, c.name_km AS category_name_km
        FROM menu_items m
        JOIN categories c ON m.category_id = c.id
        WHERE m.id = ?
      `)
      .get(Number(result.lastInsertRowid)) as DbMenuItemRow;

    res.status(201).json(mapMenuItem(created));
  });

  // Admin: update dish
  app.put('/api/admin/menu/:id', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(400).json({ error: 'Invalid dish ID.' });
      return;
    }
    const existing = db.prepare('SELECT * FROM menu_items WHERE id = ?').get(id) as DbMenuItemRow | undefined;
    if (!existing) {
      res.status(404).json({ error: 'Dish not found.' });
      return;
    }

    const {
      categoryId,
      nameEn,
      nameKm,
      descriptionEn,
      descriptionKm,
      price,
      imageUrl,
      badge,
      isAvailable,
      spiceLevel,
      prepTime,
    } = req.body ?? {};

    const catId = categoryId !== undefined ? Number(categoryId) : existing.category_id;
    const numPrice = price !== undefined ? Number(price) : existing.price;
    if (!Number.isInteger(catId) || !Number.isFinite(numPrice) || numPrice <= 0 || numPrice > 500) {
      res.status(400).json({ error: 'Valid category and price are required.' });
      return;
    }

    const catExists = db.prepare('SELECT id FROM categories WHERE id = ?').get(catId);
    if (!catExists) {
      res.status(400).json({ error: 'Selected category does not exist.' });
      return;
    }

    const safeImg =
      imageUrl !== undefined && isSafeImageUrl(String(imageUrl))
        ? String(imageUrl).trim()
        : existing.image_url;
    const safeBadge =
      badge !== undefined ? (['popular', 'recommended'].includes(badge) ? badge : '') : existing.badge;
    const safeSpice =
      spiceLevel !== undefined
        ? ['mild', 'medium', 'hot'].includes(spiceLevel)
          ? spiceLevel
          : existing.spice_level
        : existing.spice_level;

    db.prepare(`
      UPDATE menu_items
      SET category_id = ?, name_en = ?, name_km = ?, description_en = ?, description_km = ?,
          price = ?, image_url = ?, badge = ?, is_available = ?, spice_level = ?, prep_time = ?
      WHERE id = ?
    `).run(
      catId,
      typeof nameEn === 'string' && nameEn.trim() ? nameEn.trim().slice(0, 120) : existing.name_en,
      typeof nameKm === 'string' && nameKm.trim() ? nameKm.trim().slice(0, 120) : existing.name_km,
      typeof descriptionEn === 'string' ? descriptionEn.trim().slice(0, 500) : existing.description_en,
      typeof descriptionKm === 'string' ? descriptionKm.trim().slice(0, 500) : existing.description_km,
      Math.round(numPrice * 100) / 100,
      safeImg,
      safeBadge,
      typeof isAvailable === 'boolean' ? (isAvailable ? 1 : 0) : existing.is_available,
      safeSpice,
      typeof prepTime === 'string' && prepTime.trim() ? prepTime.trim().slice(0, 40) : existing.prep_time,
      id
    );

    const updated = db
      .prepare(`
        SELECT m.*, c.name_en AS category_name_en, c.name_km AS category_name_km
        FROM menu_items m
        JOIN categories c ON m.category_id = c.id
        WHERE m.id = ?
      `)
      .get(id) as DbMenuItemRow;

    res.json(mapMenuItem(updated));
  });

  // Admin: delete dish
  app.delete('/api/admin/menu/:id', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(400).json({ error: 'Invalid dish ID.' });
      return;
    }
    const existing = db.prepare('SELECT image_url FROM menu_items WHERE id = ?').get(id) as
      | { image_url: string }
      | undefined;
    if (!existing) {
      res.status(404).json({ error: 'Dish not found.' });
      return;
    }
    db.prepare('DELETE FROM menu_items WHERE id = ?').run(id);

    if (existing.image_url.startsWith('/uploads/')) {
      const filename = path.basename(existing.image_url);
      const target = path.resolve(uploadsDir, filename);
      if (target.startsWith(uploadsDir + path.sep) && fs.existsSync(target)) {
        fs.unlinkSync(target);
      }
    }
    res.json({ deleted: true });
  });

  // Admin: create category
  app.post('/api/admin/categories', requireAdmin, (req, res) => {
    const { nameEn, nameKm, sortOrder } = req.body ?? {};
    if (typeof nameEn !== 'string' || !nameEn.trim() || typeof nameKm !== 'string' || !nameKm.trim()) {
      res.status(400).json({ error: 'Both English and Khmer category names are required.' });
      return;
    }
    const slugBase = nameEn
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const slug = `${slugBase || 'category'}-${crypto.randomBytes(2).toString('hex')}`;
    const orderVal = Number.isInteger(Number(sortOrder)) ? Number(sortOrder) : 99;

    const result = db
      .prepare('INSERT INTO categories (slug, name_en, name_km, sort_order) VALUES (?, ?, ?, ?)')
      .run(slug, nameEn.trim().slice(0, 80), nameKm.trim().slice(0, 80), orderVal);

    const created = db
      .prepare('SELECT id, slug, name_en, name_km, sort_order FROM categories WHERE id = ?')
      .get(Number(result.lastInsertRowid)) as DbCategoryRow;

    res.status(201).json(mapCategory(created));
  });

  // Admin: update category
  app.put('/api/admin/categories/:id', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(400).json({ error: 'Invalid category ID.' });
      return;
    }
    const existing = db.prepare('SELECT * FROM categories WHERE id = ?').get(id) as DbCategoryRow | undefined;
    if (!existing) {
      res.status(404).json({ error: 'Category not found.' });
      return;
    }
    const { nameEn, nameKm, sortOrder } = req.body ?? {};
    db.prepare('UPDATE categories SET name_en = ?, name_km = ?, sort_order = ? WHERE id = ?').run(
      typeof nameEn === 'string' && nameEn.trim() ? nameEn.trim().slice(0, 80) : existing.name_en,
      typeof nameKm === 'string' && nameKm.trim() ? nameKm.trim().slice(0, 80) : existing.name_km,
      Number.isInteger(Number(sortOrder)) ? Number(sortOrder) : existing.sort_order,
      id
    );
    const updated = db
      .prepare('SELECT id, slug, name_en, name_km, sort_order FROM categories WHERE id = ?')
      .get(id) as DbCategoryRow;
    res.json(mapCategory(updated));
  });

  // Admin: delete category (only if no dishes reference it)
  app.delete('/api/admin/categories/:id', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(400).json({ error: 'Invalid category ID.' });
      return;
    }
    const countRow = db
      .prepare('SELECT COUNT(*) as count FROM menu_items WHERE category_id = ?')
      .get(id) as { count: number };
    if (countRow.count > 0) {
      res
        .status(409)
        .json({ error: `Cannot delete category while ${countRow.count} dish(es) belong to it.` });
      return;
    }
    db.prepare('DELETE FROM categories WHERE id = ?').run(id);
    res.json({ deleted: true });
  });

  // Admin: list orders
  app.get('/api/admin/orders', requireAdmin, (_req, res) => {
    const orderRows = db
      .prepare('SELECT * FROM orders ORDER BY id DESC LIMIT 100')
      .all() as Array<{
      id: number;
      order_number: string;
      customer_name: string;
      customer_phone: string;
      order_type: string;
      table_or_address: string;
      notes: string;
      total_amount: number;
      status: string;
      created_at: string;
    }>;

    const getItems = db.prepare(
      'SELECT id, menu_item_id, name_en, name_km, quantity, unit_price FROM order_items WHERE order_id = ?'
    );

    const payload = orderRows.map((o) => {
      const itemRows = getItems.all(o.id) as Array<{
        id: number;
        menu_item_id: number | null;
        name_en: string;
        name_km: string;
        quantity: number;
        unit_price: number;
      }>;
      return {
        id: o.id,
        orderNumber: o.order_number,
        customerName: o.customer_name,
        customerPhone: o.customer_phone,
        orderType: o.order_type,
        tableOrAddress: o.table_or_address,
        notes: o.notes,
        totalAmount: Number(o.total_amount),
        status: o.status,
        createdAt: o.created_at,
        items: itemRows.map((it) => ({
          id: it.id,
          menuItemId: it.menu_item_id,
          nameEn: it.name_en,
          nameKm: it.name_km,
          quantity: it.quantity,
          unitPrice: Number(it.unit_price),
        })),
      };
    });

    res.json(payload);
  });

  // Admin: update order status
  app.patch('/api/admin/orders/:id', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    const { status } = req.body ?? {};
    if (!Number.isInteger(id) || !['pending', 'preparing', 'ready', 'completed', 'cancelled'].includes(status)) {
      res.status(400).json({ error: 'Invalid order ID or status.' });
      return;
    }
    const result = db.prepare('UPDATE orders SET status = ? WHERE id = ?').run(status, id);
    if (result.changes === 0) {
      res.status(404).json({ error: 'Order not found.' });
      return;
    }
    res.json({ id, status });
  });

  // Vite dev middleware or static dist serving
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sovannaphum server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
