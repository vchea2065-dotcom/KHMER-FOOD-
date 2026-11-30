export type Language = 'en' | 'km';

export interface Category {
  id: number;
  slug: string;
  nameEn: string;
  nameKm: string;
  sortOrder: number;
}

export interface MenuItem {
  id: number;
  categoryId: number;
  categoryNameEn?: string;
  categoryNameKm?: string;
  nameEn: string;
  nameKm: string;
  descriptionEn: string;
  descriptionKm: string;
  price: number;
  imageUrl: string;
  badge: '' | 'popular' | 'recommended';
  isAvailable: boolean;
  spiceLevel: 'mild' | 'medium' | 'hot';
  prepTime: string;
  createdAt: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export type OrderType = 'dine_in' | 'pickup' | 'delivery';
export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled';

export interface OrderItemSummary {
  id: number;
  menuItemId: number | null;
  nameEn: string;
  nameKm: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: number;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  orderType: OrderType;
  tableOrAddress: string;
  notes: string;
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
  items: OrderItemSummary[];
}

export interface AdminAuthStatus {
  setupRequired: boolean;
  envPasscodeActive: boolean;
}
