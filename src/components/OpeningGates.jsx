import React, { useState } from 'react';
import { MailOpen, Music, Sparkles } from 'lucide-react';
import { formatIndonesianDate } from '../utils/formatters';
import { ThemeCornerAccent, ThemeDivider } from './ThemeOrnaments';
import AmbientParticles from './AmbientParticles';
import SmartImage from './SmartImage';

/* =========================================================
   1. SIGNATURE GATE: IVORY WAX SEAL EMBOSSED LACE ENVELOPE
   ========================================================= */
function WaxEnvelopeGate({ invitation, guestName, primaryDate, onComplete }) {
  const [opening, setOpening] = useState(false);

  const triggerOpen = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => onComplete(), 1050);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center bg-[#241E17] select-none">
      <div className="relative w-full max-w-[460px] h-full overflow-hidden bg-[#F5EFE4] linen-texture shadow-2xl">
        {/* Underlying soft paper preview visible as flaps part */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#F9F5EE] linen-texture text-center px-6">
          <p className="font-script text-5xl text-[#6E5D4F] mb-2">Thank you</p>
          <p className="font-cinzel text-xs tracking-[0.3em] uppercase text-[#8A7763]">
            For Celebrating With Us
          </p>
        </div>

        {/* Left Scalloped Embossed Lace Flap */}
        <div
          className="absolute inset-y-0 left-0 w-[56%] transition-all duration-1000 ease-in-out shadow-2xl"
          style={{
            transform: opening ? 'translateX(-110%) rotate(-5deg)' : 'translateX(0%)',
            opacity: opening ? 0.3 : 1,
          }}
        >
          <div className="relative h-full w-full bg-gradient-to-br from-[#F7F1E6] via-[#EFE7D8] to-[#E6DCC9] linen-texture overflow-hidden">
            <svg className="absolute inset-0 h-full w-full opacity-35" viewBox="0 0 300 600" preserveAspectRatio="xMidYMid slice" fill="none">
              <g stroke="#C6B69C" strokeWidth="1.2">
                <circle cx="80" cy="140" r="32" />
                <circle cx="80" cy="140" r="10" />
                <circle cx="120" cy="340" r="40" />
                <circle cx="120" cy="340" r="12" />
                <circle cx="68" cy="495" r="28" />
                <path d="M55 240Q110 215 155 250M30 430Q95 415 140 455" strokeDasharray="3 4" />
              </g>
            </svg>
            <svg className="absolute top-0 right-0 h-full w-9 text-[#F7F1E6]" viewBox="0 0 40 600" preserveAspectRatio="none">
              <path
                d="M0,0 L18,0 Q38,25 18,50 Q38,75 18,100 Q38,125 18,150 Q38,175 18,200 Q38,225 18,250 Q38,275 18,300 Q38,325 18,350 Q38,375 18,400 Q38,425 18,450 Q38,475 18,500 Q38,525 18,550 Q38,575 18,600 L0,600 Z"
                fill="currentColor"
                stroke="#D2C3AA"
                strokeWidth="1.2"
              />
            </svg>
          </div>
        </div>

        {/* Right Scalloped Embossed Lace Flap */}
        <div
          className="absolute inset-y-0 right-0 w-[56%] transition-all duration-1000 ease-in-out shadow-2xl"
          style={{
            transform: opening ? 'translateX(110%) rotate(5deg)' : 'translateX(0%)',
            opacity: opening ? 0.3 : 1,
          }}
        >
          <div className="relative h-full w-full bg-gradient-to-bl from-[#F7F1E6] via-[#EFE7D8] to-[#E5DBC8] linen-texture overflow-hidden">
            <svg className="absolute inset-0 h-full w-full opacity-35" viewBox="0 0 300 600" preserveAspectRatio="xMidYMid slice" fill="none">
              <g stroke="#C6B69C" strokeWidth="1.2">
                <circle cx="220" cy="150" r="34" />
                <circle cx="220" cy="150" r="11" />
                <circle cx="180" cy="360" r="42" />
                <circle cx="180" cy="360" r="13" />
                <circle cx="230" cy="510" r="28" />
                <path d="M160 220Q215 195 260 230M150 450Q210 430 270 465" strokeDasharray="3 4" />
              </g>
            </svg>
            <svg className="absolute top-0 left-0 h-full w-9 text-[#F7F1E6]" viewBox="0 0 40 600" preserveAspectRatio="none">
              <path
                d="M40,0 L22,0 Q2,25 22,50 Q2,75 22,100 Q2,125 22,150 Q2,175 22,200 Q2,225 22,250 Q2,275 22,300 Q2,325 22,350 Q2,375 22,400 Q2,425 22,450 Q2,475 22,500 Q2,525 22,550 Q2,575 22,600 L40,600 Z"
                fill="currentColor"
                stroke="#D2C3AA"
                strokeWidth="1.2"
              />
            </svg>
          </div>
        </div>

        {/* Center Content & 3D Gold Wax Seal Button */}
        <div
          className="relative z-20 h-full flex flex-col items-center justify-between py-12 px-6 text-center transition-opacity duration-500"
          style={{ opacity: opening ? 0 : 1 }}
        >
          <div className="bg-[#FAF6EE]/85 backdrop-blur-sm border border-[#D4C3A3] rounded-full px-6 py-2 shadow-xs">
            <p className="font-cinzel text-[11px] uppercase tracking-[0.28em] text-[#7A6855]">
              The Wedding Invitation
            </p>
          </div>

          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={triggerOpen}
              className="group relative flex h-32 w-32 sm:h-36 sm:w-36 items-center justify-center rounded-full transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              aria-label="Buka Segel Undangan"
            >
              <span className="absolute -inset-3 rounded-full bg-[#C9A45C]/30 animate-pulse-halo" />
              <svg viewBox="0 0 140 140" className="w-full h-full drop-shadow-[0_14px_24px_rgba(92,68,30,0.42)]">
                <defs>
                  <radialGradient id="waxGold" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#F5E2B3" />
                    <stop offset="45%" stopColor="#D3AD63" />
                    <stop offset="85%" stopColor="#A67E38" />
                    <stop offset="100%" stopColor="#7C5B23" />
                  </radialGradient>
                  <radialGradient id="waxInner" cx="65%" cy="70%" r="65%">
                    <stop offset="0%" stopColor="#ECD08F" />
                    <stop offset="65%" stopColor="#BC9348" />
                    <stop offset="100%" stopColor="#8F6B2D" />
                  </radialGradient>
                </defs>
                <path
                  d="M70,8 C94,6 116,17 125,36 C135,56 135,84 123,103 C112,122 89,134 67,132 C43,130 21,119 12,99 C4,80 6,52 17,34 C29,16 49,9 70,8 Z"
                  fill="url(#waxGold)"
                />
                <circle cx="70" cy="70" r="44" fill="url(#waxInner)" stroke="#F6E5BD" strokeWidth="2.2" strokeOpacity="0.65" />
                <circle cx="70" cy="70" r="39" fill="none" stroke="#7A5A22" strokeWidth="1.2" strokeOpacity="0.55" />
                <g stroke="#FFF3D2" strokeWidth="1.6" fill="#F2D79A" fillOpacity="0.35">
                  <circle cx="64" cy="67" r="6" />
                  <ellipse cx="64" cy="54" rx="5.5" ry="9" />
                  <ellipse cx="64" cy="80" rx="5.5" ry="9" />
                  <ellipse cx="51" cy="67" rx="9" ry="5.5" />
                  <ellipse cx="77" cy="67" rx="9" ry="5.5" />
                  <path d="M72 74 C80 82 86 88 92 92" fill="none" strokeLinecap="round" />
                  <path d="M78 58 C86 52 92 49 95 45" fill="none" strokeLinecap="round" />
                </g>
              </svg>
            </button>

            <button
              type="button"
              onClick={triggerOpen}
              className="shimmer-card mt-5 rounded-full bg-[#B89552] px-6 py-2.5 text-xs font-cinzel font-semibold uppercase tracking-[0.22em] text-white shadow-lg transition hover:bg-[#a38141] cursor-pointer"
            >
              Tap Segel · Buka Undangan
            </button>
          </div>

          <div className="bg-[#FAF6EE]/90 backdrop-blur-md border border-[#D4C3A3] rounded-2xl px-6 py-4 shadow-md w-full">
            <p className="font-cinzel text-lg font-semibold tracking-[0.18em] uppercase text-[#4A3F35]">
              {invitation.bride?.nickname} &amp; {invitation.groom?.nickname}
            </p>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8A7763] mt-0.5 mb-2">
              {formatIndonesianDate(primaryDate)}
            </p>
            <div className="border-t border-[#E2D5BE] pt-2">
              <p className="text-[10px] uppercase tracking-widest text-[#8A7763]">Kepada Yth.</p>
              <p className="font-cormorant text-xl font-bold text-[#4A3F35]">
                {guestName || 'Tamu Undangan'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   2. SIGNATURE GATE: RIBBON FLORAL WATERCOLOR DOUBLE DOORS
   ========================================================= */
function RibbonFloralGate({ invitation, guestName, primaryDate, onComplete }) {
  const [opening, setOpening] = useState(false);

  const triggerOpen = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => onComplete(), 1050);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center bg-[#2C231B] select-none">
      <div className="relative w-full max-w-[460px] h-full overflow-hidden bg-[#FAF6EE] shadow-2xl">
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#FFFDF9] via-[#FAF5EA] to-[#F3E9D8] text-center px-6">
          <p className="font-cormorant text-4xl text-[#5A4A3A] mb-1">{invitation.bride?.nickname}</p>
          <p className="font-playfair italic text-2xl text-[#C49A6C]">&amp;</p>
          <p className="font-cormorant text-4xl text-[#5A4A3A] mt-1">{invitation.groom?.nickname}</p>
        </div>

        {/* Left Scalloped Floral Arch Door */}
        <div
          className="absolute inset-y-0 left-0 w-1/2 bg-[#FAF6EE] border-r border-[#E6D8C3] shadow-2xl transition-all duration-1000 ease-in-out overflow-hidden"
          style={{ transform: opening ? 'translateX(-105%)' : 'translateX(0%)' }}
        >
          <div className="h-full w-full relative rounded-tr-[72px] border-t-2 border-r-2 border-[#E7D8C0] bg-gradient-to-b from-[#FCF9F3] to-[#F5EDE0]">
            <svg viewBox="0 0 220 260" className="absolute bottom-0 left-0 w-52 opacity-90 animate-sway" fill="none">
              <g opacity="0.85">
                <path d="M20 250 C45 190 95 160 140 120" stroke="#7E9778" strokeWidth="2.2" strokeLinecap="round" />
                <ellipse cx="62" cy="192" rx="22" ry="10" transform="rotate(-35 62 192)" fill="#9CB395" fillOpacity="0.65" />
                <ellipse cx="105" cy="160" rx="20" ry="9" transform="rotate(-20 105 160)" fill="#8CA684" fillOpacity="0.6" />
                <circle cx="88" cy="205" r="28" fill="#F2C8B5" fillOpacity="0.72" />
                <circle cx="88" cy="205" r="18" fill="#E8AE96" fillOpacity="0.65" />
                <circle cx="140" cy="222" r="20" fill="#F7DFC4" fillOpacity="0.85" />
                <circle cx="42" cy="225" r="18" fill="#F6D5C4" fillOpacity="0.8" />
              </g>
            </svg>
          </div>
        </div>

        {/* Right Scalloped Floral Arch Door */}
        <div
          className="absolute inset-y-0 right-0 w-1/2 bg-[#FAF6EE] border-l border-[#E6D8C3] shadow-2xl transition-all duration-1000 ease-in-out overflow-hidden"
          style={{ transform: opening ? 'translateX(105%)' : 'translateX(0%)' }}
        >
          <div className="h-full w-full relative rounded-tl-[72px] border-t-2 border-l-2 border-[#E7D8C0] bg-gradient-to-b from-[#FCF9F3] to-[#F5EDE0]">
            <svg viewBox="0 0 220 260" className="absolute bottom-0 right-0 w-52 opacity-90 -scale-x-100 animate-sway" fill="none">
              <g opacity="0.85">
                <path d="M20 250 C45 190 95 160 140 120" stroke="#7E9778" strokeWidth="2.2" strokeLinecap="round" />
                <ellipse cx="62" cy="192" rx="22" ry="10" transform="rotate(-35 62 192)" fill="#9CB395" fillOpacity="0.65" />
                <ellipse cx="105" cy="160" rx="20" ry="9" transform="rotate(-20 105 160)" fill="#8CA684" fillOpacity="0.6" />
                <circle cx="88" cy="205" r="28" fill="#F2C8B5" fillOpacity="0.72" />
                <circle cx="88" cy="205" r="18" fill="#E8AE96" fillOpacity="0.65" />
                <circle cx="140" cy="222" r="20" fill="#F7DFC4" fillOpacity="0.85" />
                <circle cx="42" cy="225" r="18" fill="#F6D5C4" fillOpacity="0.8" />
              </g>
            </svg>
          </div>
        </div>

        {/* Horizontal Blush Peach Silk Satin Ribbon */}
        <div
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-22 z-10 transition-all duration-700 ease-out"
          style={{
            opacity: opening ? 0 : 1,
            transform: opening ? 'translateY(-50%) scaleY(0.15)' : 'translateY(-50%) scaleY(1)',
            background:
              'linear-gradient(180deg, rgba(242,212,198,0.45) 0%, rgba(245,222,210,0.92) 32%, rgba(235,198,178,0.96) 55%, rgba(248,228,218,0.88) 80%, rgba(242,212,198,0.4) 100%)',
            boxShadow: '0 8px 25px rgba(154, 114, 92, 0.18)',
          }}
        />

        {/* Center Seal & Guest Card */}
        <div
          className="relative z-20 h-full flex flex-col items-center justify-between py-12 px-5 text-center transition-opacity duration-500"
          style={{ opacity: opening ? 0 : 1 }}
        >
          <div className="bg-white/85 backdrop-blur-sm border border-[#E5D5BE] rounded-full px-6 py-2 shadow-xs">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#8B7966]">Undangan Pernikahan</p>
          </div>

          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={triggerOpen}
              className="group relative flex h-32 w-24 sm:h-36 sm:w-28 items-center justify-center transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              aria-label="Buka Pita Undangan"
            >
              <span className="absolute -inset-3 rounded-full bg-[#C49A6C]/30 animate-pulse-halo" />
              <svg viewBox="0 0 110 140" className="w-full h-full drop-shadow-[0_12px_20px_rgba(107,82,42,0.38)]">
                <defs>
                  <radialGradient id="ovalBrass" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#F5E5B8" />
                    <stop offset="50%" stopColor="#C8AA6A" />
                    <stop offset="100%" stopColor="#8A713C" />
                  </radialGradient>
                </defs>
                <ellipse cx="55" cy="70" rx="46" ry="62" fill="url(#ovalBrass)" stroke="#F8EBC7" strokeWidth="2" />
                <ellipse cx="55" cy="70" rx="36" ry="51" fill="none" stroke="#6E572A" strokeWidth="1.3" strokeOpacity="0.6" />
                <g stroke="#FFF5D6" strokeWidth="1.7" fill="#FFF2CE" fillOpacity="0.35">
                  <path d="M55 98 L55 38" fill="none" strokeLinecap="round" />
                  <ellipse cx="45" cy="55" rx="7" ry="3.5" transform="rotate(-35 45 55)" />
                  <ellipse cx="65" cy="55" rx="7" ry="3.5" transform="rotate(35 65 55)" />
                  <ellipse cx="43" cy="70" rx="8" ry="3.8" transform="rotate(-30 43 70)" />
                  <ellipse cx="67" cy="70" rx="8" ry="3.8" transform="rotate(30 67 70)" />
                  <ellipse cx="46" cy="84" rx="7" ry="3.4" transform="rotate(-25 46 84)" />
                  <ellipse cx="64" cy="84" rx="7" ry="3.4" transform="rotate(25 64 84)" />
                  <ellipse cx="55" cy="39" rx="4" ry="6.5" />
                </g>
              </svg>
            </button>

            <button
              type="button"
              onClick={triggerOpen}
              className="shimmer-card mt-5 rounded-full bg-[#C49A6C] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-lg hover:bg-[#b08659] transition cursor-pointer"
            >
              Buka Pita Undangan
            </button>
          </div>

          <div className="bg-white/90 backdrop-blur-md border border-[#E5D5BE] rounded-2xl px-6 py-4 shadow-md w-full">
            <p className="font-cormorant text-2xl font-bold text-[#5A4A3A]">
              {invitation.bride?.nickname} &amp; {invitation.groom?.nickname}
            </p>
            <p className="text-[11px] uppercase tracking-widest text-[#8B7966] mb-2">
              {formatIndonesianDate(primaryDate)}
            </p>
            <div className="border-t border-[#EFE5D5] pt-2">
              <p className="text-[10px] uppercase tracking-widest text-[#8B7966]">Kepada Yth.</p>
              <p className="font-semibold text-base text-[#5A4A3A]">
                {guestName || 'Tamu Undangan'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   3. EDITORIAL MAGAZINE SLIDE-UP GATE (Minimalist Editorial)
   ========================================================= */
function EditorialRiseGate({ theme, invitation, guestName, primaryDate, onComplete }) {
  const [opening, setOpening] = useState(false);
  const { palette, fonts } = theme;
  const bInit = (invitation.bride?.nickname || 'W').charAt(0).toUpperCase();
  const gInit = (invitation.groom?.nickname || 'P').charAt(0).toUpperCase();

  const triggerOpen = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => onComplete(), 1050);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center bg-[#18181B] select-none">
      <div
        className="relative w-full max-w-[460px] h-full overflow-hidden shadow-2xl transition-all duration-1000 ease-[cubic-bezier(0.77,0,0.175,1)]"
        style={{
          backgroundColor: palette.pageBg,
          color: palette.text,
          transform: opening ? 'translateY(-105%)' : 'translateY(0%)',
          opacity: opening ? 0.2 : 1,
        }}
      >
        <div className="h-full flex flex-col justify-between p-7">
          {/* Magazine Masthead */}
          <div className="flex items-center justify-between border-b pb-3 text-[10px] uppercase tracking-[0.3em]" style={{ borderColor: palette.border, color: palette.textMuted }}>
            <span>VOL. 01 · EDITION</span>
            <span>THE WEDDING ISSUE</span>
          </div>

          {/* Editorial Photo + Giant Typography */}
          <div className="my-auto py-4 text-center">
            <div className="relative mx-auto w-56 h-72 overflow-hidden border mb-6 shadow-xl" style={{ borderColor: palette.border }}>
              <SmartImage
                src={invitation.coverImage}
                alt={invitation.title}
                fallbackText={`${bInit} & ${gInit}`}
                accentColor={palette.accent}
                bgColor={palette.surfaceAlt}
                className="h-full w-full object-cover grayscale-[20%] animate-ken-burns"
              />
            </div>

            <p className="text-[10px] uppercase tracking-[0.35em] mb-2" style={{ color: palette.textMuted }}>
              {formatIndonesianDate(primaryDate)}
            </p>
            <h1 className={`text-4xl sm:text-5xl tracking-tight leading-none ${fonts.display}`}>
              {invitation.bride?.nickname} <span className="italic font-normal">&amp;</span>{' '}
              {invitation.groom?.nickname}
            </h1>
          </div>

          {/* Guest + Slide Up Button */}
          <div className="border-t pt-5 text-center" style={{ borderColor: palette.border }}>
            <p className="text-[10px] uppercase tracking-[0.26em] mb-1" style={{ color: palette.textMuted }}>
              Exclusively Invited
            </p>
            <p className={`text-xl font-semibold mb-4 ${fonts.display}`}>
              {guestName || 'Tamu Undangan'}
            </p>
            <button
              type="button"
              onClick={triggerOpen}
              className="shimmer-card w-full py-3.5 text-xs uppercase tracking-[0.28em] font-semibold transition hover:opacity-90 cursor-pointer"
              style={{ backgroundColor: palette.buttonBg, color: palette.buttonText }}
            >
              Open Invitation ↑
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   4. UNIVERSAL COUTURE SPLIT-CURTAIN GATE (All 9 Classic Themes)
   Each theme gets its own twin sliding ornamental doors,
   floating particles, monogram halo crest & smooth parting!
   ========================================================= */
function CoutureCurtainGate({ theme, invitation, guestName, primaryDate, onComplete }) {
  const [opening, setOpening] = useState(false);
  const { palette, fonts } = theme;
  const bInit = (invitation.bride?.nickname || 'W').charAt(0).toUpperCase();
  const gInit = (invitation.groom?.nickname || 'P').charAt(0).toUpperCase();

  const triggerOpen = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => onComplete(), 1150);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-center select-none"
      style={{ backgroundColor: theme.outerBg || '#111111' }}
    >
      <div
        className="relative w-full max-w-[460px] h-full overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.75)]"
        style={{ backgroundColor: palette.pageBg, color: palette.text }}
      >
        {/* Background cover photo revealed softly behind the parting curtains */}
        <div className="absolute inset-0">
          <SmartImage
            src={invitation.coverImage}
            alt={invitation.title}
            fallbackText={`${bInit} & ${gInit}`}
            accentColor={palette.accent}
            bgColor={palette.pageBg}
            className="h-full w-full object-cover animate-ken-burns"
          />
          <div className="absolute inset-0" style={{ background: palette.heroOverlay }} />
        </div>

        {/* Left Ornamental Curtain Door */}
        <div
          className="absolute inset-y-0 left-0 w-1/2 z-10 border-r shadow-2xl"
          style={{
            background: palette.gateLeft || palette.surface,
            borderColor: palette.border,
            transition: 'transform 1.25s cubic-bezier(0.77, 0, 0.175, 1)',
            transform: opening ? 'translateX(-104%)' : 'translateX(0%)',
          }}
        >
          <div
            className="absolute inset-3 border pointer-events-none rounded-sm opacity-45"
            style={{ borderColor: palette.accent }}
          />
          <ThemeCornerAccent color={palette.accent} position="tl" />
          <ThemeCornerAccent color={palette.accent} position="bl" />
        </div>

        {/* Right Ornamental Curtain Door */}
        <div
          className="absolute inset-y-0 right-0 w-1/2 z-10 border-l shadow-2xl"
          style={{
            background: palette.gateRight || palette.surface,
            borderColor: palette.border,
            transition: 'transform 1.25s cubic-bezier(0.77, 0, 0.175, 1)',
            transform: opening ? 'translateX(104%)' : 'translateX(0%)',
          }}
        >
          <div
            className="absolute inset-3 border pointer-events-none rounded-sm opacity-45"
            style={{ borderColor: palette.accent }}
          />
          <ThemeCornerAccent color={palette.accent} position="tr" />
          <ThemeCornerAccent color={palette.accent} position="br" />
        </div>

        {/* Floating ambient particles on cover */}
        <AmbientParticles type={theme.particles} color={palette.accent} />

        {/* Center Monogram Crest & Guest Card */}
        <div
          className="relative z-20 h-full flex flex-col items-center justify-center px-6 text-center transition-all duration-600"
          style={{
            opacity: opening ? 0 : 1,
            transform: opening ? 'scale(0.94)' : 'scale(1)',
          }}
        >
          <div
            className="w-full max-w-[355px] rounded-3xl border px-6 py-8 shadow-2xl backdrop-blur-md relative overflow-hidden"
            style={{
              backgroundColor: theme.isDark
                ? 'rgba(12, 14, 20, 0.74)'
                : 'rgba(255, 255, 255, 0.86)',
              borderColor: palette.border,
            }}
          >
            <ThemeCornerAccent color={palette.accent} position="tl" />
            <ThemeCornerAccent color={palette.accent} position="tr" />
            <ThemeCornerAccent color={palette.accent} position="bl" />
            <ThemeCornerAccent color={palette.accent} position="br" />

            {theme.id === 'emerald-velvet' && (
              <p className="font-amiri text-xl mb-1" style={{ color: palette.accent }}>
                بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
              </p>
            )}

            {/* Glowing Monogram Ring */}
            <div className="relative mx-auto mb-4 flex h-20 w-20 items-center justify-center">
              <span
                className="absolute inset-0 rounded-full animate-pulse-halo"
                style={{ border: `2px solid ${palette.accent}` }}
              />
              <div
                className="flex h-16 w-16 items-center justify-center rounded-full border-2 shadow-inner"
                style={{
                  borderColor: palette.accent,
                  backgroundColor: palette.accentSoft,
                  color: palette.accent,
                }}
              >
                <span className={`text-xl font-bold tracking-wider ${fonts.display}`}>
                  {bInit}&amp;{gInit}
                </span>
              </div>
            </div>

            <p
              className="text-[10px] uppercase tracking-[0.32em] mb-1.5"
              style={{ color: palette.accent }}
            >
              The Wedding Of
            </p>

            <h1 className={`text-4xl sm:text-5xl leading-tight ${fonts.script}`} style={{ color: palette.text }}>
              {invitation.bride?.nickname} &amp; {invitation.groom?.nickname}
            </h1>

            <ThemeDivider ornament={theme.ornament} color={palette.accent} className="my-2.5" />

            <p className="text-xs uppercase tracking-[0.22em] mb-5" style={{ color: palette.textMuted }}>
              {formatIndonesianDate(primaryDate)}
            </p>

            {/* Personal Guest Name Plate */}
            <div
              className="rounded-2xl border px-4 py-3.5 mb-6"
              style={{
                backgroundColor: palette.accentSoft,
                borderColor: palette.border,
              }}
            >
              <p className="text-[10px] uppercase tracking-[0.22em] mb-0.5" style={{ color: palette.textMuted }}>
                Kepada Yth. Bapak/Ibu/Saudara/i
              </p>
              <p className={`text-lg font-semibold ${fonts.display}`} style={{ color: palette.text }}>
                {guestName || 'Tamu Undangan'}
              </p>
            </div>

            <button
              type="button"
              onClick={triggerOpen}
              className="shimmer-card w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-6 text-xs sm:text-sm font-semibold tracking-wide shadow-xl transition-transform hover:scale-[1.03] active:scale-95 cursor-pointer"
              style={{
                backgroundColor: palette.buttonBg,
                color: palette.buttonText,
              }}
            >
              <MailOpen className="w-4 h-4" />
              Buka Undangan
              <Sparkles className="w-3.5 h-3.5" />
            </button>

            {invitation.music?.enabled && (
              <p className="mt-3.5 text-[11px] flex items-center justify-center gap-1.5 opacity-75">
                <Music className="w-3.5 h-3.5" />
                {invitation.music.title || 'Romantic Melody'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SignatureOpeningGate({
  theme,
  gateType,
  invitation,
  guestName,
  primaryDate,
  onComplete,
}) {
  if (gateType === 'wax-envelope') {
    return (
      <WaxEnvelopeGate
        invitation={invitation}
        guestName={guestName}
        primaryDate={primaryDate}
        onComplete={onComplete}
      />
    );
  }
  if (gateType === 'ribbon-doors') {
    return (
      <RibbonFloralGate
        invitation={invitation}
        guestName={guestName}
        primaryDate={primaryDate}
        onComplete={onComplete}
      />
    );
  }
  if (gateType === 'editorial-rise') {
    return (
      <EditorialRiseGate
        theme={theme}
        invitation={invitation}
        guestName={guestName}
        primaryDate={primaryDate}
        onComplete={onComplete}
      />
    );
  }
  return (
    <CoutureCurtainGate
      theme={theme}
      invitation={invitation}
      guestName={guestName}
      primaryDate={primaryDate}
      onComplete={onComplete}
    />
  );
}
