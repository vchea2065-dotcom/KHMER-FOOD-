import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { copy } from '../i18n/translations';
import type { Language } from '../types/restaurant';
import { KhmerBorderDivider } from './KhmerMotifs';

interface GalleryItem {
  src: string;
  titleEn: string;
  titleKm: string;
  captionEn: string;
  captionKm: string;
  spanClass: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: '/src/assets/images/gallery_khmer_interior_1795946054042.jpg',
    titleEn: 'The Teakwood Dining Hall',
    titleKm: 'សាលទទួលទានអាហារឈើប្រណីត',
    captionEn: 'Carved Angkor reliefs, warm brass lanterns, and fresh lotus tables.',
    captionKm: 'រចនាបថអង្គរ ចង្កៀងស្ពាន់ និងផ្កាឈូកស្រស់លើតុអាហារ។',
    spanClass: 'md:col-span-2 aspect-[16/9]',
  },
  {
    src: '/src/assets/images/dish_fish_amok_1795946051615.jpg',
    titleEn: 'Royal Banana-Leaf Fish Amok',
    titleKm: 'អាម៉ុកត្រីកន្ទោងស្លឹកចេក',
    captionEn: 'Hand-folded banana leaf cups steamed fresh to order.',
    captionKm: 'កន្ទោងស្លឹកចេកបត់ដោយដៃ និងចំហុយថ្មីៗ។',
    spanClass: 'aspect-[4/3]',
  },
  {
    src: '/src/assets/images/dish_beef_lok_lak_1795946052080.jpg',
    titleEn: 'Kampot Pepper Beef Lok Lak',
    titleKm: 'ឡុកឡាក់សាច់គោម្រេចកំពត',
    captionEn: 'Seared tenderloin paired with freshly crushed Kampot pepper & lime.',
    captionKm: 'សាច់គោភ្លៅឆាក្តៅជាមួយទឹកជ្រលក់ម្រេចកំពតក្រូចឆ្មារ។',
    spanClass: 'aspect-[4/3]',
  },
  {
    src: '/src/assets/images/dish_khmer_curry_1795946054414.jpg',
    titleEn: 'Slow-Simmered Khmer Red Curry',
    titleKm: 'សម្លការីខ្មែរ',
    captionEn: 'Golden coconut broth prepared from hand-pounded morning kroeung.',
    captionKm: 'ខ្ទិះដូងក្រអូបរំងាស់ជាមួយគ្រឿងបុកស្រស់ៗ។',
    spanClass: 'aspect-[4/3]',
  },
  {
    src: '/src/assets/images/dish_grilled_seafood_1795946053025.jpg',
    titleEn: 'Charcoal Prawns & Lemongrass Grill',
    titleKm: 'បង្គា និងមាន់អាំងគល់ស្លឹកគ្រៃ',
    captionEn: 'Seared over hardwood charcoal with Koh Kong chili-lime sauce.',
    captionKm: 'អាំងលើភ្លើងធ្យូងឈើ និងទឹកត្រីកោះកុង។',
    spanClass: 'aspect-[4/3]',
  },
  {
    src: '/src/assets/images/hero_khmer_feast_1795946052242.jpg',
    titleEn: 'Evening Cambodian Banquet',
    titleKm: 'អាហារពេលល្ងាចបែបខ្មែរ',
    captionEn: 'Shared family-style dining illuminated by warm candlelight.',
    captionKm: 'បទពិសោធន៍អាហារជុំគ្រួសារក្រោមពន្លឺភ្លើងទៀនដ៏កក់ក្តៅ។',
    spanClass: 'md:col-span-2 aspect-[16/9]',
  },
];

export function AboutSection({ lang }: { lang: Language }) {
  const t = copy[lang];

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#171717] text-[#F8F3E9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C8A45D]">
              {t.about.eyebrow}
            </p>
            <h2
              className="mt-3 font-serif font-semibold text-[#FFFFFF] leading-[1.12]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
            >
              {t.about.headline}
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#F8F3E9]/90 leading-relaxed">
              {t.about.lead}
            </p>
            <p className="mt-4 text-sm sm:text-base text-[#F8F3E9]/75 leading-relaxed">
              {t.about.bodyOne}
            </p>
            <p className="mt-4 text-sm sm:text-base text-[#F8F3E9]/75 leading-relaxed">
              {t.about.bodyTwo}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="h-full min-h-[340px] rounded-xl overflow-hidden border border-[#C8A45D]/25">
              <img
                src="/src/assets/images/gallery_khmer_interior_1795946054042.jpg"
                alt="Sovannaphum luxury Cambodian dining room interior"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* 3-Column Culinary Pillars */}
        <div className="mt-14 pt-12 border-t border-[#C8A45D]/20 grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.about.pillars.map((pillar, index) => (
            <div key={pillar.title} className="space-y-2">
              <p className="font-mono text-xs text-[#C8A45D]">0{index + 1}.</p>
              <h3 className="font-serif text-xl font-semibold text-[#FFFFFF]">{pillar.title}</h3>
              <p className="text-sm text-[#F8F3E9]/72 leading-relaxed">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GallerySection({ lang }: { lang: Language }) {
  const t = copy[lang];
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % GALLERY_ITEMS.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  const activePhoto = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#FFFFFF] text-[#171717]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8B1E24]">
            {t.gallery.eyebrow}
          </p>
          <h2
            className="mt-2 font-serif font-semibold text-[#171717]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
          >
            {t.gallery.title}
          </h2>
          <p className="mt-3 text-base text-[#171717]/75 leading-relaxed">
            {t.gallery.subtitle}
          </p>
        </div>

        <KhmerBorderDivider className="max-w-md mx-auto my-8" />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {GALLERY_ITEMS.map((photo, index) => (
            <button
              key={photo.titleEn}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className={`group relative overflow-hidden rounded-xl bg-[#171717] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E24] ${photo.spanClass}`}
            >
              <img
                src={photo.src}
                alt={lang === 'km' ? photo.titleKm : photo.titleEn}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/85 via-[#171717]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-[#F8F3E9]">
                <p className="font-serif text-lg sm:text-xl font-semibold leading-snug">
                  {lang === 'km' ? photo.titleKm : photo.titleEn}
                </p>
                <p className="mt-1 text-xs text-[#F8F3E9]/80 line-clamp-1">
                  {lang === 'km' ? photo.captionKm : photo.captionEn}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#171717]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.titleEn}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close gallery lightbox"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-[#F8F3E9] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
            }}
            aria-label="Previous photo"
            className="hidden sm:flex w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-[#F8F3E9] items-center justify-center mr-4 shrink-0"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-4xl w-full bg-[#171717] rounded-xl overflow-hidden border border-[#C8A45D]/30"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/10] w-full bg-black">
              <img
                src={activePhoto.src}
                alt={activePhoto.titleEn}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-5 sm:p-6 flex items-center justify-between gap-4 border-t border-[#C8A45D]/20 text-[#F8F3E9]">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold">
                  {lang === 'km' ? activePhoto.titleKm : activePhoto.titleEn}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#F8F3E9]/75">
                  {lang === 'km' ? activePhoto.captionKm : activePhoto.captionEn}
                </p>
              </div>
              <span className="font-mono tabular-nums text-xs text-[#C8A45D] shrink-0">
                {lightboxIndex + 1} / {GALLERY_ITEMS.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length);
            }}
            aria-label="Next photo"
            className="hidden sm:flex w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-[#F8F3E9] items-center justify-center ml-4 shrink-0"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
