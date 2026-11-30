import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

export interface DbCategoryRow {
  id: number;
  slug: string;
  name_en: string;
  name_km: string;
  sort_order: number;
}

export interface DbMenuItemRow {
  id: number;
  category_id: number;
  category_name_en?: string;
  category_name_km?: string;
  name_en: string;
  name_km: string;
  description_en: string;
  description_km: string;
  price: number;
  image_url: string;
  badge: string;
  is_available: number;
  spice_level: string;
  prep_time: string;
  created_at: string;
}

export function getDataDirs() {
  const dataDir = path.resolve(process.cwd(), 'data');
  const uploadsDir = path.join(dataDir, 'uploads');
  fs.mkdirSync(uploadsDir, { recursive: true });
  return {
    dataDir,
    uploadsDir,
    dbPath: path.join(dataDir, 'sovannaphum.db'),
  };
}

export function initDatabase(): Database.Database {
  const { dbPath } = getDataDirs();
  const db = new Database(dbPath);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  db.exec(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name_en TEXT NOT NULL,
      name_km TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS menu_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category_id INTEGER NOT NULL,
      name_en TEXT NOT NULL,
      name_km TEXT NOT NULL,
      description_en TEXT NOT NULL,
      description_km TEXT NOT NULL,
      price REAL NOT NULL,
      image_url TEXT NOT NULL,
      badge TEXT NOT NULL DEFAULT '',
      is_available INTEGER NOT NULL DEFAULT 1,
      spice_level TEXT NOT NULL DEFAULT 'mild',
      prep_time TEXT NOT NULL DEFAULT '15 min',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_number TEXT NOT NULL UNIQUE,
      customer_name TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      order_type TEXT NOT NULL,
      table_or_address TEXT NOT NULL DEFAULT '',
      notes TEXT NOT NULL DEFAULT '',
      total_amount REAL NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL,
      menu_item_id INTEGER,
      name_en TEXT NOT NULL,
      name_km TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      unit_price REAL NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
      FOREIGN KEY (menu_item_id) REFERENCES menu_items(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  const catCount = db.prepare('SELECT COUNT(*) as count FROM categories').get() as { count: number };
  if (catCount.count === 0) {
    seedInitialData(db);
  }

  return db;
}

function seedInitialData(db: Database.Database) {
  const categories = [
    { slug: 'khmer-traditional', nameEn: 'Khmer Traditional Dishes', nameKm: 'ម្ហូបប្រពៃណីខ្មែរ', sortOrder: 1 },
    { slug: 'rice-dishes', nameEn: 'Rice Dishes', nameKm: 'ម្ហូបបាយ', sortOrder: 2 },
    { slug: 'noodle-dishes', nameEn: 'Noodle Dishes', nameKm: 'គុយទាវ និងនំបញ្ចុក', sortOrder: 3 },
    { slug: 'khmer-soups', nameEn: 'Khmer Soups', nameKm: 'សម្លខ្មែរ', sortOrder: 4 },
    { slug: 'grilled-food', nameEn: 'Grilled Food', nameKm: 'ម្ហូបអាំង', sortOrder: 5 },
    { slug: 'seafood', nameEn: 'Seafood', nameKm: 'គ្រឿងសមុទ្រ', sortOrder: 6 },
    { slug: 'drinks', nameEn: 'Drinks', nameKm: 'ភេសជ្ជៈ', sortOrder: 7 },
    { slug: 'desserts', nameEn: 'Desserts', nameKm: 'បង្អែមខ្មែរ', sortOrder: 8 },
  ];

  const insertCategory = db.prepare(
    'INSERT INTO categories (slug, name_en, name_km, sort_order) VALUES (?, ?, ?, ?)'
  );

  const catIdBySlug: Record<string, number> = {};
  const seedTx = db.transaction(() => {
    for (const cat of categories) {
      const result = insertCategory.run(cat.slug, cat.nameEn, cat.nameKm, cat.sortOrder);
      catIdBySlug[cat.slug] = Number(result.lastInsertRowid);
    }

    const dishes = [
      {
        categorySlug: 'khmer-traditional',
        nameEn: 'Fish Amok',
        nameKm: 'អាម៉ុកត្រី',
        descriptionEn:
          'Cambodia’s royal dish of fresh Mekong snakehead fillet gently steamed in a hand-folded banana leaf cup with coconut cream, yellow kroeung, and julienned kaffir lime.',
        descriptionKm:
          'ត្រីរ៉ស់ទន្លេមេគង្គចំហុយជាមួយទឹកដោះគោដូង គ្រឿងខ្មែរពណ៌មាស និងស្លឹកក្រូចសើចក្នុងកន្ទោងស្លឹកចេក។',
        price: 14.5,
        imageUrl: '/src/assets/images/dish_fish_amok_1795946051615.jpg',
        badge: 'popular',
        spiceLevel: 'mild',
        prepTime: '22 min',
      },
      {
        categorySlug: 'khmer-traditional',
        nameEn: 'Beef Lok Lak',
        nameKm: 'ឡុកឡាក់សាច់គោ',
        descriptionEn:
          'Wok-seared tenderloin cubes glazed in Kampot black pepper and oyster reduction, plated on crisp butter lettuce and heirloom tomatoes with fresh lime-pepper dip.',
        descriptionKm:
          'សាច់គោភ្លៅឆាក្តៅជាមួយម្រេចកំពត រៀបចំលើសាលាដស្រួយ ប៉េងប៉ោះ និងទឹកជ្រលក់ក្រូចឆ្មារម្រេច។',
        price: 15.5,
        imageUrl: '/src/assets/images/dish_beef_lok_lak_1795946052080.jpg',
        badge: 'popular',
        spiceLevel: 'mild',
        prepTime: '16 min',
      },
      {
        categorySlug: 'khmer-traditional',
        nameEn: 'Khmer Red Curry',
        nameKm: 'ការីខ្មែរ',
        descriptionEn:
          'Velvety coconut curry simmered with lemongrass, galangal, tender free-range chicken, sweet potato, and green beans, served with warm crusty baguette.',
        descriptionKm:
          'សម្លការីសាច់មាន់រំងាស់ជាមួយខ្ទិះដូង ដំឡូងជ្វា សណ្តែកគួរ និងជីរនាងវង ញ៉ាំជាមួយនំប៉័ងស្រួយ។',
        price: 13.5,
        imageUrl: '/src/assets/images/dish_khmer_curry_1795946054414.jpg',
        badge: 'recommended',
        spiceLevel: 'medium',
        prepTime: '20 min',
      },
      {
        categorySlug: 'khmer-traditional',
        nameEn: 'Fresh Spring Rolls',
        nameKm: 'ណែមស្រស់',
        descriptionEn:
          'Delicate rice paper rolls filled with poached Mekong shrimp, aromatic mint, chives, and crisp pickled papaya, paired with roasted peanut tamarind sauce.',
        descriptionKm:
          'ណែមស្រស់ខ្ចប់ជាមួយបង្គាស្រុះ ជីរអង្កាម ល្ហុងជ្រក់ និងទឹកជ្រលក់សណ្តែកដីអំពិលទុំ។',
        price: 8.5,
        imageUrl: 'svg:spring-rolls',
        badge: '',
        spiceLevel: 'mild',
        prepTime: '10 min',
      },
      {
        categorySlug: 'rice-dishes',
        nameEn: 'Bai Sach Chrouk',
        nameKm: 'បាយសាច់ជ្រូក',
        descriptionEn:
          'Charcoal-grilled pork shoulder marinated in palm sugar, garlic, and coconut milk, served over fragrant jasmine rice with pickled radish and clear broth.',
        descriptionKm:
          'សាច់ជ្រូកប្រឡាក់ទឹកត្នោតនិងខ្ទឹមសអាំងលើភ្លើងធ្យូង ជាមួយបាយផ្កាម្លិះ ជ្រក់ឆៃថាវ និងទឹកស៊ុប។',
        price: 9.5,
        imageUrl: 'svg:bai-sach-chrouk',
        badge: 'popular',
        spiceLevel: 'mild',
        prepTime: '15 min',
      },
      {
        categorySlug: 'rice-dishes',
        nameEn: 'Kampot Crab Fried Rice',
        nameKm: 'បាយឆា',
        descriptionEn:
          'Wok-tossed aged jasmine rice with sweet Kep blue crab meat, organic egg, spring onions, and cracked Kampot green peppercorns.',
        descriptionKm:
          'បាយផ្កាម្លិះឆាក្តៅជាមួយសាច់ក្តាមកែប ស៊ុត ស្លឹកខ្ទឹម និងម្រេចខ្ចីកំពត។',
        price: 12.0,
        imageUrl: 'svg:fried-rice',
        badge: '',
        spiceLevel: 'mild',
        prepTime: '14 min',
      },
      {
        categorySlug: 'noodle-dishes',
        nameEn: 'Nom Banh Chok',
        nameKm: 'នំបញ្ចុក',
        descriptionEn:
          'Hand-pressed fermented rice noodles ladled with aromatic green fish-lemongrass gravy, topped with lotus stems, banana blossom, and wild herbs.',
        descriptionKm:
          'នំបញ្ចុកសម្លប្រហើរត្រីទឹកសាប រោយជាមួយត្រយូងចេក ក្រអៅឈូក និងបន្លែស្រស់ៗតាមប្រពៃណី។',
        price: 11.0,
        imageUrl: 'svg:nom-banh-chok',
        badge: 'popular',
        spiceLevel: 'mild',
        prepTime: '12 min',
      },
      {
        categorySlug: 'noodle-dishes',
        nameEn: 'Phnom Penh Kuy Teav',
        nameKm: 'គុយទាវ',
        descriptionEn:
          'Eight-hour slow-simmered pork and dried squid bone broth over silky rice noodles with roasted garlic, prawns, minced pork, and crispy shallots.',
        descriptionKm:
          'គុយទាវភ្នំពេញទឹកស៊ុបរំងាស់ឆ្អឹងជ្រូក ៨ ម៉ោង ជាមួយបង្គា សាច់ចិញ្ច្រាំ និងខ្ទឹមបំពង។',
        price: 11.5,
        imageUrl: 'svg:kuy-teav',
        badge: 'recommended',
        spiceLevel: 'mild',
        prepTime: '12 min',
      },
      {
        categorySlug: 'khmer-soups',
        nameEn: 'Samlor Korko',
        nameKm: 'សម្លកកូរ',
        descriptionEn:
          'Cambodia’s beloved heritage stir-pot soup crafted with roasted ground rice, green kroeung, moringa leaves, pumpkin, eggplant, and smoked river fish.',
        descriptionKm:
          'សម្លកកូរប្រពៃណីខ្មែរ រំងាស់ជាមួយអង្ករលីង គ្រឿងបុក ស្លឹកម្រុំ ល្ពៅ ត្រប់ និងត្រីឆ្អើរ។',
        price: 13.0,
        imageUrl: 'svg:samlor-korko',
        badge: 'recommended',
        spiceLevel: 'mild',
        prepTime: '22 min',
      },
      {
        categorySlug: 'grilled-food',
        nameEn: 'Grilled Lemongrass Chicken',
        nameKm: 'មាន់អាំង',
        descriptionEn:
          'Free-range chicken marinated in crushed lemongrass, turmeric, and wild honey, roasted over hardwood charcoal with green mango salad and Koh Kong chili dip.',
        descriptionKm:
          'មាន់ស្រែប្រឡាក់គល់ស្លឹកគ្រៃ រមៀត និងទឹកឃ្មុំព្រៃអាំងលើធ្យូង ជាមួយញាំស្វាយខ្ចី។',
        price: 14.0,
        imageUrl: '/src/assets/images/dish_grilled_seafood_1795946053025.jpg',
        badge: 'popular',
        spiceLevel: 'medium',
        prepTime: '25 min',
      },
      {
        categorySlug: 'seafood',
        nameEn: 'Chargrilled Mekong Prawns',
        nameKm: 'បង្គាអាំងទឹកត្រីកោះកុង',
        descriptionEn:
          'Jumbo freshwater Mekong prawns brushed with garlic-chili oil and seared over glowing charcoal, served with zesty emerald Koh Kong seafood sauce.',
        descriptionKm:
          'បង្គាទន្លេមេគង្គអាំងប្រេងខ្ទឹមស ញ៉ាំជាមួយទឹកត្រីកោះកុងរសជាតិជូរហឹរស្រស់។',
        price: 18.5,
        imageUrl: '/src/assets/images/dish_grilled_seafood_1795946053025.jpg',
        badge: 'recommended',
        spiceLevel: 'medium',
        prepTime: '18 min',
      },
      {
        categorySlug: 'seafood',
        nameEn: 'Kampot Pepper Steamed Sea Bass',
        nameKm: 'ត្រីស្ពុងចំហុយម្រេចកំពត',
        descriptionEn:
          'Whole wild sea bass steamed with pickled plum, ginger threads, celery, and fragrant young Kampot green peppercorn clusters.',
        descriptionKm:
          'ត្រីស្ពុងស្រស់ចំហុយជាមួយគីមបួយ ខ្ញីខ្ចី និងម្រេចខ្ចីកំពតក្រអូបឈ្ងុយ។',
        price: 19.0,
        imageUrl: 'svg:seafood-steamed',
        badge: '',
        spiceLevel: 'mild',
        prepTime: '24 min',
      },
      {
        categorySlug: 'drinks',
        nameEn: 'Palm Sugar Iced Coffee',
        nameKm: 'កាហ្វេទឹកដោះគោស្ករត្នោត',
        descriptionEn:
          'Mondulkiri dark-roast Robusta slow-dripped over sweet condensed milk and organic Kampong Speu palm sugar syrup.',
        descriptionKm:
          'កាហ្វេមណ្ឌលគិរីឆុងស្រស់ជាមួយទឹកដោះគោខាប់ និងស្ករត្នោតធម្មជាតិខេត្តកំពង់ស្ពឺ។',
        price: 4.5,
        imageUrl: 'svg:khmer-drink',
        badge: 'popular',
        spiceLevel: 'mild',
        prepTime: '5 min',
      },
      {
        categorySlug: 'desserts',
        nameEn: 'Num Chak Kachan & Mango',
        nameKm: 'នំចាក់ចាន់ និងបាយដំណើបស្វាយ',
        descriptionEn:
          'Steamed pandan and coconut milk layered Khmer cake served alongside warm sticky rice and sweet Kaew Romiet mango.',
        descriptionKm:
          'នំចាក់ចាន់ស្លឹកតយក្រអូប រៀបចំជាមួយបាយដំណើបខ្ទិះដូង និងស្វាយកែវរមៀតទុំផ្អែម។',
        price: 6.5,
        imageUrl: 'svg:khmer-dessert',
        badge: 'recommended',
        spiceLevel: 'mild',
        prepTime: '8 min',
      },
    ];

    const insertDish = db.prepare(`
      INSERT INTO menu_items (
        category_id, name_en, name_km, description_en, description_km,
        price, image_url, badge, is_available, spice_level, prep_time
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
    `);

    for (const d of dishes) {
      insertDish.run(
        catIdBySlug[d.categorySlug],
        d.nameEn,
        d.nameKm,
        d.descriptionEn,
        d.descriptionKm,
        d.price,
        d.imageUrl,
        d.badge,
        d.spiceLevel,
        d.prepTime
      );
    }
  });

  seedTx();
}
