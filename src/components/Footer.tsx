import { copy } from '../i18n/translations';
import type { Language } from '../types/restaurant';
import { KhmerBorderDivider, SovannaphumCrest } from './KhmerMotifs';

export function Footer({
  lang,
  onOpenAdmin,
}: {
  lang: Language;
  onOpenAdmin: () => void;
}) {
  const t = copy[lang];
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#171717] text-[#F8F3E9] border-t border-[#C8A45D]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-sm">
            <div className="flex items-center gap-2.5">
              <SovannaphumCrest className="w-6 h-6 text-[#C8A45D]" />
              <span className="font-serif text-xl font-semibold tracking-wide">
                {t.brandName}
              </span>
            </div>
            <p className="text-sm text-[#F8F3E9]/70 leading-relaxed">{t.footer.tagline}</p>
          </div>

          <nav className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm text-[#F8F3E9]/80">
            <a href="#hero" className="hover:text-[#C8A45D] transition-colors">
              {t.nav.home}
            </a>
            <a href="#menu" className="hover:text-[#C8A45D] transition-colors">
              {t.nav.menu}
            </a>
            <a href="#about" className="hover:text-[#C8A45D] transition-colors">
              {t.nav.about}
            </a>
            <a href="#gallery" className="hover:text-[#C8A45D] transition-colors">
              {t.nav.gallery}
            </a>
            <a href="#contact" className="hover:text-[#C8A45D] transition-colors">
              {t.nav.contact}
            </a>
          </nav>
        </div>

        <KhmerBorderDivider className="my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8F3E9]/55">
          <p>
            © {year} {t.footer.rights}
          </p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="text-[#C8A45D] hover:underline font-medium"
          >
            {t.footer.ownerPortal}
          </button>
        </div>
      </div>
    </footer>
  );
}
