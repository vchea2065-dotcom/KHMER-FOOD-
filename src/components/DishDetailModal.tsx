import { Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { copy } from '../i18n/translations';
import type { Language, MenuItem } from '../types/restaurant';
import { DishArtwork } from './KhmerMotifs';

interface DishDetailModalProps {
  item: MenuItem | null;
  lang: Language;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number) => void;
}

export function DishDetailModal({ item, lang, onClose, onAddToCart }: DishDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const t = copy[lang];

  useEffect(() => {
    setQuantity(1);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const badgeLabel =
    item.badge === 'popular'
      ? t.menu.popularLabel
      : item.badge === 'recommended'
      ? t.menu.recommendedLabel
      : '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#171717]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#FFFFFF] text-[#171717] rounded-xl overflow-hidden shadow-2xl border border-[#C8A45D]/25"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dish details"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#171717]/75 hover:bg-[#171717] text-[#F8F3E9] flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[16/10] w-full bg-[#171717] overflow-hidden">
          <DishArtwork imageUrl={item.imageUrl} nameEn={item.nameEn} className="w-full h-full object-cover" />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#171717]/60">
            <span>{lang === 'km' ? item.categoryNameKm : item.categoryNameEn}</span>
            <span aria-hidden="true">·</span>
            <span>{t.menu.spice[item.spiceLevel]}</span>
            <span aria-hidden="true">·</span>
            <span>
              {t.menu.prepTime} {item.prepTime}
            </span>
            {badgeLabel && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#8B1E24]">{badgeLabel}</span>
              </>
            )}
          </div>

          <div className="mt-3 flex items-baseline justify-between gap-4">
            <div>
              <h3 id="dish-modal-title" className="font-serif text-3xl font-semibold text-[#171717]">
                {item.nameEn}
              </h3>
              <p className="font-khmer text-lg font-medium text-[#8B1E24] mt-1">{item.nameKm}</p>
            </div>
            <span className="font-mono tabular-nums text-2xl font-semibold text-[#171717]">
              ${item.price.toFixed(2)}
            </span>
          </div>

          <p className="mt-4 text-sm sm:text-base text-[#171717]/80 leading-relaxed">
            {lang === 'km' ? item.descriptionKm || item.descriptionEn : item.descriptionEn}
          </p>
          {lang === 'en' && item.descriptionKm && (
            <p className="mt-2 font-khmer text-sm text-[#171717]/60 leading-relaxed">
              {item.descriptionKm}
            </p>
          )}

          <div className="mt-7 pt-5 border-t border-[#171717]/10 flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center border border-[#171717]/20 rounded-md">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center hover:bg-[#F8F3E9] transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center font-mono tabular-nums text-sm font-semibold">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                className="w-10 h-10 flex items-center justify-center hover:bg-[#F8F3E9] transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(item, quantity);
                onClose();
              }}
              className="flex-1 sm:flex-none px-7 py-3 min-h-[44px] bg-[#8B1E24] hover:bg-[#a1242b] text-[#FFFFFF] text-sm font-semibold rounded-md transition-colors"
            >
              {t.menu.addToOrder} · ${(item.price * quantity).toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
