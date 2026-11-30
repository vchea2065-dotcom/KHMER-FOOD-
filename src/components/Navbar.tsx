import { Menu, ShoppingBag, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';
import { copy } from '../i18n/translations';
import type { Language } from '../types/restaurant';
import { SovannaphumCrest } from './KhmerMotifs';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAdmin: () => void;
}

export function Navbar({ lang, onToggleLang, cartCount, onOpenCart, onOpenAdmin }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = copy[lang];

  const navItems = [
    { href: '#hero', label: t.nav.home },
    { href: '#menu', label: t.nav.menu },
    { href: '#about', label: t.nav.about },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#171717]/95 backdrop-blur-md border-b border-[#C8A45D]/20 text-[#F8F3E9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 text-xl font-serif font-semibold tracking-wide text-[#F8F3E9] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D] rounded"
        >
          <SovannaphumCrest className="w-6 h-6 text-[#C8A45D]" />
          <span className={lang === 'km' ? 'font-khmer text-lg' : ''}>{t.brandName}</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#F8F3E9]/85" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#C8A45D] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-[#C8A45D] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switch, Order Bag & Owner Portal */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            className="hidden sm:inline-flex items-center border border-[#C8A45D]/30 rounded-md p-0.5 bg-[#171717]"
            role="group"
            aria-label="Language selector"
          >
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                lang === 'en' ? 'bg-[#C8A45D] text-[#171717]' : 'text-[#F8F3E9]/75 hover:text-[#F8F3E9]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('km')}
              className={`px-2.5 py-1 text-xs font-medium font-khmer rounded transition-colors whitespace-nowrap shrink-0 ${
                lang === 'km' ? 'bg-[#C8A45D] text-[#171717]' : 'text-[#F8F3E9]/75 hover:text-[#F8F3E9]'
              }`}
            >
              ខ្មែរ
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#F8F3E9]/80 hover:text-[#C8A45D] border border-transparent hover:border-[#C8A45D]/30 rounded-md transition-colors whitespace-nowrap shrink-0"
            title={t.nav.admin}
          >
            <ShieldCheck className="w-4 h-4 text-[#C8A45D]" />
            <span>{t.nav.admin}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-semibold tracking-wide bg-[#8B1E24] hover:bg-[#a1232a] text-[#FFFFFF] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D]"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{t.nav.orderBag}</span>
            <span className="font-mono tabular-nums text-[#F8F3E9]/95">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#F8F3E9] hover:bg-white/10 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#C8A45D]/20 bg-[#171717] px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 min-h-[44px] text-base font-medium text-[#F8F3E9]/90 hover:text-[#C8A45D] hover:bg-white/5 rounded-md transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 mt-2 border-t border-[#C8A45D]/15 flex items-center justify-between gap-3 px-2">
            <div className="inline-flex items-center border border-[#C8A45D]/30 rounded-md p-0.5">
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-3 py-1.5 text-xs font-medium rounded ${
                  lang === 'en' ? 'bg-[#C8A45D] text-[#171717]' : 'text-[#F8F3E9]/80'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('km')}
                className={`px-3 py-1.5 text-xs font-medium font-khmer rounded ${
                  lang === 'km' ? 'bg-[#C8A45D] text-[#171717]' : 'text-[#F8F3E9]/80'
                }`}
              >
                ភាសាខ្មែរ
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-[#C8A45D] border border-[#C8A45D]/35 rounded-md"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{t.nav.admin}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
