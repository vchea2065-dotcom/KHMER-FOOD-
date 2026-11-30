import { motion } from 'motion/react';
import { Plus, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { copy } from '../i18n/translations';
import type { Category, Language, MenuItem } from '../types/restaurant';
import { DishArtwork, KhmerBorderDivider } from './KhmerMotifs';

interface MenuSectionProps {
  lang: Language;
  categories: Category[];
  items: MenuItem[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  onSelectItem: (item: MenuItem) => void;
  onAddToCart: (item: MenuItem) => void;
}

export function MenuSection({
  lang,
  categories,
  items,
  loading,
  error,
  onRetry,
  onSelectItem,
  onAddToCart,
}: MenuSectionProps) {
  const t = copy[lang];
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [justAddedId, setJustAddedId] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory =
        selectedCategoryId === 'all' || item.categoryId === selectedCategoryId;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.nameEn.toLowerCase().includes(q) ||
        item.nameKm.toLowerCase().includes(q) ||
        item.descriptionEn.toLowerCase().includes(q) ||
        item.descriptionKm.toLowerCase().includes(q)
      );
    });
  }, [items, selectedCategoryId, searchQuery]);

  const handleQuickAdd = (e: React.MouseEvent, item: MenuItem) => {
    e.stopPropagation();
    onAddToCart(item);
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 1200);
  };

  return (
    <section id="menu" className="py-20 lg:py-28 bg-[#F8F3E9] text-[#171717]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mx-auto text-center"
        >
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8B1E24]">
            {t.menu.eyebrow}
          </p>
          <h2
            className="mt-2 font-serif font-semibold text-[#171717]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
          >
            {t.menu.title}
          </h2>
          <p className="mt-3 text-base text-[#171717]/75 leading-relaxed">
            {t.menu.subtitle}
          </p>
        </motion.div>

        <KhmerBorderDivider className="max-w-md mx-auto my-8" />

        {/* Search + Category Filter Bar */}
        <div className="space-y-5 mb-10">
          <div className="max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-[#171717]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.menu.searchPlaceholder}
              aria-label={t.menu.searchPlaceholder}
              className="w-full pl-10 pr-10 py-2.5 min-h-[44px] bg-[#FFFFFF] border border-[#171717]/15 rounded-lg text-sm text-[#171717] placeholder:text-[#171717]/45 focus:outline-none focus:border-[#8B1E24] focus:ring-1 focus:ring-[#8B1E24] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#171717]/50 hover:text-[#171717] p-1"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin justify-start lg:justify-center"
            role="tablist"
            aria-label="Menu categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategoryId === 'all'}
              onClick={() => setSelectedCategoryId('all')}
              className={`px-4 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                selectedCategoryId === 'all'
                  ? 'bg-[#8B1E24] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] text-[#171717]/80 hover:text-[#171717] border border-[#171717]/10'
              }`}
            >
              {t.menu.allCategories}
            </button>
            {categories.map((cat) => {
              const active = selectedCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategoryId(cat.id)}
                  className={`px-4 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#8B1E24] text-[#FFFFFF]'
                      : 'bg-[#FFFFFF] text-[#171717]/80 hover:text-[#171717] border border-[#171717]/10'
                  }`}
                >
                  <span className={lang === 'km' ? 'font-khmer' : ''}>
                    {lang === 'km' ? cat.nameKm : cat.nameEn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading, Error, Empty, or Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-[#FFFFFF] rounded-xl overflow-hidden border border-[#171717]/8 animate-pulse"
              >
                <div className="aspect-[4/3] bg-[#171717]/10" />
                <div className="p-6 space-y-3">
                  <div className="h-3 w-1/3 bg-[#171717]/10 rounded" />
                  <div className="h-5 w-2/3 bg-[#171717]/12 rounded" />
                  <div className="h-4 w-full bg-[#171717]/8 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="max-w-lg mx-auto bg-[#FFFFFF] rounded-xl p-8 text-center border border-[#8B1E24]/25">
            <p className="text-sm text-[#8B1E24] font-medium">{error}</p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 px-5 py-2.5 bg-[#8B1E24] text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider rounded-md"
            >
              Retry
            </button>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="max-w-lg mx-auto bg-[#FFFFFF] rounded-xl p-10 text-center border border-[#171717]/10">
            <h3 className="font-serif text-2xl font-semibold text-[#171717]">{t.menu.emptyTitle}</h3>
            <p className="mt-2 text-sm text-[#171717]/70">{t.menu.emptySubtitle}</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategoryId('all');
                setSearchQuery('');
              }}
              className="mt-5 px-5 py-2.5 bg-[#171717] text-[#F8F3E9] text-xs font-semibold uppercase tracking-wider rounded-md"
            >
              {t.menu.allCategories}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredItems.map((item) => {
              const catLabel =
                lang === 'km'
                  ? item.categoryNameKm || ''
                  : item.categoryNameEn || '';
              const badgeLabel =
                item.badge === 'popular'
                  ? t.menu.popularLabel
                  : item.badge === 'recommended'
                  ? t.menu.recommendedLabel
                  : '';
              const isJustAdded = justAddedId === item.id;

              return (
                <article
                  key={item.id}
                  onClick={() => onSelectItem(item)}
                  className="group bg-[#FFFFFF] rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#171717]">
                    <DishArtwork
                      imageUrl={item.imageUrl}
                      nameEn={item.nameEn}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    {/* Unboxed zero-pill metadata */}
                    <div className="flex items-center gap-2 text-xs text-[#171717]/60">
                      <span className="truncate">{catLabel}</span>
                      {badgeLabel && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#8B1E24] whitespace-nowrap">
                            {badgeLabel}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="mt-2 flex items-baseline justify-between gap-3">
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-[#171717] leading-snug">
                          {item.nameEn}
                        </h3>
                        <p className="font-khmer text-sm font-medium text-[#8B1E24] mt-0.5">
                          {item.nameKm}
                        </p>
                      </div>
                      <span className="font-mono tabular-nums text-base font-semibold text-[#171717] shrink-0">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-[#171717]/75 leading-relaxed line-clamp-2 flex-1">
                      {lang === 'km' ? item.descriptionKm || item.descriptionEn : item.descriptionEn}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#171717]/8 flex items-center justify-between gap-3">
                      <span className="text-xs text-[#171717]/55">
                        {t.menu.prepTime} · {item.prepTime}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => handleQuickAdd(e, item)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          isJustAdded
                            ? 'bg-[#171717] text-[#C8A45D]'
                            : 'bg-[#8B1E24] hover:bg-[#a1242b] text-[#FFFFFF]'
                        }`}
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{isJustAdded ? t.menu.addedToast : t.menu.addToOrder}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
