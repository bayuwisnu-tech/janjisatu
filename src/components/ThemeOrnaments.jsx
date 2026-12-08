import React from 'react';

export function ThemeDivider({ ornament, color = '#D4AF37', className = '' }) {
  switch (ornament) {
    case 'gunungan':
      return (
        <div className={`flex items-center justify-center gap-3 my-4 ${className}`}>
          <span className="h-[1px] w-14 opacity-50" style={{ backgroundColor: color }} />
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path
              d="M20 4C15 11 9 18 9 27C9 31 14 34 20 34C26 34 31 31 31 27C31 18 25 11 20 4Z"
              stroke={color}
              strokeWidth="1.4"
            />
            <path d="M20 9V31M14 23C16.5 21 23.5 21 26 23M16 17C18 15.5 22 15.5 24 17" stroke={color} strokeWidth="1.2" />
            <circle cx="20" cy="27" r="2" fill={color} />
          </svg>
          <span className="h-[1px] w-14 opacity-50" style={{ backgroundColor: color }} />
        </div>
      );
    case 'sakura':
      return (
        <div className={`flex items-center justify-center gap-3 my-4 ${className}`}>
          <span className="h-[1px] w-14 opacity-40" style={{ backgroundColor: color }} />
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <g stroke={color} strokeWidth="1.2" fill={color} fillOpacity="0.16">
              <ellipse cx="16" cy="9" rx="3.2" ry="6" />
              <ellipse cx="16" cy="23" rx="3.2" ry="6" />
              <ellipse cx="9" cy="16" rx="6" ry="3.2" />
              <ellipse cx="23" cy="16" rx="6" ry="3.2" />
            </g>
            <circle cx="16" cy="16" r="2.2" fill={color} />
          </svg>
          <span className="h-[1px] w-14 opacity-40" style={{ backgroundColor: color }} />
        </div>
      );
    case 'artdeco':
      return (
        <div className={`flex items-center justify-center gap-2 my-4 ${className}`}>
          <span className="h-[1px] w-16 opacity-60" style={{ backgroundColor: color }} />
          <svg width="36" height="20" viewBox="0 0 36 20" fill="none">
            <path d="M18 2L26 10L18 18L10 10L18 2Z" stroke={color} strokeWidth="1.2" />
            <path d="M18 6L22 10L18 14L14 10L18 6Z" fill={color} fillOpacity="0.45" />
            <path d="M2 10H10M26 10H34" stroke={color} strokeWidth="1.2" />
          </svg>
          <span className="h-[1px] w-16 opacity-60" style={{ backgroundColor: color }} />
        </div>
      );
    case 'botanical':
      return (
        <div className={`flex items-center justify-center gap-3 my-4 ${className}`}>
          <svg width="88" height="24" viewBox="0 0 88 24" fill="none">
            <path d="M4 12C22 12 34 12 44 12C54 12 66 12 84 12" stroke={color} strokeWidth="1" strokeOpacity="0.5" />
            <path d="M32 12C30 6 24 4 20 7C24 10 28 11 32 12Z" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="1" />
            <path d="M56 12C58 6 64 4 68 7C64 10 60 11 56 12Z" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="1" />
            <path d="M44 4C41 8 41 16 44 20C47 16 47 8 44 4Z" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="1.1" />
          </svg>
        </div>
      );
    case 'minimal':
      return (
        <div className={`flex items-center justify-center gap-4 my-4 ${className}`}>
          <span className="h-[1px] w-10 opacity-35" style={{ backgroundColor: color }} />
          <span className="h-1.5 w-1.5 rotate-45" style={{ backgroundColor: color }} />
          <span className="h-[1px] w-10 opacity-35" style={{ backgroundColor: color }} />
        </div>
      );
    case 'siger':
      return (
        <div className={`flex items-center justify-center gap-3 my-4 ${className}`}>
          <span className="h-[1px] w-12 opacity-45" style={{ backgroundColor: color }} />
          <svg width="46" height="24" viewBox="0 0 46 24" fill="none">
            <path d="M4 18C10 18 14 14 23 4C32 14 36 18 42 18" stroke={color} strokeWidth="1.4" />
            <path d="M12 19C16 16 20 14 23 9C26 14 30 16 34 19" stroke={color} strokeWidth="1.2" />
            <circle cx="23" cy="17" r="2" fill={color} />
          </svg>
          <span className="h-[1px] w-12 opacity-45" style={{ backgroundColor: color }} />
        </div>
      );
    case 'waves':
      return (
        <div className={`flex items-center justify-center my-4 ${className}`}>
          <svg width="96" height="18" viewBox="0 0 96 18" fill="none">
            <path
              d="M2 9C10 3 18 3 26 9C34 15 42 15 50 9C58 3 66 3 74 9C82 15 88 14 94 9"
              stroke={color}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );
    case 'boho':
      return (
        <div className={`flex items-center justify-center gap-3 my-4 ${className}`}>
          <span className="h-[1px] w-12 opacity-45" style={{ backgroundColor: color }} />
          <svg width="34" height="24" viewBox="0 0 34 24" fill="none">
            <path d="M5 19A12 12 0 0 1 29 19" stroke={color} strokeWidth="1.4" />
            <path d="M10 19A7 7 0 0 1 24 19" stroke={color} strokeWidth="1.2" />
            <circle cx="17" cy="19" r="2" fill={color} />
          </svg>
          <span className="h-[1px] w-12 opacity-45" style={{ backgroundColor: color }} />
        </div>
      );
    case 'stars':
      return (
        <div className={`flex items-center justify-center gap-3 my-4 ${className}`}>
          <span className="h-[1px] w-12 opacity-40" style={{ backgroundColor: color }} />
          <svg width="36" height="24" viewBox="0 0 36 24" fill="none">
            <path d="M18 2L19.8 9.2L27 11L19.8 12.8L18 20L16.2 12.8L9 11L16.2 9.2L18 2Z" fill={color} />
            <circle cx="5" cy="11" r="1.5" fill={color} fillOpacity="0.6" />
            <circle cx="31" cy="11" r="1.5" fill={color} fillOpacity="0.6" />
          </svg>
          <span className="h-[1px] w-12 opacity-40" style={{ backgroundColor: color }} />
        </div>
      );
    case 'baroque':
      return (
        <div className={`flex items-center justify-center gap-3 my-4 ${className}`}>
          <span className="h-[1px] w-14 opacity-50" style={{ backgroundColor: color }} />
          <svg width="46" height="24" viewBox="0 0 46 24" fill="none">
            <path d="M23 4 C27 10 34 10 42 12 C34 14 27 14 23 20 C19 14 12 14 4 12 C12 10 19 10 23 4 Z" stroke={color} strokeWidth="1.3" fill={color} fillOpacity="0.16" />
            <circle cx="23" cy="12" r="2.2" fill={color} />
          </svg>
          <span className="h-[1px] w-14 opacity-50" style={{ backgroundColor: color }} />
        </div>
      );
    case 'watercolor-floral':
      return (
        <div className={`flex items-center justify-center gap-2 my-4 ${className}`}>
          <svg width="108" height="24" viewBox="0 0 108 24" fill="none">
            <path d="M6 12 H40 M68 12 H102" stroke={color} strokeWidth="1" strokeOpacity="0.55" />
            <ellipse cx="44" cy="10" rx="6" ry="3" transform="rotate(-20 44 10)" fill="#9CB395" fillOpacity="0.65" />
            <ellipse cx="64" cy="10" rx="6" ry="3" transform="rotate(20 64 10)" fill="#9CB395" fillOpacity="0.65" />
            <circle cx="54" cy="12" r="5" fill="#E8AE96" fillOpacity="0.75" />
            <circle cx="54" cy="12" r="2" fill={color} />
          </svg>
        </div>
      );
    case 'arabesque':
    default:
      return (
        <div className={`flex items-center justify-center gap-3 my-4 ${className}`}>
          <span className="h-[1px] w-14 opacity-50" style={{ backgroundColor: color }} />
          <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
            <rect x="9" y="9" width="16" height="16" stroke={color} strokeWidth="1.2" />
            <rect x="9" y="9" width="16" height="16" transform="rotate(45 17 17)" stroke={color} strokeWidth="1.2" />
            <circle cx="17" cy="17" r="2.5" fill={color} />
          </svg>
          <span className="h-[1px] w-14 opacity-50" style={{ backgroundColor: color }} />
        </div>
      );
  }
}

export function ThemeCornerAccent({ color = '#D4AF37', position = 'tl' }) {
  const posMap = {
    tl: 'top-3 left-3',
    tr: 'top-3 right-3 -scale-x-100',
    bl: 'bottom-3 left-3 -scale-y-100',
    br: 'bottom-3 right-3 -scale-x-100 -scale-y-100',
  };
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      className={`pointer-events-none absolute opacity-55 ${posMap[position] || posMap.tl}`}
    >
      <path d="M2 24V2H24" stroke={color} strokeWidth="1.3" />
      <path d="M7 18V7H18" stroke={color} strokeWidth="0.9" strokeOpacity="0.7" />
      <circle cx="7" cy="7" r="1.6" fill={color} />
    </svg>
  );
}

/* Video 1 Signature: Ornate Baroque Gold Oval Medallion Frame */
export function BaroqueOvalMedallion({ topText = 'ALL OUR LOVE', title = 'Mr. & Mrs.', color = '#B89552' }) {
  return (
    <div className="relative mx-auto my-8 flex items-center justify-center w-64 h-80 sm:w-72 sm:h-88">
      <svg viewBox="0 0 260 320" className="absolute inset-0 h-full w-full drop-shadow-md" fill="none">
        <defs>
          <linearGradient id="baroqueGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E6C987" />
            <stop offset="50%" stopColor={color} />
            <stop offset="100%" stopColor="#8E6C32" />
          </linearGradient>
        </defs>
        <ellipse cx="130" cy="160" rx="96" ry="126" stroke="url(#baroqueGold)" strokeWidth="4.5" />
        <ellipse cx="130" cy="160" rx="87" ry="116" stroke="url(#baroqueGold)" strokeWidth="1.4" strokeDasharray="5 3" />
        {/* Top Baroque Crest */}
        <path d="M130 10 C122 24 114 28 102 32 C116 36 124 44 130 50 C136 44 144 36 158 32 C146 28 138 24 130 10 Z" fill="url(#baroqueGold)" />
        {/* Bottom Baroque Crest */}
        <path d="M130 310 C122 296 114 292 102 288 C116 284 124 276 130 270 C136 276 144 284 158 288 C146 292 138 296 130 310 Z" fill="url(#baroqueGold)" />
        {/* Side Scrolls */}
        <path d="M32 132 C16 145 16 175 32 188 M228 132 C244 145 244 175 228 188" stroke="url(#baroqueGold)" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M48 75 C28 84 22 105 35 120 M212 75 C232 84 238 105 225 120" stroke="url(#baroqueGold)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M48 245 C28 236 22 215 35 200 M212 245 C232 236 238 215 225 200" stroke="url(#baroqueGold)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <div className="relative z-10 px-10 text-center">
        <p className="font-cinzel text-[10px] uppercase tracking-[0.28em] text-[#847463] mb-2">
          {topText}
        </p>
        <p className="font-cinzel text-lg sm:text-xl font-semibold tracking-[0.14em] text-[#4A3F35] leading-snug">
          {title}
        </p>
      </div>
    </div>
  );
}

/* Video 2 Signature: Watercolor Peach & Sage Corner Floral Garland */
export function WatercolorFloralCorner({ position = 'tl' }) {
  const posMap = {
    tl: 'top-0 left-0',
    tr: 'top-0 right-0 -scale-x-100',
    bl: 'bottom-0 left-0 -scale-y-100',
    br: 'bottom-0 right-0 -scale-x-100 -scale-y-100',
  };
  return (
    <svg
      viewBox="0 0 180 180"
      className={`pointer-events-none absolute w-28 sm:w-36 opacity-80 ${posMap[position] || posMap.tl}`}
      fill="none"
    >
      <path d="M10 140 C30 85 75 40 145 14" stroke="#8CA684" strokeWidth="1.8" strokeLinecap="round" />
      <ellipse cx="42" cy="88" rx="16" ry="7" transform="rotate(-48 42 88)" fill="#A3B99C" fillOpacity="0.6" />
      <ellipse cx="86" cy="44" rx="16" ry="7" transform="rotate(-18 86 44)" fill="#8CA684" fillOpacity="0.55" />
      <circle cx="44" cy="48" r="20" fill="#F2C8B5" fillOpacity="0.72" />
      <circle cx="44" cy="48" r="11" fill="#E5A48A" fillOpacity="0.65" />
      <circle cx="78" cy="24" r="13" fill="#F7DFC4" fillOpacity="0.82" />
      <circle cx="24" cy="84" r="12" fill="#F5D3C1" fillOpacity="0.78" />
    </svg>
  );
}

/* Video 3 Signature: Wooden Standing Easel with White Roses for Quote (QS. Ar-Rum: 21) */
export function FloralEaselQuoteCard({ quote, source, greeting, openingText }) {
  return (
    <div className="relative mx-auto max-w-md pt-4 pb-10">
      {/* Wooden Easel Legs behind */}
      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-64 h-20 flex justify-between px-6">
        <div className="w-2.5 h-20 bg-gradient-to-b from-[#9E6B3B] to-[#6B4420] rotate-[10deg] rounded-b" />
        <div className="w-2.5 h-16 bg-gradient-to-b from-[#8A5A2E] to-[#5B391B] rounded-b opacity-85" />
        <div className="w-2.5 h-20 bg-gradient-to-b from-[#9E6B3B] to-[#6B4420] -rotate-[10deg] rounded-b" />
      </div>

      {/* White Canvas Board on Wooden Ledge */}
      <div className="relative z-10 rounded-xl border-2 border-[#E7DEC8] bg-[#FFFDF9] px-7 py-9 shadow-[0_18px_40px_rgba(30,50,40,0.16)] text-center">
        {/* Top-left White Rose Garland SVG */}
        <svg viewBox="0 0 150 130" className="pointer-events-none absolute -top-5 -left-5 w-32 drop-shadow-sm" fill="none">
          <ellipse cx="48" cy="76" rx="18" ry="8" transform="rotate(-55 48 76)" fill="#3F6E52" />
          <ellipse cx="86" cy="36" rx="18" ry="8" transform="rotate(-15 86 36)" fill="#4D7E60" />
          <ellipse cx="32" cy="48" rx="16" ry="7" transform="rotate(-70 32 48)" fill="#2F5940" />
          {/* White roses */}
          <circle cx="52" cy="46" r="20" fill="#FFFDF7" stroke="#E5DAC2" strokeWidth="1.5" />
          <circle cx="52" cy="46" r="11" fill="#F6EFE0" />
          <circle cx="84" cy="28" r="14" fill="#FFFDF7" stroke="#E5DAC2" strokeWidth="1.3" />
          <circle cx="34" cy="74" r="13" fill="#FFFDF7" stroke="#E5DAC2" strokeWidth="1.3" />
        </svg>

        <p className="font-script text-3xl text-[#1E5042] mb-2">
          {source || greeting}
        </p>
        <p className="text-xs sm:text-sm text-[#5B564C] leading-relaxed mb-4">
          {openingText}
        </p>
        {quote && (
          <p className="font-cormorant text-lg italic leading-relaxed text-[#23332C]">
            “{quote}”
          </p>
        )}
      </div>
      {/* Wooden Easel Bottom Shelf Bar */}
      <div className="relative z-20 mx-auto -mt-1 h-3 w-[94%] rounded-full bg-gradient-to-r from-[#8C5B2F] via-[#B47E48] to-[#8C5B2F] shadow" />
    </div>
  );
}

