import { useState } from 'react';

export function SovannaphumCrest({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 4L23.5 12.5L32 10L26.5 18L35 22L25.5 24.5L28 33L20 27.5L12 33L14.5 24.5L5 22L13.5 18L8 10L16.5 12.5L20 4Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="20" r="3.5" stroke="currentColor" strokeWidth="1.35" />
    </svg>
  );
}

export function KhmerBorderDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C8A45D]/45 to-[#C8A45D]/70" />
      <svg width="44" height="16" viewBox="0 0 44 16" fill="none" className="text-[#C8A45D] shrink-0">
        <path
          d="M22 1L26 8L22 15L18 8L22 1Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="currentColor"
          fillOpacity="0.16"
        />
        <path d="M2 8H15M29 8H42" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6" />
        <circle cx="11" cy="8" r="1.5" fill="currentColor" />
        <circle cx="33" cy="8" r="1.5" fill="currentColor" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C8A45D]/45 to-[#C8A45D]/70" />
    </div>
  );
}

function SvgDishScene({ slug, title }: { slug: string; title: string }) {
  const scenes: Record<
    string,
    { bg: string; accent: string; subtitle: string; icon: 'bowl' | 'noodle' | 'rice' | 'drink' | 'dessert' | 'pot' | 'fish' }
  > = {
    'svg:spring-rolls': {
      bg: 'from-[#231B16] via-[#2C211B] to-[#171717]',
      accent: '#C8A45D',
      subtitle: 'Fresh Herb Rolls',
      icon: 'rice',
    },
    'svg:bai-sach-chrouk': {
      bg: 'from-[#2A1916] via-[#3A1E1A] to-[#171717]',
      accent: '#C8A45D',
      subtitle: 'Charcoal Pork & Jasmine Rice',
      icon: 'rice',
    },
    'svg:fried-rice': {
      bg: 'from-[#241E16] via-[#31271B] to-[#171717]',
      accent: '#C8A45D',
      subtitle: 'Wok-Fired Kep Crab',
      icon: 'rice',
    },
    'svg:nom-banh-chok': {
      bg: 'from-[#1B241B] via-[#222E21] to-[#171717]',
      accent: '#C8A45D',
      subtitle: 'Artisanal Khmer Noodles',
      icon: 'noodle',
    },
    'svg:kuy-teav': {
      bg: 'from-[#251D17] via-[#32251C] to-[#171717]',
      accent: '#C8A45D',
      subtitle: '8-Hour Heritage Broth',
      icon: 'bowl',
    },
    'svg:samlor-korko': {
      bg: 'from-[#1F2418] via-[#29301F] to-[#171717]',
      accent: '#C8A45D',
      subtitle: 'Traditional Clay-Pot Soup',
      icon: 'pot',
    },
    'svg:seafood-steamed': {
      bg: 'from-[#182124] via-[#1F2C30] to-[#171717]',
      accent: '#C8A45D',
      subtitle: 'Kampot Peppercorn Catch',
      icon: 'fish',
    },
    'svg:khmer-drink': {
      bg: 'from-[#261D17] via-[#33241B] to-[#171717]',
      accent: '#C8A45D',
      subtitle: 'Palm Sugar & Roast',
      icon: 'drink',
    },
    'svg:khmer-dessert': {
      bg: 'from-[#221A20] via-[#2D2029] to-[#171717]',
      accent: '#C8A45D',
      subtitle: 'Pandan & Coconut Sweet',
      icon: 'dessert',
    },
  };

  const scene = scenes[slug] || {
    bg: 'from-[#251B18] via-[#2F201C] to-[#171717]',
    accent: '#C8A45D',
    subtitle: 'Khmer Culinary Craft',
    icon: 'bowl',
  };

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${scene.bg} flex flex-col items-center justify-center p-6 text-center overflow-hidden select-none`}
    >
      {/* Subtle Angkor diamond frame */}
      <div className="absolute inset-3 border border-[#C8A45D]/20 pointer-events-none" />
      <div className="absolute inset-4 border border-[#C8A45D]/10 pointer-events-none" />

      <svg
        viewBox="0 0 120 90"
        className="w-28 h-24 text-[#C8A45D] mb-2"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {scene.icon === 'noodle' || scene.icon === 'bowl' ? (
          <>
            <path d="M25 46C25 65 40 74 60 74C80 74 95 65 95 46H25Z" stroke="currentColor" strokeWidth="1.6" />
            <path d="M40 74L44 80H76L80 74" stroke="currentColor" strokeWidth="1.4" />
            <path d="M35 42C42 32 52 38 60 32C68 26 78 36 85 42" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M48 24C46 18 52 15 50 10" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.65" strokeLinecap="round" />
            <path d="M62 22C60 16 66 13 64 8" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.65" strokeLinecap="round" />
            <path d="M74 26C72 20 78 17 76 12" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.65" strokeLinecap="round" />
            <line x1="68" y1="38" x2="104" y2="18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="72" y1="42" x2="108" y2="24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </>
        ) : scene.icon === 'pot' ? (
          <>
            <ellipse cx="60" cy="40" rx="28" ry="8" stroke="currentColor" strokeWidth="1.5" />
            <path d="M32 40C28 56 36 74 60 74C84 74 92 56 88 40" stroke="currentColor" strokeWidth="1.6" />
            <path d="M27 44C21 44 21 52 29 52" stroke="currentColor" strokeWidth="1.4" />
            <path d="M93 44C99 44 99 52 91 52" stroke="currentColor" strokeWidth="1.4" />
            <path d="M50 28C48 21 54 18 52 12" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.65" strokeLinecap="round" />
            <path d="M64 26C62 19 68 16 66 10" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.65" strokeLinecap="round" />
          </>
        ) : scene.icon === 'drink' ? (
          <>
            <path d="M40 24H80L74 76H46L40 24Z" stroke="currentColor" strokeWidth="1.6" />
            <path d="M43 44H77" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
            <path d="M60 12L66 56" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <rect x="49" y="31" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
            <rect x="61" y="34" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
          </>
        ) : scene.icon === 'dessert' ? (
          <>
            <ellipse cx="60" cy="64" rx="34" ry="8" stroke="currentColor" strokeWidth="1.5" />
            <path d="M40 58L60 32L80 58H40Z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.12" />
            <path d="M45 50H75M50 43H70" stroke="currentColor" strokeWidth="1.1" />
            <circle cx="82" cy="54" r="8" stroke="currentColor" strokeWidth="1.3" />
          </>
        ) : scene.icon === 'fish' ? (
          <>
            <ellipse cx="60" cy="50" rx="38" ry="18" stroke="currentColor" strokeWidth="1.4" />
            <path d="M36 50C46 38 68 38 78 50C68 62 46 62 36 50Z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M78 50L90 42V58L78 50Z" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="44" cy="48" r="1.5" fill="currentColor" />
          </>
        ) : (
          <>
            <ellipse cx="60" cy="54" rx="34" ry="18" stroke="currentColor" strokeWidth="1.5" />
            <ellipse cx="60" cy="54" rx="24" ry="11" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
            <path d="M46 46C52 36 68 36 74 46" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="55" cy="52" r="2.2" fill="currentColor" fillOpacity="0.5" />
            <circle cx="65" cy="53" r="2.2" fill="currentColor" fillOpacity="0.5" />
          </>
        )}
      </svg>

      <span className="font-serif text-lg tracking-wide text-[#F8F3E9] leading-snug max-w-[90%]">
        {title}
      </span>
      <span className="mt-1 text-[11px] tracking-[0.18em] uppercase text-[#C8A45D]">
        {scene.subtitle}
      </span>
    </div>
  );
}

export function DishArtwork({
  imageUrl,
  nameEn,
  className = 'w-full h-full object-cover',
}: {
  imageUrl: string;
  nameEn: string;
  className?: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (!imageUrl || imageUrl.startsWith('svg:') || hasError) {
    return <SvgDishScene slug={imageUrl} title={nameEn} />;
  }

  return (
    <img
      src={imageUrl}
      alt={nameEn}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
