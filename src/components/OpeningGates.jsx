import React, { useState } from 'react';
import { Music, Sparkles } from 'lucide-react';
import { formatIndonesianDate } from '../utils/formatters';

/* =========================================================
   1. VIDEO 1: IVORY WAX SEAL EMBOSSED LACE ENVELOPE GATE
   ========================================================= */
function WaxEnvelopeGate({ invitation, guestName, primaryDate, onComplete }) {
  const [opening, setOpening] = useState(false);

  const triggerOpen = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => {
      onComplete();
    }, 1050);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#F5EFE4] linen-texture select-none">
      {/* Underlying soft paper preview visible as flaps part */}
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#F9F5EE] linen-texture text-center px-6">
        <p className="font-script text-4xl sm:text-5xl text-[#6E5D4F] mb-2">Thank you</p>
        <p className="font-cinzel text-xs sm:text-sm tracking-[0.3em] uppercase text-[#8A7763]">
          For Celebrating With Us
        </p>
      </div>

      {/* Left Scalloped Embossed Lace Flap */}
      <div
        className="absolute inset-y-0 left-0 w-[56%] transition-all duration-1000 ease-in-out shadow-2xl"
        style={{
          transform: opening ? 'translateX(-110%) rotate(-5deg)' : 'translateX(0%)',
          opacity: opening ? 0.35 : 1,
        }}
      >
        <div className="relative h-full w-full bg-gradient-to-br from-[#F7F1E6] via-[#EFE7D8] to-[#E6DCC9] linen-texture overflow-hidden">
          {/* Subtle embossed floral pattern SVG */}
          <svg className="absolute inset-0 h-full w-full opacity-35" viewBox="0 0 300 600" preserveAspectRatio="xMidYMid slice" fill="none">
            <g stroke="#C6B69C" strokeWidth="1.2">
              <circle cx="80" cy="140" r="32" />
              <circle cx="80" cy="140" r="10" />
              <path d="M80 108C92 85 118 85 120 112M80 172C68 195 42 195 40 168M48 140C25 128 25 102 52 100M112 140C135 152 135 178 108 180" />
              <circle cx="120" cy="340" r="40" />
              <circle cx="120" cy="340" r="12" />
              <path d="M120 300C135 270 165 275 162 308M120 380C105 410 75 405 78 372" />
              <circle cx="68" cy="495" r="28" />
              <path d="M55 240Q110 215 155 250M30 430Q95 415 140 455" strokeDasharray="3 4" />
            </g>
          </svg>
          {/* Scalloped inner edge */}
          <svg className="absolute top-0 right-0 h-full w-10 text-[#F7F1E6]" viewBox="0 0 40 600" preserveAspectRatio="none">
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
          opacity: opening ? 0.35 : 1,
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
          <svg className="absolute top-0 left-0 h-full w-10 text-[#F7F1E6]" viewBox="0 0 40 600" preserveAspectRatio="none">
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
        <div className="bg-[#FAF6EE]/80 backdrop-blur-sm border border-[#D4C3A3] rounded-full px-6 py-2 shadow-sm">
          <p className="font-cinzel text-[11px] uppercase tracking-[0.28em] text-[#7A6855]">
            The Wedding Invitation
          </p>
        </div>

        {/* Interactive Gold Floral Wax Seal */}
        <div className="flex flex-col items-center">
          <button
            type="button"
            onClick={triggerOpen}
            className="group relative flex h-32 w-32 sm:h-36 sm:w-36 items-center justify-center rounded-full transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer focus:outline-none"
            aria-label="Buka Segel Undangan"
          >
            {/* Outer soft halo */}
            <span className="absolute -inset-3 rounded-full bg-[#C9A45C]/25 animate-pulse" />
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
              {/* Organic melted wax edge */}
              <path
                d="M70,8 C94,6 116,17 125,36 C135,56 135,84 123,103 C112,122 89,134 67,132 C43,130 21,119 12,99 C4,80 6,52 17,34 C29,16 49,9 70,8 Z"
                fill="url(#waxGold)"
              />
              {/* Inner recessed stamp rim */}
              <circle cx="70" cy="70" r="44" fill="url(#waxInner)" stroke="#F6E5BD" strokeWidth="2.2" strokeOpacity="0.65" />
              <circle cx="70" cy="70" r="39" fill="none" stroke="#7A5A22" strokeWidth="1.2" strokeOpacity="0.55" />
              {/* Embossed botanical blossom inside seal */}
              <g stroke="#FFF3D2" strokeWidth="1.6" fill="#F2D79A" fillOpacity="0.35">
                <circle cx="64" cy="67" r="6" />
                <ellipse cx="64" cy="54" rx="5.5" ry="9" />
                <ellipse cx="64" cy="80" rx="5.5" ry="9" />
                <ellipse cx="51" cy="67" rx="9" ry="5.5" />
                <ellipse cx="77" cy="67" rx="9" ry="5.5" />
                <path d="M72 74 C80 82 86 88 92 92" fill="none" strokeLinecap="round" />
                <path d="M78 58 C86 52 92 49 95 45" fill="none" strokeLinecap="round" />
                <ellipse cx="87" cy="56" rx="5" ry="2.6" transform="rotate(-35 87 56)" />
                <ellipse cx="82" cy="83" rx="5" ry="2.6" transform="rotate(28 82 83)" />
              </g>
            </svg>
          </button>

          <button
            type="button"
            onClick={triggerOpen}
            className="mt-5 rounded-full bg-[#B89552] px-6 py-2.5 text-xs font-cinzel font-semibold uppercase tracking-[0.22em] text-white shadow-lg transition hover:bg-[#a38141] cursor-pointer"
          >
            Tap Segel · Buka Undangan
          </button>
        </div>

        {/* Bottom Guest & Couple Name Plate */}
        <div className="bg-[#FAF6EE]/88 backdrop-blur-md border border-[#D4C3A3] rounded-2xl px-7 py-4 shadow-md max-w-sm w-full">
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
  );
}

/* =========================================================
   2. VIDEO 2: RIBBON FLORAL WATERCOLOR DOUBLE DOOR GATE
   ========================================================= */
function RibbonFloralGate({ invitation, guestName, primaryDate, onComplete }) {
  const [opening, setOpening] = useState(false);

  const triggerOpen = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => {
      onComplete();
    }, 1050);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#FAF6EE] select-none">
      {/* Sunlit floral reveal backdrop */}
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#FFFDF9] via-[#FAF5EA] to-[#F3E9D8] text-center px-6">
        <p className="font-cormorant text-4xl text-[#5A4A3A] mb-1">
          {invitation.bride?.nickname}
        </p>
        <p className="font-playfair italic text-2xl text-[#C49A6C]">&amp;</p>
        <p className="font-cormorant text-4xl text-[#5A4A3A] mt-1">
          {invitation.groom?.nickname}
        </p>
      </div>

      {/* Left Scalloped Floral Arch Door */}
      <div
        className="absolute inset-y-0 left-0 w-1/2 bg-[#FAF6EE] border-r border-[#E6D8C3] shadow-2xl transition-all duration-1000 ease-in-out overflow-hidden"
        style={{
          transform: opening ? 'translateX(-105%)' : 'translateX(0%)',
        }}
      >
        <div className="h-full w-full relative rounded-tr-[80px] border-t-2 border-r-2 border-[#E7D8C0] bg-gradient-to-b from-[#FCF9F3] to-[#F5EDE0]">
          {/* Watercolor peach roses & sage leaves (bottom-left) */}
          <svg viewBox="0 0 220 260" className="absolute bottom-0 left-0 w-52 sm:w-64 opacity-90" fill="none">
            <g opacity="0.85">
              <path d="M20 250 C45 190 95 160 140 120" stroke="#7E9778" strokeWidth="2.2" strokeLinecap="round" />
              <ellipse cx="62" cy="192" rx="22" ry="10" transform="rotate(-35 62 192)" fill="#9CB395" fillOpacity="0.65" />
              <ellipse cx="105" cy="160" rx="20" ry="9" transform="rotate(-20 105 160)" fill="#8CA684" fillOpacity="0.6" />
              <ellipse cx="38" cy="155" rx="18" ry="8" transform="rotate(-65 38 155)" fill="#A8BEA1" fillOpacity="0.65" />
              {/* Soft peach rose */}
              <circle cx="88" cy="205" r="28" fill="#F2C8B5" fillOpacity="0.72" />
              <circle cx="88" cy="205" r="18" fill="#E8AE96" fillOpacity="0.65" />
              <circle cx="88" cy="205" r="8" fill="#D48B70" fillOpacity="0.7" />
              {/* Cream blossom */}
              <circle cx="140" cy="222" r="20" fill="#F7DFC4" fillOpacity="0.85" />
              <circle cx="140" cy="222" r="9" fill="#E5B98E" fillOpacity="0.7" />
              <circle cx="42" cy="225" r="18" fill="#F6D5C4" fillOpacity="0.8" />
            </g>
          </svg>
        </div>
      </div>

      {/* Right Scalloped Floral Arch Door */}
      <div
        className="absolute inset-y-0 right-0 w-1/2 bg-[#FAF6EE] border-l border-[#E6D8C3] shadow-2xl transition-all duration-1000 ease-in-out overflow-hidden"
        style={{
          transform: opening ? 'translateX(105%)' : 'translateX(0%)',
        }}
      >
        <div className="h-full w-full relative rounded-tl-[80px] border-t-2 border-l-2 border-[#E7D8C0] bg-gradient-to-b from-[#FCF9F3] to-[#F5EDE0]">
          {/* Mirrored watercolor peach roses & sage leaves (bottom-right) */}
          <svg viewBox="0 0 220 260" className="absolute bottom-0 right-0 w-52 sm:w-64 opacity-90 -scale-x-100" fill="none">
            <g opacity="0.85">
              <path d="M20 250 C45 190 95 160 140 120" stroke="#7E9778" strokeWidth="2.2" strokeLinecap="round" />
              <ellipse cx="62" cy="192" rx="22" ry="10" transform="rotate(-35 62 192)" fill="#9CB395" fillOpacity="0.65" />
              <ellipse cx="105" cy="160" rx="20" ry="9" transform="rotate(-20 105 160)" fill="#8CA684" fillOpacity="0.6" />
              <ellipse cx="38" cy="155" rx="18" ry="8" transform="rotate(-65 38 155)" fill="#A8BEA1" fillOpacity="0.65" />
              <circle cx="88" cy="205" r="28" fill="#F2C8B5" fillOpacity="0.72" />
              <circle cx="88" cy="205" r="18" fill="#E8AE96" fillOpacity="0.65" />
              <circle cx="88" cy="205" r="8" fill="#D48B70" fillOpacity="0.7" />
              <circle cx="140" cy="222" r="20" fill="#F7DFC4" fillOpacity="0.85" />
              <circle cx="140" cy="222" r="9" fill="#E5B98E" fillOpacity="0.7" />
              <circle cx="42" cy="225" r="18" fill="#F6D5C4" fillOpacity="0.8" />
            </g>
          </svg>
        </div>
      </div>

      {/* Horizontal Blush Peach Silk Satin Ribbon across center */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-20 sm:h-24 z-10 transition-all duration-700 ease-out"
        style={{
          opacity: opening ? 0 : 1,
          transform: opening ? 'translateY(-50%) scaleY(0.2)' : 'translateY(-50%) scaleY(1)',
          background:
            'linear-gradient(180deg, rgba(242,212,198,0.45) 0%, rgba(245,222,210,0.92) 32%, rgba(235,198,178,0.96) 55%, rgba(248,228,218,0.88) 80%, rgba(242,212,198,0.4) 100%)',
          boxShadow: '0 8px 25px rgba(154, 114, 92, 0.18)',
        }}
      />

      {/* Interactive Center Oval Gold Botanical Seal + Guest Card */}
      <div
        className="relative z-20 h-full flex flex-col items-center justify-between py-12 px-5 text-center transition-opacity duration-500"
        style={{ opacity: opening ? 0 : 1 }}
      >
        <div className="bg-white/80 backdrop-blur-sm border border-[#E5D5BE] rounded-full px-6 py-2 shadow-xs">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#8B7966]">
            Undangan Pernikahan
          </p>
        </div>

        <div className="flex flex-col items-center">
          <button
            type="button"
            onClick={triggerOpen}
            className="group relative flex h-32 w-24 sm:h-36 sm:w-28 items-center justify-center transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            aria-label="Buka Pita Undangan"
          >
            <span className="absolute -inset-3 rounded-full bg-[#C49A6C]/25 animate-pulse" />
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
              {/* Botanical sprig embossed */}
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
            className="mt-5 rounded-full bg-[#C49A6C] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-lg hover:bg-[#b08659] transition cursor-pointer"
          >
            Buka Pita Undangan
          </button>
        </div>

        <div className="bg-white/88 backdrop-blur-md border border-[#E5D5BE] rounded-2xl px-6 py-4 shadow-md max-w-sm w-full">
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
  );
}

/* =========================================================
   3. VIDEO 3: JOGLO HERITAGE 3D EMERALD DOOR GATE
   ========================================================= */
function JogloDoorGate({ invitation, guestName, primaryDate, onComplete }) {
  const [opening, setOpening] = useState(false);

  const triggerOpen = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => {
      onComplete();
    }, 1250);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#163930] flex items-center justify-center p-4 select-none">
      {/* Subtle heritage wall background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#13332B] via-[#1B463B] to-[#0E2620]" />

      {/* Ornate Stone & Gold Javanese Archway Container */}
      <div className="relative z-10 w-full max-w-md flex flex-col items-center">
        {/* Top Arch Header & Guest Tag */}
        <div
          className="mb-4 text-center transition-opacity duration-500"
          style={{ opacity: opening ? 0 : 1 }}
        >
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#E6C56B] mb-1">
            Pawiwahan · The Wedding Of
          </p>
          <h1 className="font-script text-4xl sm:text-5xl text-[#FBF5E6] drop-shadow">
            {invitation.bride?.nickname} &amp; {invitation.groom?.nickname}
          </h1>
        </div>

        {/* Carved Archway & 3D Swinging Emerald Door */}
        <div className="relative w-72 sm:w-80 h-[420px] sm:h-[460px] perspective-door">
          {/* Outer Stone Arch Frame */}
          <div className="absolute -inset-3 rounded-t-[175px] rounded-b-xl border-[6px] border-[#5D6A62] bg-[#2D403A] shadow-[0_25px_60px_rgba(0,0,0,0.6)]" />

          {/* Golden Ukiran Arch Crown + Crimson Flower Garlands */}
          <svg
            viewBox="0 0 320 460"
            className="pointer-events-none absolute inset-0 h-full w-full z-30"
            fill="none"
          >
            {/* Golden carved arch filigree */}
            <path
              d="M36 456 L36 165 A124 124 0 0 1 284 165 L284 456"
              stroke="#D8AC45"
              strokeWidth="12"
            />
            <path
              d="M46 456 L46 165 A114 114 0 0 1 274 165 L274 456"
              stroke="#F3D683"
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />
            {/* Top carved crown ornament */}
            <path
              d="M112 52 Q160 12 208 52 Q180 80 160 66 Q140 80 112 52 Z"
              fill="#D8AC45"
              fillOpacity="0.88"
              stroke="#FFF0BE"
              strokeWidth="1.5"
            />
            {/* Apex Crimson Blossom */}
            <g transform="translate(160, 48)">
              <circle r="15" fill="#C92A2A" />
              <circle cx="-8" cy="-4" r="7" fill="#E03131" />
              <circle cx="8" cy="-4" r="7" fill="#E03131" />
              <circle cx="0" cy="-10" r="7" fill="#E03131" />
              <circle cx="-6" cy="7" r="7" fill="#B82323" />
              <circle cx="6" cy="7" r="7" fill="#B82323" />
              <circle r="4.5" fill="#FFD43B" />
            </g>
            {/* Left & Right Pillar Crimson Flower Garlands */}
            {[175, 225, 275, 325, 375, 420].map((y, idx) => (
              <g key={y}>
                {/* Left flower + leaf */}
                <ellipse cx="26" cy={y - 12} rx="10" ry="5" transform={`rotate(-35 26 ${y - 12})`} fill="#2B5E42" />
                <circle cx="24" cy={y} r="10" fill={idx % 2 === 0 ? '#D63031' : '#B71C1C'} />
                <circle cx="24" cy={y} r="3" fill="#FFD43B" />
                {/* Right flower + leaf */}
                <ellipse cx="294" cy={y - 12} rx="10" ry="5" transform={`rotate(35 294 ${y - 12})`} fill="#2B5E42" />
                <circle cx="296" cy={y} r="10" fill={idx % 2 === 0 ? '#D63031' : '#B71C1C'} />
                <circle cx="296" cy={y} r="3" fill="#FFD43B" />
              </g>
            ))}
          </svg>

          {/* Radiant Courtyard Sky & Clouds revealed behind the opening door */}
          <div className="absolute inset-x-10 top-14 bottom-2 rounded-t-[130px] overflow-hidden bg-gradient-to-b from-[#9ECAE1] via-[#E8F2F6] to-[#F7F0E2] flex flex-col items-center justify-center text-center px-4">
            <div
              className="absolute inset-0 bg-white/80 blur-xl transition-all duration-1000"
              style={{
                opacity: opening ? 0.15 : 0.9,
                transform: opening ? 'scale(1.3)' : 'scale(1)',
              }}
            />
            <p className="relative z-10 font-script text-3xl text-[#1E5042]">Save the Date</p>
            <p className="relative z-10 text-xs font-semibold uppercase tracking-widest text-[#7E5A28] mt-1">
              {formatIndonesianDate(primaryDate)}
            </p>
          </div>

          {/* 3D Swinging Emerald Wooden Door */}
          <button
            type="button"
            onClick={triggerOpen}
            aria-label="Buka Pintu Undangan Jawa"
            className="absolute inset-x-10 top-14 bottom-2 z-20 rounded-t-[130px] bg-gradient-to-b from-[#24604F] via-[#1E5042] to-[#173D32] border-4 border-[#14372D] shadow-inner flex flex-col items-center justify-center cursor-pointer transition-transform duration-1000 ease-in-out focus:outline-none"
            style={{
              transformOrigin: 'right center',
              transform: opening ? 'rotateY(-112deg)' : 'rotateY(0deg)',
            }}
          >
            {/* Brass Door Handle on left edge */}
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="w-2.5 h-12 rounded-full bg-gradient-to-b from-[#F5D982] to-[#B08328] shadow-md" />
              <div className="w-4 h-2.5 rounded-full bg-[#E6C364] -mt-9 -mr-2 shadow" />
            </div>

            {/* Javanese Gunungan Wayang Gold Emblem */}
            <svg viewBox="0 0 120 155" className="w-28 sm:w-32 drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]" fill="none">
              <path
                d="M60 6 C40 36 16 68 16 112 C16 130 34 142 60 142 C86 142 104 130 104 112 C104 68 80 36 60 6 Z"
                fill="#111C18"
                stroke="#E4BE5E"
                strokeWidth="3"
              />
              <path
                d="M60 22 C45 48 28 74 28 110 C28 124 42 132 60 132 C78 132 92 124 92 110 C92 74 75 48 60 22 Z"
                stroke="#E4BE5E"
                strokeWidth="1.6"
              />
              <path
                d="M60 24 V130 M38 92 C48 82 72 82 82 92 M44 70 C52 63 68 63 76 70 M40 112 H80 M46 112 V128 M74 112 V128 M56 112 V128 M64 112 V128"
                stroke="#E4BE5E"
                strokeWidth="2"
              />
              <circle cx="60" cy="52" r="4" fill="#E4BE5E" />
            </svg>

            {/* Wooden Panel Insets */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 w-36 opacity-55">
              <div className="h-12 rounded border border-[#2F7562] bg-[#174135]" />
              <div className="h-12 rounded border border-[#2F7562] bg-[#174135]" />
              <div className="h-10 rounded border border-[#2F7562] bg-[#174135]" />
              <div className="h-10 rounded border border-[#2F7562] bg-[#174135]" />
            </div>

            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#E4BE5E] px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#13332B] shadow-lg animate-pulse">
              <Sparkles className="w-3.5 h-3.5" /> Buka Pintu
            </span>
          </button>
        </div>

        {/* Bottom Guest Card */}
        <div
          className="mt-5 rounded-2xl border border-[#D8AC45]/45 bg-[#0E2821]/85 backdrop-blur-md px-6 py-3.5 text-center shadow-xl max-w-xs w-full transition-opacity duration-500"
          style={{ opacity: opening ? 0 : 1 }}
        >
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#E6C56B]">
            Kepada Yth. Bapak/Ibu/Saudara/i
          </p>
          <p className="font-playfair text-lg font-bold text-[#FBF5E6] mt-0.5">
            {guestName || 'Tamu Undangan'}
          </p>
          {invitation.music?.enabled && (
            <p className="mt-1 text-[10px] text-[#B8D4C9] flex items-center justify-center gap-1">
              <Music className="w-3 h-3" /> {invitation.music.title || 'Gamelan Jawa'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SignatureOpeningGate({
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
  if (gateType === 'joglo-door') {
    return (
      <JogloDoorGate
        invitation={invitation}
        guestName={guestName}
        primaryDate={primaryDate}
        onComplete={onComplete}
      />
    );
  }
  return null;
}
