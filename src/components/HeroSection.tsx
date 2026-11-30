import { motion } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';
import { copy } from '../i18n/translations';
import type { Language } from '../types/restaurant';

export function HeroSection({ lang }: { lang: Language }) {
  const t = copy[lang];

  return (
    <section
      id="hero"
      className="relative min-h-[86vh] flex items-end lg:items-center overflow-hidden bg-[#171717] text-[#F8F3E9]"
    >
      {/* Full-bleed Cambodian feast photography */}
      <img
        src="/src/assets/images/hero_khmer_feast_1795946052242.jpg"
        alt="Traditional Cambodian fine dining feast with Fish Amok and Beef Lok Lak"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Measured contrast scrim */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#171717]/92 via-[#171717]/72 to-[#171717]/35"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#171717]/85 via-transparent to-[#171717]/30"
        aria-hidden="true"
      />

      {/* Subtle gold architectural frame inset */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-8 border border-[#C8A45D]/20"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-12 py-20 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs sm:text-sm tracking-[0.2em] uppercase text-[#C8A45D] font-medium mb-4">
            {t.hero.eyebrow}
          </p>

          <h1
            className="font-serif font-semibold tracking-tight text-[#FFFFFF] leading-[1.06]"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.35rem)' }}
          >
            {t.hero.headline}
          </h1>

          <p className="mt-4 font-khmer text-2xl sm:text-3xl font-medium text-[#C8A45D]">
            {t.hero.khmerSubtitle}
          </p>

          <p className="mt-5 text-base sm:text-lg text-[#F8F3E9]/88 leading-relaxed max-w-xl">
            {t.hero.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] bg-[#8B1E24] hover:bg-[#a1242b] text-[#FFFFFF] text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D]"
            >
              <span>{t.hero.exploreMenu}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] border border-[#C8A45D]/70 hover:border-[#C8A45D] hover:bg-[#C8A45D]/12 text-[#F8F3E9] text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D]"
            >
              <span>{t.hero.contactUs}</span>
            </a>
          </div>

          <div className="mt-10 pt-6 border-t border-[#C8A45D]/25 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#F8F3E9]/75">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C8A45D]" />
              <span>{t.hero.locationLine}</span>
            </span>
            <span aria-hidden="true" className="text-[#C8A45D]/60">
              ·
            </span>
            <span>{t.hero.hoursLine}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
