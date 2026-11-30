import {
  ArrowLeft,
  Check,
  Edit3,
  FolderPlus,
  ImagePlus,
  LogOut,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  AdminAuthStatus,
  Category,
  MenuItem,
  Order,
  OrderStatus,
} from '../types/restaurant';
import { DishArtwork, SovannaphumCrest } from './KhmerMotifs';

interface AdminDashboardProps {
  onBackToStorefront: () => void;
  onDataMutated: () => void;
}

type AdminTab = 'dishes' | 'categories' | 'orders';

const PRESET_ARTWORKS = [
  { label: 'Fish Amok Photo', value: '/src/assets/images/dish_fish_amok_1795946051615.jpg' },
  { label: 'Beef Lok Lak Photo', value: '/src/assets/images/dish_beef_lok_lak_1795946052080.jpg' },
  { label: 'Khmer Curry Photo', value: '/src/assets/images/dish_khmer_curry_1795946054414.jpg' },
  { label: 'Grilled Seafood Photo', value: '/src/assets/images/dish_grilled_seafood_1795946053025.jpg' },
  { label: 'Noodle Bowl Illustration', value: 'svg:nom-banh-chok' },
  { label: 'Clay Pot Soup Illustration', value: 'svg:samlor-korko' },
  { label: 'Rice Platter Illustration', value: 'svg:bai-sach-chrouk' },
  { label: 'Khmer Drink Illustration', value: 'svg:khmer-drink' },
  { label: 'Khmer Dessert Illustration', value: 'svg:khmer-dessert' },
];

export function AdminDashboard({ onBackToStorefront, onDataMutated }: AdminDashboardProps) {
  const [token, setToken] = useState<string | null>(null);
  const [adminUser, setAdminUser] = useState<string>('Owner');
  const [authStatus, setAuthStatus] = useState<AdminAuthStatus | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('dishes');
  const [categories, setCategories] = useState<Category[]>([]);
  const [dishes, setDishes] = useState<MenuItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const [dishSearch, setDishSearch] = useState('');
  const [editingDish, setEditingDish] = useState<MenuItem | null>(null);
  const [dishModalOpen, setDishModalOpen] = useState(false);

  // Dish Form State
  const [formCategoryId, setFormCategoryId] = useState<number>(0);
  const [formNameEn, setFormNameEn] = useState('');
  const [formNameKm, setFormNameKm] = useState('');
  const [formDescEn, setFormDescEn] = useState('');
  const [formDescKm, setFormDescKm] = useState('');
  const [formPrice, setFormPrice] = useState('12.00');
  const [formImageUrl, setFormImageUrl] = useState(PRESET_ARTWORKS[0].value);
  const [formBadge, setFormBadge] = useState<'' | 'popular' | 'recommended'>('');
  const [formSpice, setFormSpice] = useState<'mild' | 'medium' | 'hot'>('mild');
  const [formPrepTime, setFormPrepTime] = useState('15 min');
  const [formAvailable, setFormAvailable] = useState(true);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [savingDish, setSavingDish] = useState(false);

  // Category Form State
  const [catNameEn, setCatNameEn] = useState('');
  const [catNameKm, setCatNameKm] = useState('');
  const [catSortOrder, setCatSortOrder] = useState('9');
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const flashSuccess = (msg: string) => {
    setActionError(null);
    setActionSuccess(msg);
    window.setTimeout(() => {
      setActionSuccess((curr) => (curr === msg ? null : curr));
    }, 3000);
  };

  useEffect(() => {
    let active = true;
    fetch('/api/admin/auth/status')
      .then((res) => res.json())
      .then((data: AdminAuthStatus) => {
        if (active) setAuthStatus(data);
      })
      .catch(() => {
        if (active) setAuthError('Unable to reach server authentication status.');
      })
      .finally(() => {
        if (active) setAuthLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const fetchAdminData = useCallback(async (authToken: string) => {
    setDataLoading(true);
    setActionError(null);
    try {
      const headers = { Authorization: `Bearer ${authToken}` };
      const [catRes, menuRes, ordRes] = await Promise.all([
        fetch('/api/categories'),
        fetch('/api/admin/menu', { headers }),
        fetch('/api/admin/orders', { headers }),
      ]);
      if (menuRes.status === 401 || ordRes.status === 401) {
        setToken(null);
        setAuthError('Your session expired. Please sign in again.');
        return;
      }
      const [catData, menuData, ordData] = await Promise.all([
        catRes.json(),
        menuRes.json(),
        ordRes.json(),
      ]);
      setCategories(catData);
      setDishes(menuData);
      setOrders(ordData);
    } catch {
      setActionError('Failed to load restaurant management data.');
    } finally {
      setDataLoading(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      fetchAdminData(token);
    }
  }, [token, fetchAdminData]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);
    const endpoint = authStatus?.setupRequired
      ? '/api/admin/auth/setup'
      : '/api/admin/auth/login';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: usernameInput.trim() || 'owner',
          password: passwordInput,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed.');
      }
      setToken(data.token);
      setAdminUser(data.username || 'Owner');
      setPasswordInput('');
      setAuthStatus({ setupRequired: false, envPasscodeActive: Boolean(authStatus?.envPasscodeActive) });
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to authenticate.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const openCreateDishModal = () => {
    setEditingDish(null);
    setFormCategoryId(categories[0]?.id || 1);
    setFormNameEn('');
    setFormNameKm('');
    setFormDescEn('');
    setFormDescKm('');
    setFormPrice('12.50');
    setFormImageUrl(PRESET_ARTWORKS[0].value);
    setFormBadge('');
    setFormSpice('mild');
    setFormPrepTime('15 min');
    setFormAvailable(true);
    setDishModalOpen(true);
  };

  const openEditDishModal = (dish: MenuItem) => {
    setEditingDish(dish);
    setFormCategoryId(dish.categoryId);
    setFormNameEn(dish.nameEn);
    setFormNameKm(dish.nameKm);
    setFormDescEn(dish.descriptionEn);
    setFormDescKm(dish.descriptionKm);
    setFormPrice(dish.price.toFixed(2));
    setFormImageUrl(dish.imageUrl);
    setFormBadge(dish.badge);
    setFormSpice(dish.spiceLevel);
    setFormPrepTime(dish.prepTime);
    setFormAvailable(dish.isAvailable);
    setDishModalOpen(true);
  };

  const handleImageFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !token) return;
    setUploadingImage(true);
    setActionError(null);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Image upload failed.');
      }
      setFormImageUrl(data.imageUrl);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to upload image.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveDish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSavingDish(true);
    setActionError(null);
    const payload = {
      categoryId: formCategoryId,
      nameEn: formNameEn,
      nameKm: formNameKm,
      descriptionEn: formDescEn,
      descriptionKm: formDescKm,
      price: Number(formPrice),
      imageUrl: formImageUrl,
      badge: formBadge,
      spiceLevel: formSpice,
      prepTime: formPrepTime,
      isAvailable: formAvailable,
    };

    try {
      const url = editingDish ? `/api/admin/menu/${editingDish.id}` : '/api/admin/menu';
      const method = editingDish ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not save dish.');
      }
      setDishModalOpen(false);
      await fetchAdminData(token);
      onDataMutated();
      flashSuccess(editingDish ? 'Dish updated on live menu.' : 'New dish added to live menu.');
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to save dish.');
    } finally {
      setSavingDish(false);
    }
  };

  const handleToggleAvailability = async (dish: MenuItem) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/admin/menu/${dish.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isAvailable: !dish.isAvailable }),
      });
      if (!res.ok) throw new Error('Failed to update availability.');
      await fetchAdminData(token);
      onDataMutated();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to update dish.');
    }
  };

  const handleToggleBadge = async (dish: MenuItem, nextBadge: '' | 'popular' | 'recommended') => {
    if (!token) return;
    try {
      const res = await fetch(`/api/admin/menu/${dish.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ badge: dish.badge === nextBadge ? '' : nextBadge }),
      });
      if (!res.ok) throw new Error('Failed to update badge.');
      await fetchAdminData(token);
      onDataMutated();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to update dish.');
    }
  };

  const handleDeleteDish = async (dish: MenuItem) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/admin/menu/${dish.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to delete dish.');
      await fetchAdminData(token);
      onDataMutated();
      flashSuccess(`Removed "${dish.nameEn}" from menu.`);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to delete dish.');
    }
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setActionError(null);
    try {
      const url = editingCategory
        ? `/api/admin/categories/${editingCategory.id}`
        : '/api/admin/categories';
      const method = editingCategory ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          nameEn: catNameEn,
          nameKm: catNameKm,
          sortOrder: Number(catSortOrder),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not save category.');
      setCatNameEn('');
      setCatNameKm('');
      setCatSortOrder(String(categories.length + 2));
      setEditingCategory(null);
      await fetchAdminData(token);
      onDataMutated();
      flashSuccess(editingCategory ? 'Category updated.' : 'Category created.');
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to save category.');
    }
  };

  const handleDeleteCategory = async (cat: Category) => {
    if (!token) return;
    setActionError(null);
    try {
      const res = await fetch(`/api/admin/categories/${cat.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not delete category.');
      await fetchAdminData(token);
      onDataMutated();
      flashSuccess(`Deleted category "${cat.nameEn}".`);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Cannot delete category.');
    }
  };

  const handleUpdateOrderStatus = async (orderId: number, status: OrderStatus) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error('Failed to update order status.');
      await fetchAdminData(token);
      flashSuccess('Order status updated.');
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Unable to update order.');
    }
  };

  const filteredDishes = useMemo(() => {
    const q = dishSearch.trim().toLowerCase();
    if (!q) return dishes;
    return dishes.filter(
      (d) =>
        d.nameEn.toLowerCase().includes(q) ||
        d.nameKm.toLowerCase().includes(q) ||
        (d.categoryNameEn || '').toLowerCase().includes(q)
    );
  }, [dishes, dishSearch]);

  // Auth Gate Screen
  if (!token) {
    return (
      <div className="min-h-screen bg-[#171717] text-[#F8F3E9] flex flex-col justify-between p-6">
        <div>
          <button
            type="button"
            onClick={onBackToStorefront}
            className="inline-flex items-center gap-2 text-sm text-[#C8A45D] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Restaurant Website</span>
          </button>
        </div>

        <div className="max-w-md w-full mx-auto bg-[#FFFFFF] text-[#171717] rounded-xl p-8 shadow-2xl border border-[#C8A45D]/30 my-10">
          <div className="flex items-center gap-2.5 text-[#8B1E24] mb-4">
            <SovannaphumCrest className="w-7 h-7 text-[#C8A45D]" />
            <span className="font-serif text-2xl font-semibold text-[#171717]">
              Sovannaphum Owner Portal
            </span>
          </div>

          {authLoading ? (
            <p className="text-sm text-[#171717]/70 py-6">Checking portal security status...</p>
          ) : (
            <>
              <h1 className="font-serif text-2xl font-semibold text-[#171717]">
                {authStatus?.setupRequired ? 'Claim Initial Owner Account' : 'Owner Sign In'}
              </h1>
              <p className="mt-1.5 text-sm text-[#171717]/70 leading-relaxed">
                {authStatus?.setupRequired
                  ? 'Set up your restaurant owner credentials to manage menu dishes, prices, photos, categories, and incoming orders.'
                  : authStatus?.envPasscodeActive
                  ? 'Sign in with your configured server owner passcode.'
                  : 'Sign in with your Sovannaphum owner credentials.'}
              </p>

              <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
                {!authStatus?.envPasscodeActive && (
                  <div>
                    <label htmlFor="admin-user" className="block text-xs font-medium text-[#171717]/80 mb-1">
                      Owner Username
                    </label>
                    <input
                      id="admin-user"
                      type="text"
                      required
                      minLength={3}
                      value={usernameInput}
                      onChange={(e) => setUsernameInput(e.target.value)}
                      placeholder="e.g. chef.sokha"
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#F8F3E9]/60 border border-[#171717]/15 rounded-md text-sm focus:outline-none focus:border-[#8B1E24]"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="admin-pass" className="block text-xs font-medium text-[#171717]/80 mb-1">
                    {authStatus?.envPasscodeActive ? 'Admin Passcode' : 'Password (min 8 characters)'}
                  </label>
                  <input
                    id="admin-pass"
                    type="password"
                    required
                    minLength={authStatus?.envPasscodeActive ? 1 : 8}
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#F8F3E9]/60 border border-[#171717]/15 rounded-md text-sm focus:outline-none focus:border-[#8B1E24]"
                  />
                </div>

                {authError && (
                  <p className="text-xs text-[#8B1E24] font-medium bg-[#8B1E24]/8 px-3 py-2 rounded">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="w-full py-3 min-h-[44px] bg-[#8B1E24] hover:bg-[#a1242b] disabled:opacity-60 text-[#FFFFFF] text-sm font-semibold rounded-md transition-colors"
                >
                  {authSubmitting
                    ? 'Verifying...'
                    : authStatus?.setupRequired
                    ? 'Claim Owner Account'
                    : 'Sign In to Dashboard'}
                </button>
              </form>
            </>
          )}
        </div>

        <p className="text-center text-xs text-[#F8F3E9]/45">
          Protected Sovannaphum Management Console
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F3E9] text-[#171717]">
      {/* Top Bar */}
      <header className="bg-[#171717] text-[#F8F3E9] border-b border-[#C8A45D]/25 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <SovannaphumCrest className="w-6 h-6 text-[#C8A45D] shrink-0" />
            <span className="font-serif text-lg sm:text-xl font-semibold truncate">
              Sovannaphum Owner Portal
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#C8A45D]">
              <ShieldCheck className="w-4 h-4" />
              <span>{adminUser}</span>
            </span>
            <button
              type="button"
              onClick={onBackToStorefront}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white/10 hover:bg-white/15 rounded-md transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>View Public Site</span>
            </button>
            <button
              type="button"
              onClick={() => setToken(null)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#F8F3E9]/75 hover:text-[#FFFFFF] border border-white/15 rounded-md"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          <div className="bg-[#FFFFFF] rounded-xl p-5 border border-[#171717]/10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
              Menu Items
            </p>
            <p className="mt-1 font-mono tabular-nums text-2xl font-semibold text-[#171717]">
              {dishes.length}
            </p>
          </div>
          <div className="bg-[#FFFFFF] rounded-xl p-5 border border-[#171717]/10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
              Categories
            </p>
            <p className="mt-1 font-mono tabular-nums text-2xl font-semibold text-[#171717]">
              {categories.length}
            </p>
          </div>
          <div className="bg-[#FFFFFF] rounded-xl p-5 border border-[#171717]/10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
              Active Orders
            </p>
            <p className="mt-1 font-mono tabular-nums text-2xl font-semibold text-[#8B1E24]">
              {orders.filter((o) => o.status !== 'completed' && o.status !== 'cancelled').length}
            </p>
          </div>
        </div>

        {/* Feedback Banners */}
        {actionError && (
          <div className="mb-6 px-4 py-3 bg-[#8B1E24]/10 border border-[#8B1E24]/30 text-[#8B1E24] text-sm rounded-lg flex items-center justify-between">
            <span>{actionError}</span>
            <button type="button" onClick={() => setActionError(null)}>
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
        {actionSuccess && (
          <div className="mb-6 px-4 py-3 bg-[#171717] text-[#C8A45D] text-sm rounded-lg flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span>{actionSuccess}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="inline-flex items-center gap-1 p-1 bg-[#FFFFFF] rounded-lg border border-[#171717]/10">
            {(
              [
                { id: 'dishes', label: 'Food Menu' },
                { id: 'categories', label: 'Categories' },
                { id: 'orders', label: `Orders (${orders.length})` },
              ] as Array<{ id: AdminTab; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#8B1E24] text-[#FFFFFF]'
                    : 'text-[#171717]/75 hover:text-[#171717]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'dishes' && (
            <button
              type="button"
              onClick={openCreateDishModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] bg-[#8B1E24] hover:bg-[#a1242b] text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider rounded-md transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Dish</span>
            </button>
          )}
        </div>

        {/* DISHES TAB */}
        {activeTab === 'dishes' && (
          <div className="space-y-5">
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-[#171717]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={dishSearch}
                onChange={(e) => setDishSearch(e.target.value)}
                placeholder="Filter dishes by English, Khmer, or category..."
                className="w-full pl-10 pr-4 py-2.5 bg-[#FFFFFF] border border-[#171717]/15 rounded-lg text-sm focus:outline-none focus:border-[#8B1E24]"
              />
            </div>

            {dataLoading ? (
              <p className="text-sm text-[#171717]/70 py-8">Loading menu items...</p>
            ) : (
              <div className="bg-[#FFFFFF] rounded-xl border border-[#171717]/10 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#171717]/10 text-[11px] font-semibold uppercase tracking-wider text-[#171717]/55">
                      <th className="py-3.5 px-4">Dish</th>
                      <th className="py-3.5 px-4">Category</th>
                      <th className="py-3.5 px-4">Price</th>
                      <th className="py-3.5 px-4">Featured</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#171717]/8 text-sm">
                    {filteredDishes.map((dish) => (
                      <tr key={dish.id} className="hover:bg-[#F8F3E9]/45">
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3.5">
                            <div className="w-14 h-11 rounded-md overflow-hidden bg-[#171717] shrink-0">
                              <DishArtwork
                                imageUrl={dish.imageUrl}
                                nameEn={dish.nameEn}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="font-serif text-base font-semibold text-[#171717]">
                                {dish.nameEn}
                              </p>
                              <p className="font-khmer text-xs text-[#8B1E24]">{dish.nameKm}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-[#171717]/75">
                          {dish.categoryNameEn}
                        </td>
                        <td className="py-3.5 px-4 font-mono tabular-nums font-semibold">
                          ${dish.price.toFixed(2)}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleToggleBadge(dish, 'popular')}
                              className={`px-2.5 py-1 text-xs rounded border transition-colors ${
                                dish.badge === 'popular'
                                  ? 'bg-[#8B1E24] text-[#FFFFFF] border-[#8B1E24]'
                                  : 'bg-[#F8F3E9] text-[#171717]/70 border-[#171717]/15'
                              }`}
                            >
                              Popular
                            </button>
                            <button
                              type="button"
                              onClick={() => handleToggleBadge(dish, 'recommended')}
                              className={`px-2.5 py-1 text-xs rounded border transition-colors ${
                                dish.badge === 'recommended'
                                  ? 'bg-[#C8A45D] text-[#171717] border-[#C8A45D] font-medium'
                                  : 'bg-[#F8F3E9] text-[#171717]/70 border-[#171717]/15'
                              }`}
                            >
                              Recommended
                            </button>
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <button
                            type="button"
                            onClick={() => handleToggleAvailability(dish)}
                            className={`px-2.5 py-1 text-xs font-medium rounded border ${
                              dish.isAvailable
                                ? 'bg-[#F8F3E9] text-[#171717] border-[#C8A45D]'
                                : 'bg-[#171717]/8 text-[#171717]/55 border-[#171717]/15'
                            }`}
                          >
                            {dish.isAvailable ? 'Available' : 'Hidden'}
                          </button>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditDishModal(dish)}
                              className="p-2 rounded hover:bg-[#F8F3E9] text-[#171717]/75 hover:text-[#171717]"
                              aria-label={`Edit ${dish.nameEn}`}
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteDish(dish)}
                              className="p-2 rounded hover:bg-[#8B1E24]/10 text-[#171717]/55 hover:text-[#8B1E24]"
                              aria-label={`Delete ${dish.nameEn}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* CATEGORIES TAB */}
        {activeTab === 'categories' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-[#FFFFFF] rounded-xl p-6 border border-[#171717]/10 h-fit">
              <div className="flex items-center gap-2 mb-4">
                <FolderPlus className="w-5 h-5 text-[#8B1E24]" />
                <h2 className="font-serif text-xl font-semibold">
                  {editingCategory ? 'Edit Category' : 'Add Category'}
                </h2>
              </div>

              <form onSubmit={handleSaveCategory} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#171717]/80 mb-1">
                    English Category Name
                  </label>
                  <input
                    type="text"
                    required
                    value={catNameEn}
                    onChange={(e) => setCatNameEn(e.target.value)}
                    placeholder="e.g. Royal Tasting Plates"
                    className="w-full px-3.5 py-2.5 bg-[#F8F3E9]/60 border border-[#171717]/15 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#171717]/80 mb-1">
                    Khmer Category Name (ភាសាខ្មែរ)
                  </label>
                  <input
                    type="text"
                    required
                    value={catNameKm}
                    onChange={(e) => setCatNameKm(e.target.value)}
                    placeholder="ឧទាហរណ៍៖ ម្ហូបពិសេសប្រចាំហាង"
                    className="w-full px-3.5 py-2.5 bg-[#F8F3E9]/60 border border-[#171717]/15 rounded-md text-sm font-khmer"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#171717]/80 mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={99}
                    value={catSortOrder}
                    onChange={(e) => setCatSortOrder(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F8F3E9]/60 border border-[#171717]/15 rounded-md text-sm font-mono tabular-nums"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-[#8B1E24] hover:bg-[#a1242b] text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider rounded-md"
                  >
                    {editingCategory ? 'Save Changes' : 'Create Category'}
                  </button>
                  {editingCategory && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCategory(null);
                        setCatNameEn('');
                        setCatNameKm('');
                      }}
                      className="px-4 py-2.5 border border-[#171717]/20 text-xs font-medium rounded-md"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="lg:col-span-7 bg-[#FFFFFF] rounded-xl border border-[#171717]/10 overflow-hidden">
              <ul className="divide-y divide-[#171717]/10">
                {categories.map((cat) => (
                  <li
                    key={cat.id}
                    className="px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#F8F3E9]/45"
                  >
                    <div>
                      <p className="font-serif text-lg font-semibold text-[#171717]">
                        {cat.sortOrder}. {cat.nameEn}
                      </p>
                      <p className="font-khmer text-xs text-[#8B1E24]">{cat.nameKm}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCategory(cat);
                          setCatNameEn(cat.nameEn);
                          setCatNameKm(cat.nameKm);
                          setCatSortOrder(String(cat.sortOrder));
                        }}
                        className="p-2 rounded hover:bg-[#F8F3E9]"
                        aria-label={`Edit ${cat.nameEn}`}
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteCategory(cat)}
                        className="p-2 rounded hover:bg-[#8B1E24]/10 text-[#171717]/55 hover:text-[#8B1E24]"
                        aria-label={`Delete ${cat.nameEn}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="bg-[#FFFFFF] rounded-xl p-12 text-center border border-[#171717]/10">
                <UtensilsCrossed className="w-9 h-9 text-[#171717]/25 mx-auto mb-3" />
                <p className="font-serif text-xl font-semibold">No orders placed yet</p>
                <p className="mt-1 text-sm text-[#171717]/65">
                  Orders submitted from the public restaurant menu will appear here in real time.
                </p>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="bg-[#FFFFFF] rounded-xl p-6 border border-[#171717]/10 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#171717]/10 pb-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-sm font-semibold text-[#8B1E24]">
                          {order.orderNumber}
                        </span>
                        <span className="text-xs text-[#171717]/60">
                          {order.orderType.replace('_', '-')} · {order.createdAt}
                        </span>
                      </div>
                      <p className="mt-1 font-medium text-base text-[#171717]">
                        {order.customerName} ·{' '}
                        <span className="font-mono text-sm">{order.customerPhone}</span>
                      </p>
                      {order.tableOrAddress && (
                        <p className="text-xs text-[#171717]/70 mt-0.5">{order.tableOrAddress}</p>
                      )}
                      {order.notes && (
                        <p className="text-xs text-[#8B1E24] mt-1">Note: {order.notes}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono tabular-nums text-lg font-semibold text-[#171717]">
                        ${order.totalAmount.toFixed(2)}
                      </span>
                      <select
                        value={order.status}
                        onChange={(e) =>
                          handleUpdateOrderStatus(order.id, e.target.value as OrderStatus)
                        }
                        aria-label={`Order status for ${order.orderNumber}`}
                        className="px-3 py-1.5 bg-[#F8F3E9] border border-[#171717]/15 rounded-md text-xs font-medium focus:outline-none focus:border-[#8B1E24]"
                      >
                        <option value="pending">Pending</option>
                        <option value="preparing">Preparing</option>
                        <option value="ready">Ready</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>

                  <ul className="space-y-1.5 text-sm">
                    {order.items.map((line) => (
                      <li key={line.id} className="flex justify-between text-[#171717]/80">
                        <span>
                          <span className="font-mono font-semibold mr-2">{line.quantity}×</span>
                          {line.nameEn}{' '}
                          <span className="font-khmer text-xs text-[#8B1E24]">({line.nameKm})</span>
                        </span>
                        <span className="font-mono tabular-nums">
                          ${(line.unitPrice * line.quantity).toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))
            )}
          </div>
        )}
      </main>

      {/* ADD / EDIT DISH MODAL */}
      {dishModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#171717]/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={editingDish ? 'Edit Dish' : 'Add Dish'}
        >
          <div className="bg-[#FFFFFF] text-[#171717] w-full max-w-2xl rounded-xl shadow-2xl border border-[#C8A45D]/30 my-8 overflow-hidden">
            <div className="px-6 py-4 border-b border-[#171717]/10 flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold">
                {editingDish ? `Edit: ${editingDish.nameEn}` : 'Add New Khmer Dish'}
              </h2>
              <button
                type="button"
                onClick={() => setDishModalOpen(false)}
                className="p-2 rounded hover:bg-[#F8F3E9]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveDish} className="p-6 space-y-5 max-h-[82vh] overflow-y-auto">
              {/* Photo Upload + Preview */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-5 aspect-[4/3] rounded-lg overflow-hidden bg-[#171717] border border-[#171717]/10">
                  <DishArtwork
                    imageUrl={formImageUrl}
                    nameEn={formNameEn || 'Dish Preview'}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 space-y-3">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717]/65">
                    Dish Photograph
                  </label>
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#171717] hover:bg-[#2a2a2a] text-[#F8F3E9] text-xs font-semibold rounded-md cursor-pointer transition-colors">
                    {uploadingImage ? (
                      <Upload className="w-4 h-4 animate-bounce" />
                    ) : (
                      <ImagePlus className="w-4 h-4 text-[#C8A45D]" />
                    )}
                    <span>{uploadingImage ? 'Uploading Photo...' : 'Upload Photo (JPG/PNG/WebP)'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleImageFileUpload}
                      className="sr-only"
                    />
                  </label>

                  <div>
                    <label className="block text-xs text-[#171717]/65 mb-1">
                      Or select a studio preset
                    </label>
                    <select
                      value={formImageUrl}
                      onChange={(e) => setFormImageUrl(e.target.value)}
                      className="w-full px-3 py-2 bg-[#F8F3E9]/60 border border-[#171717]/15 rounded-md text-xs"
                    >
                      {!PRESET_ARTWORKS.some((p) => p.value === formImageUrl) && (
                        <option value={formImageUrl}>Uploaded Photo ({formImageUrl})</option>
                      )}
                      {PRESET_ARTWORKS.map((preset) => (
                        <option key={preset.value} value={preset.value}>
                          {preset.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#171717]/80 mb-1">
                    English Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formNameEn}
                    onChange={(e) => setFormNameEn(e.target.value)}
                    placeholder="e.g. Fish Amok"
                    className="w-full px-3.5 py-2.5 bg-[#F8F3E9]/60 border border-[#171717]/15 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#171717]/80 mb-1">
                    Khmer Name (ភាសាខ្មែរ)
                  </label>
                  <input
                    type="text"
                    required
                    value={formNameKm}
                    onChange={(e) => setFormNameKm(e.target.value)}
                    placeholder="ឧទាហរណ៍៖ អាម៉ុកត្រី"
                    className="w-full px-3.5 py-2.5 bg-[#F8F3E9]/60 border border-[#171717]/15 rounded-md text-sm font-khmer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#171717]/80 mb-1">
                    Category
                  </label>
                  <select
                    value={formCategoryId}
                    onChange={(e) => setFormCategoryId(Number(e.target.value))}
                    className="w-full px-3 py-2.5 bg-[#F8F3E9]/60 border border-[#171717]/15 rounded-md text-sm"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.nameEn}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#171717]/80 mb-1">
                    Price (USD $)
                  </label>
                  <input
                    type="number"
                    step="0.25"
                    min="0.50"
                    max="500"
                    required
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F8F3E9]/60 border border-[#171717]/15 rounded-md text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#171717]/80 mb-1">
                    Highlight
                  </label>
                  <select
                    value={formBadge}
                    onChange={(e) =>
                      setFormBadge(e.target.value as '' | 'popular' | 'recommended')
                    }
                    className="w-full px-3 py-2.5 bg-[#F8F3E9]/60 border border-[#171717]/15 rounded-md text-sm"
                  >
                    <option value="">Standard Dish</option>
                    <option value="popular">Popular / House Favorite</option>
                    <option value="recommended">Chef Recommended</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#171717]/80 mb-1">
                    Spice Level
                  </label>
                  <select
                    value={formSpice}
                    onChange={(e) => setFormSpice(e.target.value as 'mild' | 'medium' | 'hot')}
                    className="w-full px-3 py-2.5 bg-[#F8F3E9]/60 border border-[#171717]/15 rounded-md text-sm"
                  >
                    <option value="mild">Gentle Spice</option>
                    <option value="medium">Medium Spice</option>
                    <option value="hot">Fiery Khmer Chili</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#171717]/80 mb-1">
                    Preparation Time
                  </label>
                  <input
                    type="text"
                    value={formPrepTime}
                    onChange={(e) => setFormPrepTime(e.target.value)}
                    placeholder="15 min"
                    className="w-full px-3.5 py-2.5 bg-[#F8F3E9]/60 border border-[#171717]/15 rounded-md text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#171717]/80 mb-1">
                  English Description
                </label>
                <textarea
                  rows={2}
                  required
                  value={formDescEn}
                  onChange={(e) => setFormDescEn(e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#F8F3E9]/60 border border-[#171717]/15 rounded-md text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#171717]/80 mb-1">
                  Khmer Description (ការពិពណ៌នាជាភាសាខ្មែរ)
                </label>
                <textarea
                  rows={2}
                  value={formDescKm}
                  onChange={(e) => setFormDescKm(e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#F8F3E9]/60 border border-[#171717]/15 rounded-md text-sm font-khmer"
                />
              </div>

              <label className="inline-flex items-center gap-2.5 text-sm font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={formAvailable}
                  onChange={(e) => setFormAvailable(e.target.checked)}
                  className="w-4 h-4 accent-[#8B1E24]"
                />
                <span>Visible on public restaurant menu</span>
              </label>

              <div className="pt-4 border-t border-[#171717]/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setDishModalOpen(false)}
                  className="px-5 py-2.5 border border-[#171717]/20 text-sm font-medium rounded-md"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingDish}
                  className="px-6 py-2.5 bg-[#8B1E24] hover:bg-[#a1242b] disabled:opacity-60 text-[#FFFFFF] text-sm font-semibold rounded-md"
                >
                  {savingDish ? 'Saving...' : editingDish ? 'Update Dish' : 'Publish Dish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
