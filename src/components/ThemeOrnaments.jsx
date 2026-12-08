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
