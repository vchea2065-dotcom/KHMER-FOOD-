import { useCallback, useEffect, useState } from 'react';
import { AboutSection, GallerySection } from './components/AboutAndGallery';
import { AdminDashboard } from './components/AdminDashboard';
import { CartDrawer } from './components/CartDrawer';
import { DishDetailModal } from './components/DishDetailModal';
import { FindUsSection } from './components/FindUsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import type { CartItem, Category, Language, MenuItem } from './types/restaurant';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(
    () => window.location.pathname.startsWith('/admin')
  );
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const [categories, setCategories] = useState<Category[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [menuLoading, setMenuLoading] = useState(true);
  const [menuError, setMenuError] = useState<string | null>(null);

  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setIsAdminRoute(window.location.pathname.startsWith('/admin'));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const loadStorefrontData = useCallback(async () => {
    setMenuLoading(true);
    setMenuError(null);
    try {
      const [catRes, menuRes] = await Promise.all([
        fetch('/api/categories'),
        fetch('/api/menu'),
      ]);
      if (!catRes.ok || !menuRes.ok) {
        throw new Error('Unable to load menu data.');
      }
      const [catData, menuData] = await Promise.all([catRes.json(), menuRes.json()]);
      setCategories(catData);
      setMenuItems(menuData);
    } catch {
      setMenuError('Unable to load our Khmer menu right now. Please try again.');
    } finally {
      setMenuLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStorefrontData();
  }, [loadStorefrontData]);

  const navigateToAdmin = () => {
    window.history.pushState({}, '', '/admin');
    setIsAdminRoute(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToStorefront = () => {
    window.history.pushState({}, '', '/');
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (item: MenuItem, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.menuItem.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.menuItem.id === item.id
            ? { ...entry, quantity: Math.min(30, entry.quantity + qty) }
            : entry
        );
      }
      return [...prev, { menuItem: item, quantity: qty }];
    });
  };

  const handleUpdateCartQty = (menuItemId: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.menuItem.id === menuItemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveCartItem = (menuItemId: number) => {
    setCart((prev) => prev.filter((entry) => entry.menuItem.id !== menuItemId));
  };

  const totalCartCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3E9] text-[#171717]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {isAdminRoute ? (
        <AdminDashboard
          onBackToStorefront={navigateToStorefront}
          onDataMutated={loadStorefrontData}
        />
      ) : (
        <>
          <Navbar
            lang={lang}
            onToggleLang={setLang}
            cartCount={totalCartCount}
            onOpenCart={() => setCartOpen(true)}
            onOpenAdmin={navigateToAdmin}
          />

          <main className="flex-1">
            <HeroSection lang={lang} />
            <MenuSection
              lang={lang}
              categories={categories}
              items={menuItems}
              loading={menuLoading}
              error={menuError}
              onRetry={loadStorefrontData}
              onSelectItem={setSelectedDish}
              onAddToCart={(item) => handleAddToCart(item, 1)}
            />
            <AboutSection lang={lang} />
            <GallerySection lang={lang} />
            <FindUsSection lang={lang} />
          </main>

          <Footer lang={lang} onOpenAdmin={navigateToAdmin} />

          <DishDetailModal
            item={selectedDish}
            lang={lang}
            onClose={() => setSelectedDish(null)}
            onAddToCart={handleAddToCart}
          />

          <CartDrawer
            open={cartOpen}
            onClose={() => setCartOpen(false)}
            lang={lang}
            items={cart}
            onUpdateQty={handleUpdateCartQty}
            onRemoveItem={handleRemoveCartItem}
            onClearCart={() => setCart([])}
          />
        </>
      )}
    </div>
  );
}
