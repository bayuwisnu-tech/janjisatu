import React from 'react';
import { Link } from 'react-router-dom';
import { Crown, ExternalLink, Sparkles, Wand2 } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { THEME_LIST } from '../data/themes';
import { ThemeCornerAccent, ThemeDivider } from '../components/ThemeOrnaments';

const PARTICLE_LABELS = {
  petals: 'Kelopak Bunga',
  'gold-dust': 'Kilau Emas',
  leaves: 'Daun Botani',
  stars: 'Bintang Malam',
  bubbles: 'Kilau Mutiara',
};

const GATE_LABELS = {
  'wax-envelope': 'Amplop Segel Lilin 3D',
  'ribbon-doors': 'Pintu Pita Satin Floral',
  'joglo-door': 'Pintu Geser Jawa Zamrud',
  'editorial-rise': 'Tirai Majalah Slide-Up',
  'curtain-split': 'Tirai Ganda Terbuka',
};

function SignatureMiniPreview({ theme }) {
  if (theme.id === 'ivory-wax-seal') {
    return (
      <div className="group relative h-68 bg-[#EFE7D8] linen-texture flex items-center justify-center overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-[47%] bg-gradient-to-br from-[#F7F1E6] to-[#E6DCC9] rounded-r-[48px] border-r-2 border-dashed border-[#D2C3AA] shadow-md transition-transform duration-700 group-hover:-translate-x-4" />
        <div className="absolute inset-y-0 right-0 w-[47%] bg-gradient-to-bl from-[#F7F1E6] to-[#E6DCC9] rounded-l-[48px] border-l-2 border-dashed border-[#D2C3AA] shadow-md transition-transform duration-700 group-hover:translate-x-4" />
        <span className="absolute top-3 left-1/2 -translate-x-1/2 z-20 rounded-full bg-[#B89552] text-white px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow whitespace-nowrap">
          ★ Signature · Segel Lilin 3D
        </span>
        <div className="relative z-10 flex flex-col items-center">
          <div className="h-20 w-20 rounded-full bg-gradient-to-br from-[#F2DBA6] via-[#CCA458] to-[#8C6726] border-4 border-[#E8CC88]/70 shadow-xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
            <span className="font-script text-2xl text-[#FFF8E2]">A&amp;J</span>
          </div>
          <p className="mt-3 font-cinzel text-xs tracking-[0.22em] text-[#5C4D3E] bg-[#FAF6EE]/90 px-3.5 py-1 rounded-full border border-[#D4C3A3]">
            Amelia &amp; Jackson
          </p>
        </div>
      </div>
    );
  }

  if (theme.id === 'ribbon-floral-gate') {
    return (
      <div className="group relative h-68 bg-[#FAF6EE] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-y-2 left-2 right-1/2 mr-0.5 rounded-tr-[44px] border border-[#E5D5BE] bg-gradient-to-b from-[#FFFDF9] to-[#F3E9D8] transition-transform duration-700 group-hover:-translate-x-4" />
        <div className="absolute inset-y-2 right-2 left-1/2 ml-0.5 rounded-tl-[44px] border border-[#E5D5BE] bg-gradient-to-b from-[#FFFDF9] to-[#F3E9D8] transition-transform duration-700 group-hover:translate-x-4" />
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-12 bg-gradient-to-b from-[#F5DDD0]/70 via-[#EBC5B2]/95 to-[#F5DDD0]/70 shadow-sm transition-opacity duration-500 group-hover:opacity-60" />
        <div className="absolute -bottom-3 left-3 h-14 w-14 rounded-full bg-[#F2C8B5]/70" />
        <div className="absolute -bottom-2 left-12 h-10 w-10 rounded-full bg-[#9CB395]/60" />
        <div className="absolute -bottom-3 right-3 h-14 w-14 rounded-full bg-[#F2C8B5]/70" />
        <div className="absolute -bottom-2 right-12 h-10 w-10 rounded-full bg-[#9CB395]/60" />
        <span className="absolute top-3 left-1/2 -translate-x-1/2 z-20 rounded-full bg-[#C49A6C] text-white px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow whitespace-nowrap">
          ★ Signature · Pita Satin Floral
        </span>
        <div className="relative z-10 flex flex-col items-center">
          <div className="h-20 w-15 rounded-full bg-gradient-to-br from-[#F4E3B4] via-[#C5A563] to-[#876D38] border-2 border-[#FFF1C9] shadow-xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
            <span className="font-cormorant text-sm font-bold text-[#FFF9E6]">D &amp; A</span>
          </div>
          <p className="mt-3 font-cormorant text-sm font-bold text-[#5A4A3A] bg-white/90 px-3.5 py-0.5 rounded-full border border-[#E5D5BE]">
            Defne &amp; Aras
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative h-68 bg-[#16382b] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-y-0 left-0 w-1/2 border-4 border-[#d4af37] border-r-2 transition-transform duration-700 group-hover:-translate-x-5"
        style={{ background: 'linear-gradient(135deg, #234f3d, #16382b)' }}
      />
      <div
        className="absolute inset-y-0 right-0 w-1/2 border-4 border-[#d4af37] border-l-2 transition-transform duration-700 group-hover:translate-x-5"
        style={{ background: 'linear-gradient(225deg, #234f3d, #16382b)' }}
      />
      <span className="absolute top-3 left-1/2 -translate-x-1/2 z-20 rounded-full bg-[#d4af37] text-[#16382b] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow whitespace-nowrap">
        ★ Signature · Pintu Jawa Zamrud
      </span>
      <div className="relative z-10 mt-4 rounded-2xl bg-[#10291f]/88 border border-[#d4af37]/60 px-5 py-4 text-center shadow-xl transition-transform duration-500 group-hover:scale-105">
        <svg viewBox="0 0 60 76" className="w-11 mx-auto mb-1" fill="none">
          <path d="M30 4 C20 18 8 34 8 56 C8 65 17 70 30 70 C43 70 52 65 52 56 C52 34 40 18 30 4 Z" fill="#10291f" stroke="#d4af37" strokeWidth="2.4" />
          <path d="M30 12 V65 M19 46 C24 41 36 41 41 46" stroke="#f3e5ab" strokeWidth="1.5" />
        </svg>
        <p className="font-cinzel-dec text-sm font-bold text-[#f3e5ab]">Intan &amp; Eric</p>
        <span className="mt-2 inline-block rounded-full bg-[#d4af37] text-[#16382b] text-[10px] font-bold px-3 py-0.5">
          Buka Undangan
        </span>
      </div>
    </div>
  );
}

function CoutureAnimatedPreview({ theme, badgeIndex }) {
  const { palette, fonts } = theme;
  return (
    <div
      className="group relative h-68 p-5 flex flex-col items-center justify-center text-center overflow-hidden"
      style={{ backgroundColor: palette.pageBg, color: palette.text }}
    >
      {/* Twin Miniature Animated Curtain Doors on Hover */}
      <div
        className="absolute inset-y-0 left-0 w-1/2 border-r transition-transform duration-700 group-hover:-translate-x-5"
        style={{ background: palette.gateLeft || palette.surface, borderColor: palette.border }}
      />
      <div
        className="absolute inset-y-0 right-0 w-1/2 border-l transition-transform duration-700 group-hover:translate-x-5"
        style={{ background: palette.gateRight || palette.surface, borderColor: palette.border }}
      />

      <ThemeCornerAccent color={palette.accent} position="tl" />
      <ThemeCornerAccent color={palette.accent} position="tr" />
      <ThemeCornerAccent color={palette.accent} position="bl" />
      <ThemeCornerAccent color={palette.accent} position="br" />

      <span
        className="absolute top-3 left-1/2 -translate-x-1/2 z-20 rounded-full border px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap backdrop-blur-sm"
        style={{
          borderColor: palette.border,
          backgroundColor: theme.isDark ? 'rgba(0,0,0,0.45)' : 'rgba(255,255,255,0.85)',
          color: palette.accent,
        }}
      >
        #{badgeIndex} · {theme.category}
      </span>

      {/* Center Monogram Card */}
      <div
        className="relative z-10 mt-5 rounded-2xl border px-5 py-4 backdrop-blur-md shadow-lg transition-transform duration-500 group-hover:scale-105"
        style={{
          backgroundColor: theme.isDark ? 'rgba(12, 14, 22, 0.72)' : 'rgba(255, 255, 255, 0.88)',
          borderColor: palette.border,
        }}
      >
        <p className="text-[9px] uppercase tracking-[0.28em] mb-0.5" style={{ color: palette.accent }}>
          The Wedding Of
        </p>
        <h3 className={`text-3xl leading-tight ${fonts.script}`}>Putri &amp; Putra</h3>
        <ThemeDivider ornament={theme.ornament} color={palette.accent} className="my-1.5" />
        <span
          className="inline-block rounded-full px-3.5 py-1 text-[10px] font-semibold shadow-sm"
          style={{ backgroundColor: palette.buttonBg, color: palette.buttonText }}
        >
          Buka Undangan
        </span>
      </div>
    </div>
  );
}

export default function AdminThemes() {
  const signatureThemes = THEME_LIST.filter((t) => t.isSignature);
  const classicThemes = THEME_LIST.filter((t) => !t.isSignature);

  const renderCard = (theme, badgeIndex) => (
    <div
      key={theme.id}
      className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-xl transition flex flex-col"
    >
      {theme.isSignature ? (
        <SignatureMiniPreview theme={theme} />
      ) : (
        <CoutureAnimatedPreview theme={theme} badgeIndex={badgeIndex} />
      )}

      {/* Info & Actions */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <h4 className="font-bold text-slate-900 text-base">{theme.name}</h4>
            <div className="flex items-center -space-x-1">
              {theme.swatch.map((hex, i) => (
                <span
                  key={i}
                  className="h-4 w-4 rounded-full border border-slate-200"
                  style={{ backgroundColor: hex }}
                  title={hex}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-2">
            <span className="rounded-full bg-amber-50 border border-amber-200/80 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
              {GATE_LABELS[theme.openingGate] || 'Gerbang Animasi'}
            </span>
            <span className="rounded-full bg-rose-50 border border-rose-200/80 px-2 py-0.5 text-[10px] font-semibold text-rose-700">
              ✦ {PARTICLE_LABELS[theme.particles] || 'Partikel Romantis'}
            </span>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">{theme.tagline}</p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
          <a
            href={`/u/${theme.demoSlug}?to=Bapak+Tamu+Kehormatan`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Lihat Demo
          </a>
          <Link
            to={`/admin/create?theme=${theme.id}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            <Wand2 className="w-3.5 h-3.5 text-amber-400" />
            Pakai Tema
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <AdminLayout
      title={`Galeri ${THEME_LIST.length} Tema Undangan Animatif`}
      subtitle="Semua 13 tema kini dilengkapi gerbang pembuka animasi, partikel romantis, efek Ken Burns, kartu gift metalik, & scroll reveal"
    >
      {/* Signature Collection */}
      <div className="mb-10">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
            <Crown className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 text-base">
              Koleksi Signature · 3 Tema Pembuka Spesial
            </h2>
            <p className="text-xs text-slate-500">
              Segel lilin emas 3D, pita satin floral cat air, dan pintu geser Jawa zamrud 9:16
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {signatureThemes.map((theme, idx) => renderCard(theme, idx + 11))}
        </div>
      </div>

      {/* 10 Redesigned Couture Themes */}
      <div>
        <div className="flex items-center gap-2.5 mb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 text-base">
              10 Tema Couture Romantis &amp; Harmonis (Dirombak Total)
            </h2>
            <p className="text-xs text-slate-500">
              Arahkan kursor pada kartu untuk melihat pratinjau tirai pintu yang terbuka halus
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {classicThemes.map((theme, idx) => renderCard(theme, idx + 1))}
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm text-amber-950">
              Semua {THEME_LIST.length} Tema Dapat Diganti 1-Klik Kapan Saja!
            </p>
            <p className="text-xs text-amber-800 mt-0.5">
              Cukup isi data mempelai sekali, lalu ganti-ganti tema dengan bebas — animasi pembuka, partikel, tipografi, &amp; kartu hadiah otomatis menyesuaikan.
            </p>
          </div>
        </div>
        <Link
          to="/admin/create"
          className="shrink-0 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 text-center"
        >
          Mulai Buat Undangan
        </Link>
      </div>
    </AdminLayout>
  );
}
