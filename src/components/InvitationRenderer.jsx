import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Disc3,
  ExternalLink,
  Gift,
  Heart,
  Image as ImageIcon,
  Instagram,
  MapPin,
  MessageCircleHeart,
  Package,
  Radio,
  Send,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { getThemeById } from '../data/themes';
import {
  BaroqueOvalMedallion,
  ThemeCornerAccent,
  ThemeDivider,
  WatercolorFloralCorner,
} from './ThemeOrnaments';
import SignatureOpeningGate from './OpeningGates';
import JogloHeritageLayout from './JogloHeritageLayout';
import AmbientParticles from './AmbientParticles';
import SmartImage from './SmartImage';
import {
  buildGoogleCalendarUrl,
  buildGoogleMapsEmbedUrl,
  formatEventTime,
  formatIndonesianDate,
  formatShortDate,
  getCountdownParts,
  getPrimaryEvent,
} from '../utils/formatters';
import { BackgroundMusicController } from '../utils/musicEngine';

export default function InvitationRenderer(props) {
  if (props.invitation?.themeId === 'joglo-heritage-door') {
    return <JogloHeritageLayout {...props} />;
  }
  return <StandardInvitationRenderer {...props} />;
}

function StandardInvitationRenderer({
  invitation,
  rsvps = [],
  guestName = '',
  onSubmitRsvp,
  isPreview = false,
}) {
  const theme = useMemo(() => getThemeById(invitation?.themeId), [invitation?.themeId]);
  const { palette, fonts } = theme;

  const [isOpened, setIsOpened] = useState(isPreview);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, passed: false });
  const [copiedKey, setCopiedKey] = useState('');
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const [openMapKey, setOpenMapKey] = useState('');
  const [qrisModal, setQrisModal] = useState(null);

  // RSVP form state
  const [rsvpName, setRsvpName] = useState(guestName || '');
  const [rsvpAttendance, setRsvpAttendance] = useState('hadir');
  const [rsvpGuestCount, setRsvpGuestCount] = useState(1);
  const [rsvpMessage, setRsvpMessage] = useState('');
  const [rsvpSubmitting, setRsvpSubmitting] = useState(false);
  const [rsvpSuccess, setRsvpSuccess] = useState('');
  const [rsvpError, setRsvpError] = useState('');

  const canvasRef = useRef(null);
  const musicRef = useRef(null);

  useEffect(() => {
    if (guestName && !rsvpName) setRsvpName(guestName);
  }, [guestName]);

  useEffect(() => {
    musicRef.current = new BackgroundMusicController();
    return () => musicRef.current?.stop();
  }, []);

  // Countdown tick
  const primaryEvent = getPrimaryEvent(invitation);
  useEffect(() => {
    const update = () => {
      setCountdown(getCountdownParts(primaryEvent?.date, primaryEvent?.startTime));
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [primaryEvent?.date, primaryEvent?.startTime]);

  // Smooth IntersectionObserver scroll reveals for every section
  useEffect(() => {
    if (!isOpened) return;
    const root = canvasRef.current;
    if (!root) return;
    const nodes = root.querySelectorAll('.reveal-section');
    if (isPreview || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [isOpened, isPreview, invitation?.themeId]);

  const handleOpenInvitation = async () => {
    setIsOpened(true);
    if (invitation?.music?.enabled && invitation?.music?.autoplay !== false && musicRef.current) {
      const ok = await musicRef.current.play(invitation.music);
      setIsMusicPlaying(ok);
    }
  };

  const toggleMusic = async () => {
    if (!musicRef.current) return;
    if (isMusicPlaying) {
      musicRef.current.stop();
      setIsMusicPlaying(false);
    } else {
      const ok = await musicRef.current.play(invitation.music);
      setIsMusicPlaying(ok);
    }
  };

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 2200);
  };

  const handleRsvpSubmit = async (e) => {
    e.preventDefault();
    if (!onSubmitRsvp) return;
    setRsvpError('');
    setRsvpSuccess('');
    setRsvpSubmitting(true);
    try {
      await onSubmitRsvp({
        name: rsvpName,
        attendance: rsvpAttendance,
        guestCount: Number(rsvpGuestCount) || 1,
        message: rsvpMessage,
      });
      setRsvpMessage('');
      setRsvpSuccess('Terima kasih! Konfirmasi & doa restu Anda telah tersimpan.');
    } catch (err) {
      setRsvpError(err.message || 'Gagal mengirim ucapan.');
    } finally {
      setRsvpSubmitting(false);
    }
  };

  if (!invitation) return null;

  // 1. Bespoke Animated Opening Gate (ALL 13 themes have animated opening gates!)
  if (!isOpened) {
    return (
      <SignatureOpeningGate
        theme={theme}
        gateType={theme.openingGate || 'curtain-split'}
        invitation={invitation}
        guestName={guestName}
        primaryDate={primaryEvent?.date}
        onComplete={handleOpenInvitation}
      />
    );
  }

  const brideInitial = (invitation.bride?.nickname || 'W').charAt(0).toUpperCase();
  const groomInitial = (invitation.groom?.nickname || 'P').charAt(0).toUpperCase();

  const isIvoryWax = invitation.themeId === 'ivory-wax-seal';
  const isRibbonFloral = invitation.themeId === 'ribbon-floral-gate';
  const isEditorial = theme.frameShape === 'editorial';

  const frameClass =
    theme.frameShape === 'arch'
      ? 'rounded-t-[140px] rounded-b-2xl'
      : theme.frameShape === 'circle'
      ? 'rounded-full aspect-square'
      : theme.frameShape === 'editorial'
      ? 'rounded-none'
      : theme.frameShape === 'sharp'
      ? 'rounded-xl'
      : 'rounded-2xl';

  const cardRadius = isEditorial ? 'rounded-none' : theme.frameShape === 'sharp' ? 'rounded-2xl' : 'rounded-[28px]';

  const showAkad = invitation.eventMode === 'akad' || invitation.eventMode === 'both';
  const showResepsi = invitation.eventMode === 'resepsi' || invitation.eventMode === 'both';
  const eventsToRender = [
    ...(showAkad && invitation.akad ? [{ key: 'akad', data: invitation.akad }] : []),
    ...(showResepsi && invitation.resepsi ? [{ key: 'resepsi', data: invitation.resepsi }] : []),
  ];

  // Determine whether gift card text should be light or dark based on giftGradient
  const giftCardLightText = [
    'keraton-royal',
    'obsidian-gold',
    'minimalist-editorial',
    'sunda-ivory',
    'ocean-serenity',
    'terracotta-boho',
    'midnight-starlight',
    'emerald-velvet',
  ].includes(theme.id);

  return (
    <div
      className="min-h-screen w-full flex justify-center overflow-x-hidden"
      style={{ backgroundColor: isPreview ? palette.pageBg : theme.outerBg || '#111111' }}
    >
      {/* Floating Ambient Particles */}
      {!isPreview && <AmbientParticles type={theme.particles} color={palette.accent} />}

      {/* Floating Music Player with Animated Soundwave Bars */}
      {invitation.music?.enabled && !isPreview && (
        <button
          type="button"
          onClick={toggleMusic}
          title={isMusicPlaying ? 'Matikan Musik' : 'Putar Musik'}
          className="fixed top-4 right-4 z-40 flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium shadow-2xl backdrop-blur-lg transition-transform hover:scale-105 cursor-pointer"
          style={{
            backgroundColor: theme.isDark ? 'rgba(12, 16, 24, 0.88)' : 'rgba(255, 255, 255, 0.92)',
            borderColor: palette.border,
            color: palette.text,
          }}
        >
          <Disc3
            className={`w-4 h-4 ${isMusicPlaying ? 'animate-spin-slow' : ''}`}
            style={{ color: palette.accent }}
          />
          {isMusicPlaying && (
            <span className="flex items-end gap-[2px] h-3">
              {[0, 1, 2].map((bar) => (
                <span
                  key={bar}
                  className="w-[2.5px] h-full rounded-full"
                  style={{
                    backgroundColor: palette.accent,
                    animation: `soundBar ${0.7 + bar * 0.22}s ease-in-out infinite`,
                  }}
                />
              ))}
            </span>
          )}
          <span className="hidden sm:inline max-w-[120px] truncate">
            {invitation.music.title || 'Musik Latar'}
          </span>
          {isMusicPlaying ? (
            <Volume2 className="w-3.5 h-3.5 opacity-80" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 opacity-55" />
          )}
        </button>
      )}

      {/* Luxury 9:16 Centered Mobile-First Invitation Canvas */}
      <div
        ref={canvasRef}
        className={`relative w-full max-w-[460px] min-h-screen pb-28 shadow-[0_0_60px_rgba(0,0,0,0.6)] overflow-hidden ${fonts.body} ${
          isIvoryWax ? 'linen-texture' : ''
        }`}
        style={{ backgroundColor: palette.pageBg, color: palette.text }}
      >
        {/* ================= 1. CINEMATIC HERO SECTION ================= */}
        <section
          id="sec-home"
          className="relative min-h-[92vh] flex flex-col items-center justify-end text-center px-6 pb-12 pt-16 overflow-hidden"
        >
          {/* Ken Burns Slow-Zoom Background Cover */}
          <div className="absolute inset-0 overflow-hidden">
            <SmartImage
              src={invitation.coverImage}
              alt={invitation.title}
              fallbackText={`${brideInitial} & ${groomInitial}`}
              accentColor={palette.accent}
              bgColor={palette.pageBg}
              className="h-full w-full object-cover animate-ken-burns"
            />
            <div className="absolute inset-0" style={{ background: palette.heroOverlay }} />
          </div>

          {isRibbonFloral && (
            <>
              <WatercolorFloralCorner position="tl" />
              <WatercolorFloralCorner position="tr" />
            </>
          )}

          {/* Hero Foreground Typography & Countdown */}
          <div className="relative z-10 w-full animate-fade-in-up">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1 text-[10px] uppercase tracking-[0.28em] mb-4 backdrop-blur-md shadow-xs"
              style={{
                borderColor: palette.border,
                backgroundColor: theme.isDark ? 'rgba(0,0,0,0.45)' : 'rgba(255,255,255,0.78)',
                color: palette.accent,
              }}
            >
              <Sparkles className="w-3 h-3" />
              {isIvoryWax ? 'Thank You For Celebrating With Us' : 'The Wedding Of'}
            </span>

            <h1
              className={`text-5xl sm:text-[3.5rem] leading-[1.1] mb-2 drop-shadow-sm ${fonts.script}`}
              style={{ color: palette.text }}
            >
              {invitation.bride?.nickname}
              <span className="mx-2 opacity-80" style={{ color: palette.accent }}>
                &amp;
              </span>
              {invitation.groom?.nickname}
            </h1>

            <p
              className="text-xs sm:text-sm tracking-[0.3em] uppercase font-medium mb-4"
              style={{ color: palette.textMuted }}
            >
              {formatShortDate(primaryEvent?.date)}
            </p>

            <ThemeDivider ornament={theme.ornament} color={palette.accent} className="my-3" />

            {/* Countdown: Big Days Hero for Ribbon Floral, Shimmer 4-Box for others */}
            {isRibbonFloral ? (
              <div
                className="shimmer-card mt-5 rounded-3xl border px-6 py-5 backdrop-blur-md shadow-lg"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.86)',
                  borderColor: palette.border,
                }}
              >
                <p className="text-[10px] uppercase tracking-[0.3em] mb-1" style={{ color: palette.textMuted }}>
                  Menuju Hari Bahagia
                </p>
                <div className={`text-6xl font-light leading-none ${fonts.display}`} style={{ color: palette.text }}>
                  {countdown.days}
                </div>
                <p className="text-[11px] uppercase tracking-[0.28em] mt-1 mb-4" style={{ color: palette.accent }}>
                  Hari Lagi
                </p>
                <div className="flex items-center justify-center gap-6 border-t pt-3" style={{ borderColor: palette.border }}>
                  {[
                    { label: 'Jam', val: countdown.hours },
                    { label: 'Menit', val: countdown.minutes },
                    { label: 'Detik', val: countdown.seconds },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className={`text-xl font-semibold ${fonts.display}`} style={{ color: palette.text }}>
                        {String(item.val).padStart(2, '0')}
                      </div>
                      <div className="text-[10px] uppercase tracking-widest" style={{ color: palette.textMuted }}>
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-2.5 mt-5">
                {[
                  { label: 'Hari', val: countdown.days },
                  { label: 'Jam', val: countdown.hours },
                  { label: 'Menit', val: countdown.minutes },
                  { label: 'Detik', val: countdown.seconds },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="shimmer-card rounded-2xl border py-3 px-1.5 backdrop-blur-md shadow-md"
                    style={{
                      backgroundColor: theme.isDark ? 'rgba(15, 18, 26, 0.72)' : 'rgba(255, 255, 255, 0.85)',
                      borderColor: palette.border,
                    }}
                  >
                    <div className={`text-2xl font-bold leading-none ${fonts.display}`} style={{ color: palette.accent }}>
                      {String(item.val).padStart(2, '0')}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider mt-1" style={{ color: palette.textMuted }}>
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <a
              href="#sec-quote"
              className="mt-7 inline-flex flex-col items-center gap-1 text-[10px] uppercase tracking-[0.26em] opacity-75 animate-bounce"
              style={{ color: palette.textMuted }}
            >
              <span>Gulir ke bawah</span>
              <ChevronDown className="w-4 h-4" />
            </a>
          </div>
        </section>

        {/* ================= 2. GREETING & ROMANTIC QUOTE ================= */}
        <section id="sec-quote" className="reveal-section px-5 py-10">
          <div
            className={`relative overflow-hidden border p-7 text-center shadow-lg ${cardRadius}`}
            style={{
              backgroundColor: palette.surface,
              borderColor: palette.border,
            }}
          >
            {isRibbonFloral ? (
              <>
                <WatercolorFloralCorner position="tl" />
                <WatercolorFloralCorner position="br" />
              </>
            ) : (
              <>
                <ThemeCornerAccent color={palette.accent} position="tl" />
                <ThemeCornerAccent color={palette.accent} position="tr" />
                <ThemeCornerAccent color={palette.accent} position="bl" />
                <ThemeCornerAccent color={palette.accent} position="br" />
              </>
            )}

            {invitation.themeId === 'emerald-velvet' && (
              <p className="font-amiri text-2xl mb-2" style={{ color: palette.accent }}>
                بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
              </p>
            )}

            <p className={`text-lg font-semibold mb-2.5 ${fonts.display}`} style={{ color: palette.accent }}>
              {invitation.greeting || "Assalamu'alaikum Wr. Wb."}
            </p>
            <p className="text-sm leading-relaxed mb-5" style={{ color: palette.textMuted }}>
              {invitation.openingText}
            </p>

            {invitation.quote?.text && (
              <div
                className="rounded-2xl border px-5 py-5 italic relative"
                style={{
                  backgroundColor: palette.surfaceAlt,
                  borderColor: palette.border,
                }}
              >
                <p className="text-sm leading-relaxed">“{invitation.quote.text}”</p>
                {invitation.quote.source && (
                  <p
                    className="mt-3 text-[11px] font-semibold not-italic tracking-[0.18em] uppercase"
                    style={{ color: palette.accent }}
                  >
                    — {invitation.quote.source}
                  </p>
                )}
              </div>
            )}
          </div>
        </section>

        {/* ================= 3. COUPLE PROFILES (WANITA & PRIA) ================= */}
        <section id="sec-couple" className="reveal-section px-5 py-10 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] mb-1" style={{ color: palette.accent }}>
            Mempelai Berbahagia
          </p>
          <h2 className={`text-3xl mb-1 ${fonts.display}`}>Bride &amp; Groom</h2>
          <ThemeDivider ornament={theme.ornament} color={palette.accent} />

          <div className="mt-7 space-y-5">
            {/* Bride Couture Card */}
            <div
              className={`relative overflow-hidden border p-6 flex flex-col items-center shadow-md ${cardRadius}`}
              style={{ backgroundColor: palette.surface, borderColor: palette.border }}
            >
              <ThemeCornerAccent color={palette.accent} position="tl" />
              <ThemeCornerAccent color={palette.accent} position="tr" />

              <div className="relative mb-5">
                <span
                  className={`pointer-events-none absolute -inset-2 animate-pulse-halo ${frameClass}`}
                  style={{ border: `1.5px solid ${palette.accent}` }}
                />
                <div
                  className={`relative w-40 h-48 overflow-hidden border-2 shadow-lg ${frameClass}`}
                  style={{ borderColor: palette.accent }}
                >
                  <SmartImage
                    src={invitation.bride?.photo}
                    alt={invitation.bride?.fullName}
                    fallbackText={brideInitial}
                    accentColor={palette.accent}
                    bgColor={palette.surfaceAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <span className="text-[10px] uppercase tracking-[0.25em] mb-1" style={{ color: palette.accent }}>
                Mempelai Wanita
              </span>
              <h3 className={`text-4xl mb-1 ${fonts.script}`}>{invitation.bride?.nickname}</h3>
              <p className={`text-base font-semibold mb-1.5 ${fonts.display}`}>
                {invitation.bride?.fullName}
              </p>
              <p className="text-xs leading-relaxed mb-4 max-w-xs" style={{ color: palette.textMuted }}>
                {invitation.bride?.parents}
              </p>
              {invitation.bride?.instagram && (
                <a
                  href={`https://instagram.com/${invitation.bride.instagram.replace(/^@/, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs transition hover:opacity-80"
                  style={{ borderColor: palette.border, color: palette.accent, backgroundColor: palette.accentSoft }}
                >
                  <Instagram className="w-3.5 h-3.5" />
                  {invitation.bride.instagram}
                </a>
              )}
            </div>

            {/* Animated Heartbeat Connector */}
            <div className="flex items-center justify-center gap-4 py-1">
              <span className="h-[1px] w-16 opacity-35" style={{ backgroundColor: palette.accent }} />
              <div
                className="flex h-11 w-11 items-center justify-center rounded-full border animate-heartbeat shadow-sm"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.accentSoft,
                  color: palette.accent,
                }}
              >
                <span className={`text-2xl ${fonts.script}`}>&amp;</span>
              </div>
              <span className="h-[1px] w-16 opacity-35" style={{ backgroundColor: palette.accent }} />
            </div>

            {/* Groom Couture Card */}
            <div
              className={`relative overflow-hidden border p-6 flex flex-col items-center shadow-md ${cardRadius}`}
              style={{ backgroundColor: palette.surface, borderColor: palette.border }}
            >
              <ThemeCornerAccent color={palette.accent} position="bl" />
              <ThemeCornerAccent color={palette.accent} position="br" />

              <div className="relative mb-5">
                <span
                  className={`pointer-events-none absolute -inset-2 animate-pulse-halo ${frameClass}`}
                  style={{ border: `1.5px solid ${palette.accent}` }}
                />
                <div
                  className={`relative w-40 h-48 overflow-hidden border-2 shadow-lg ${frameClass}`}
                  style={{ borderColor: palette.accent }}
                >
                  <SmartImage
                    src={invitation.groom?.photo}
                    alt={invitation.groom?.fullName}
                    fallbackText={groomInitial}
                    accentColor={palette.accent}
                    bgColor={palette.surfaceAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <span className="text-[10px] uppercase tracking-[0.25em] mb-1" style={{ color: palette.accent }}>
                Mempelai Pria
              </span>
              <h3 className={`text-4xl mb-1 ${fonts.script}`}>{invitation.groom?.nickname}</h3>
              <p className={`text-base font-semibold mb-1.5 ${fonts.display}`}>
                {invitation.groom?.fullName}
              </p>
              <p className="text-xs leading-relaxed mb-4 max-w-xs" style={{ color: palette.textMuted }}>
                {invitation.groom?.parents}
              </p>
              {invitation.groom?.instagram && (
                <a
                  href={`https://instagram.com/${invitation.groom.instagram.replace(/^@/, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs transition hover:opacity-80"
                  style={{ borderColor: palette.border, color: palette.accent, backgroundColor: palette.accentSoft }}
                >
                  <Instagram className="w-3.5 h-3.5" />
                  {invitation.groom.instagram}
                </a>
              )}
            </div>
          </div>
        </section>

        {/* ================= 4. EVENT DETAILS (AKAD / RESEPSI) ================= */}
        <section id="sec-event" className="reveal-section px-5 py-10 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] mb-1" style={{ color: palette.accent }}>
            Rangkaian Acara
          </p>
          <h2 className={`text-3xl mb-1 ${fonts.display}`}>Save The Date</h2>
          <ThemeDivider ornament={theme.ornament} color={palette.accent} />

          <div className="mt-6 space-y-5">
            {eventsToRender.map(({ key, data }) => {
              const embedUrl = buildGoogleMapsEmbedUrl(data);
              const isMapVisible = openMapKey === key;
              return (
                <div
                  key={key}
                  className={`relative overflow-hidden border p-6 text-center shadow-lg ${cardRadius}`}
                  style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                >
                  <ThemeCornerAccent color={palette.accent} position="tl" />
                  <ThemeCornerAccent color={palette.accent} position="tr" />

                  <div
                    className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full border"
                    style={{
                      borderColor: palette.border,
                      backgroundColor: palette.accentSoft,
                      color: palette.accent,
                    }}
                  >
                    <Calendar className="w-5 h-5" />
                  </div>

                  <h3 className={`text-2xl font-semibold mb-3 ${fonts.display}`} style={{ color: palette.accent }}>
                    {data.title || (key === 'akad' ? 'Akad Nikah' : 'Resepsi Pernikahan')}
                  </h3>

                  <div className="space-y-1.5 text-sm mb-4">
                    <p className="font-semibold">{formatIndonesianDate(data.date)}</p>
                    <p className="flex items-center justify-center gap-1.5 text-xs" style={{ color: palette.textMuted }}>
                      <Clock className="w-3.5 h-3.5" style={{ color: palette.accent }} />
                      {formatEventTime(data)}
                    </p>
                  </div>

                  <div
                    className="rounded-2xl border p-4 mb-5"
                    style={{ backgroundColor: palette.surfaceAlt, borderColor: palette.border }}
                  >
                    <p className="font-semibold text-sm flex items-center justify-center gap-1.5 mb-1">
                      <MapPin className="w-4 h-4 shrink-0" style={{ color: palette.accent }} />
                      <span>{data.venueName || 'Lokasi Acara'}</span>
                    </p>
                    <p className="text-xs leading-relaxed" style={{ color: palette.textMuted }}>
                      {data.address}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {data.gmapsUrl && (
                      <a
                        href={data.gmapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="shimmer-card inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold shadow transition hover:opacity-90"
                        style={{ backgroundColor: palette.buttonBg, color: palette.buttonText }}
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        Google Maps
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {embedUrl && (
                      <button
                        type="button"
                        onClick={() => setOpenMapKey(isMapVisible ? '' : key)}
                        className="inline-flex items-center gap-1 rounded-full border px-3.5 py-2 text-xs font-medium cursor-pointer transition hover:opacity-80"
                        style={{ borderColor: palette.border, color: palette.text }}
                      >
                        {isMapVisible ? 'Tutup Peta' : 'Lihat Peta'}
                      </button>
                    )}
                    <a
                      href={buildGoogleCalendarUrl(invitation, data)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border px-3.5 py-2 text-xs font-medium transition hover:opacity-80"
                      style={{ borderColor: palette.border, color: palette.accent }}
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      Kalender
                    </a>
                  </div>

                  {isMapVisible && embedUrl && (
                    <div className="mt-4 overflow-hidden rounded-2xl border" style={{ borderColor: palette.border }}>
                      <iframe
                        title={`Peta ${data.venueName}`}
                        src={embedUrl}
                        className="w-full h-56 border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                  )}
                </div>
              );
            })}

            {invitation.liveStream?.enabled && invitation.liveStream?.url && (
              <div
                className={`border p-6 text-center shadow-sm ${cardRadius}`}
                style={{ backgroundColor: palette.surface, borderColor: palette.border }}
              >
                <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest mb-2" style={{ color: palette.accent }}>
                  <Radio className="w-4 h-4 animate-pulse" /> Live Streaming
                </div>
                <p className="text-xs mb-4 leading-relaxed" style={{ color: palette.textMuted }}>
                  Saksikan siaran langsung momen bahagia kami melalui {invitation.liveStream.platform || 'YouTube Live'}.
                </p>
                <a
                  href={invitation.liveStream.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold"
                  style={{ backgroundColor: palette.buttonBg, color: palette.buttonText }}
                >
                  Tonton Siaran Langsung <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </section>

        {/* ================= 5. LOVE STORY / STORYBOARD ================= */}
        {Array.isArray(invitation.story) && invitation.story.length > 0 && (
          <section id="sec-story" className="reveal-section px-5 py-10">
            <div className="text-center mb-7">
              <p className="text-[11px] uppercase tracking-[0.28em] mb-1" style={{ color: palette.accent }}>
                Perjalanan Cinta
              </p>
              <h2 className={`text-3xl mb-1 ${fonts.display}`}>Our Love Story</h2>
              <ThemeDivider ornament={theme.ornament} color={palette.accent} />
            </div>

            <div className="relative pl-7 space-y-5">
              <div
                className="pointer-events-none absolute left-2.5 top-2 bottom-2 w-[2px] opacity-35"
                style={{ backgroundColor: palette.accent }}
              />
              {invitation.story.map((item, index) => (
                <div
                  key={item.id || index}
                  className={`relative border p-5 shadow-sm ${cardRadius}`}
                  style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                >
                  <span
                    className="absolute -left-[26px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 animate-heartbeat"
                    style={{ backgroundColor: palette.pageBg, borderColor: palette.accent }}
                  >
                    <Heart className="w-2.5 h-2.5" style={{ color: palette.accent }} fill={palette.accent} />
                  </span>

                  {item.photo && (
                    <div
                      className="w-full h-36 overflow-hidden rounded-2xl border mb-3.5"
                      style={{ borderColor: palette.border }}
                    >
                      <SmartImage
                        src={item.photo}
                        alt={item.title}
                        fallbackText={item.year || '♥'}
                        accentColor={palette.accent}
                        bgColor={palette.surfaceAlt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}

                  {item.year && (
                    <span
                      className="inline-block rounded-full px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest mb-1.5"
                      style={{ backgroundColor: palette.accentSoft, color: palette.accent }}
                    >
                      {item.year}
                    </span>
                  )}
                  <h3 className={`text-lg font-semibold mb-1 ${fonts.display}`}>{item.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: palette.textMuted }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ================= 6. PHOTO GALLERY ================= */}
        {Array.isArray(invitation.gallery) && invitation.gallery.length > 0 && (
          <section id="sec-gallery" className="reveal-section px-5 py-10">
            <div className="text-center mb-6">
              <p className="text-[11px] uppercase tracking-[0.28em] mb-1" style={{ color: palette.accent }}>
                Galeri Momen
              </p>
              <h2 className={`text-3xl mb-1 ${fonts.display}`}>Prewedding Gallery</h2>
              <ThemeDivider ornament={theme.ornament} color={palette.accent} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {invitation.gallery.map((photo, idx) => (
                <button
                  type="button"
                  key={photo.id || idx}
                  onClick={() => setLightboxPhoto(photo)}
                  className={`group relative overflow-hidden border focus:outline-none cursor-pointer shadow-sm ${
                    idx === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-[3/4]'
                  } ${isEditorial ? 'rounded-none' : 'rounded-2xl'}`}
                  style={{ borderColor: palette.border }}
                >
                  <SmartImage
                    src={photo.url}
                    alt={photo.caption || `Foto ${idx + 1}`}
                    fallbackText={`${idx + 1}`}
                    accentColor={palette.accent}
                    bgColor={palette.surfaceAlt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {photo.caption && (
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-2.5 text-left opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-[11px] text-white truncate">{photo.caption}</p>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* ================= 7. LUXURY METALLIC WEDDING GIFT CARDS ================= */}
        {invitation.gift?.enabled && (
          <section id="sec-gift" className="reveal-section px-5 py-10">
            <div
              className={`border p-6 text-center shadow-lg ${cardRadius}`}
              style={{ backgroundColor: palette.surface, borderColor: palette.border }}
            >
              <div
                className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.accentSoft,
                  color: palette.accent,
                }}
              >
                <Gift className="w-5 h-5" />
              </div>
              <h2 className={`text-3xl mb-2 ${fonts.display}`}>Wedding Gift</h2>
              <p className="text-xs leading-relaxed mb-6" style={{ color: palette.textMuted }}>
                {invitation.gift.introText}
              </p>

              <div className="space-y-4 text-left">
                {(invitation.gift.accounts || []).map((acc, idx) => (
                  <div
                    key={acc.id || idx}
                    className="shimmer-card rounded-2xl border p-5 shadow-lg"
                    style={{
                      background: palette.giftGradient || palette.surfaceAlt,
                      borderColor: palette.border,
                      color: giftCardLightText ? '#FFFDF8' : palette.text,
                    }}
                  >
                    {/* Card Header: EMV Metallic Chip + Bank Name */}
                    <div className="flex items-center justify-between mb-5">
                      <svg width="34" height="26" viewBox="0 0 34 26" fill="none" className="opacity-85">
                        <rect x="1" y="1" width="32" height="24" rx="5" stroke={palette.accent} strokeWidth="1.4" fill={palette.accent} fillOpacity="0.22" />
                        <path d="M1 10H12M22 10H33M1 16H12M22 16H33M12 1V25M22 1V25" stroke={palette.accent} strokeWidth="1" strokeOpacity="0.7" />
                      </svg>
                      <span
                        className="text-xs font-bold uppercase tracking-[0.2em]"
                        style={{ color: giftCardLightText ? '#F5DF9D' : palette.accent }}
                      >
                        {acc.bank}
                      </span>
                    </div>

                    <p className="font-mono text-lg sm:text-xl font-bold tracking-[0.16em] mb-1">
                      {acc.accountNumber}
                    </p>
                    <p className="text-xs opacity-80 mb-4">a.n. {acc.accountHolder}</p>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(acc.accountNumber, `acc-${idx}`)}
                        className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold shadow transition hover:scale-[1.03] cursor-pointer"
                        style={{ backgroundColor: palette.buttonBg, color: palette.buttonText }}
                      >
                        {copiedKey === `acc-${idx}` ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Tersalin
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Salin Rekening
                          </>
                        )}
                      </button>
                      {acc.qrisUrl && (
                        <button
                          type="button"
                          onClick={() => setQrisModal(acc)}
                          className="rounded-full border px-3 py-1.5 text-xs font-medium cursor-pointer"
                          style={{
                            borderColor: giftCardLightText ? 'rgba(255,255,255,0.4)' : palette.border,
                          }}
                        >
                          QRIS
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {invitation.gift.physicalGift?.enabled && invitation.gift.physicalGift?.address && (
                  <div
                    className="rounded-2xl border p-4"
                    style={{ backgroundColor: palette.surfaceAlt, borderColor: palette.border }}
                  >
                    <div className="flex items-center gap-1.5 font-semibold text-xs uppercase tracking-wider mb-1.5" style={{ color: palette.accent }}>
                      <Package className="w-4 h-4" /> Kirim Kado Fisik
                    </div>
                    <p className="text-xs font-semibold">
                      {invitation.gift.physicalGift.recipientName}
                      {invitation.gift.physicalGift.phone ? ` (${invitation.gift.physicalGift.phone})` : ''}
                    </p>
                    <p className="text-xs mt-1 mb-3 leading-relaxed" style={{ color: palette.textMuted }}>
                      {invitation.gift.physicalGift.address}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          `${invitation.gift.physicalGift.recipientName} (${invitation.gift.physicalGift.phone || '-'}) - ${invitation.gift.physicalGift.address}`,
                          'physical-address'
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium cursor-pointer"
                      style={{ borderColor: palette.border, color: palette.accent }}
                    >
                      {copiedKey === 'physical-address' ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Alamat Tersalin
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Salin Alamat
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ================= 8. RSVP & GUESTBOOK WISHES ================= */}
        <section id="sec-rsvp" className="reveal-section px-5 py-10">
          <div
            className={`border p-6 shadow-lg ${cardRadius}`}
            style={{ backgroundColor: palette.surface, borderColor: palette.border }}
          >
            <div className="text-center mb-5">
              <p className="text-[11px] uppercase tracking-[0.28em] mb-1" style={{ color: palette.accent }}>
                Konfirmasi &amp; Doa Restu
              </p>
              <h2 className={`text-3xl mb-1 ${fonts.display}`}>RSVP &amp; Ucapan</h2>
              <ThemeDivider ornament={theme.ornament} color={palette.accent} />
            </div>

            {!isPreview && (
              <form onSubmit={handleRsvpSubmit} className="space-y-3.5 mb-7">
                <input
                  type="text"
                  required
                  value={rsvpName}
                  onChange={(e) => setRsvpName(e.target.value)}
                  placeholder="Nama Lengkap Anda"
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                  style={{
                    backgroundColor: palette.surfaceAlt,
                    borderColor: palette.border,
                    color: palette.text,
                  }}
                />

                <div className="grid grid-cols-2 gap-2.5">
                  <select
                    value={rsvpAttendance}
                    onChange={(e) => setRsvpAttendance(e.target.value)}
                    className="rounded-xl border px-3 py-2.5 text-xs outline-none"
                    style={{
                      backgroundColor: palette.surfaceAlt,
                      borderColor: palette.border,
                      color: palette.text,
                    }}
                  >
                    <option value="hadir">InsyaAllah Hadir</option>
                    <option value="tidak_hadir">Berhalangan Hadir</option>
                    <option value="ragu">Masih Ragu</option>
                  </select>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={rsvpGuestCount}
                    onChange={(e) => setRsvpGuestCount(e.target.value)}
                    className="rounded-xl border px-3 py-2.5 text-xs outline-none"
                    style={{
                      backgroundColor: palette.surfaceAlt,
                      borderColor: palette.border,
                      color: palette.text,
                    }}
                  />
                </div>

                <textarea
                  rows={3}
                  required
                  value={rsvpMessage}
                  onChange={(e) => setRsvpMessage(e.target.value)}
                  placeholder="Tuliskan doa & harapan terbaik Anda..."
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none resize-none"
                  style={{
                    backgroundColor: palette.surfaceAlt,
                    borderColor: palette.border,
                    color: palette.text,
                  }}
                />

                {rsvpError && (
                  <p className="text-xs text-rose-400 bg-rose-500/10 rounded-lg px-3 py-2">{rsvpError}</p>
                )}
                {rsvpSuccess && (
                  <p className="text-xs text-emerald-500 bg-emerald-500/10 rounded-lg px-3 py-2">{rsvpSuccess}</p>
                )}

                <button
                  type="submit"
                  disabled={rsvpSubmitting}
                  className="shimmer-card w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-xs sm:text-sm font-semibold shadow transition hover:opacity-90 disabled:opacity-60 cursor-pointer"
                  style={{ backgroundColor: palette.buttonBg, color: palette.buttonText }}
                >
                  <Send className="w-4 h-4" />
                  {rsvpSubmitting ? 'Mengirim...' : 'Kirim Konfirmasi & Ucapan'}
                </button>
              </form>
            )}

            <div>
              <div className="flex items-center justify-between mb-3 text-[11px] font-semibold uppercase tracking-wider" style={{ color: palette.textMuted }}>
                <span>Ucapan Tamu ({rsvps.length})</span>
                <span className="inline-flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" style={{ color: palette.accent }} />
                  {rsvps.filter((r) => r.attendance === 'hadir').length} Hadir
                </span>
              </div>

              {rsvps.length === 0 ? (
                <p className="text-center text-xs py-5 opacity-70">
                  Jadilah yang pertama memberikan doa restu untuk kedua mempelai.
                </p>
              ) : (
                <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                  {rsvps.map((r) => (
                    <div
                      key={r.id}
                      className="rounded-2xl border p-3.5"
                      style={{ backgroundColor: palette.surfaceAlt, borderColor: palette.border }}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <p className="font-semibold text-xs">{r.name}</p>
                        <span
                          className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                          style={{ backgroundColor: palette.accentSoft, color: palette.accent }}
                        >
                          {r.attendance === 'hadir'
                            ? `Hadir (${r.guestCount || 1})`
                            : r.attendance === 'tidak_hadir'
                            ? 'Berhalangan'
                            : 'Ragu'}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed" style={{ color: palette.textMuted }}>
                        {r.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ================= 9. ROMANTIC CLOSING ================= */}
        <footer className="reveal-section px-6 py-12 text-center">
          <p className="text-xs sm:text-sm leading-relaxed max-w-xs mx-auto mb-5" style={{ color: palette.textMuted }}>
            {invitation.closingText}
          </p>
          {isIvoryWax ? (
            <BaroqueOvalMedallion
              topText="ALL OUR LOVE"
              title={`${invitation.bride?.nickname || ''} & ${invitation.groom?.nickname || ''}`}
              color={palette.accent}
            />
          ) : (
            <>
              <p className="text-[11px] uppercase tracking-[0.28em] mb-2" style={{ color: palette.accent }}>
                Kami Yang Berbahagia
              </p>
              <h3 className={`text-4xl mb-4 ${fonts.script}`}>
                {invitation.bride?.nickname} &amp; {invitation.groom?.nickname}
              </h3>
              <ThemeDivider ornament={theme.ornament} color={palette.accent} />
            </>
          )}
          <p className="text-[10px] opacity-60 mt-6 flex items-center justify-center gap-1">
            <Sparkles className="w-3 h-3" /> Janji Kita Digital Invitation
          </p>
        </footer>
      </div>

      {/* Bottom Floating Navigation Pill */}
      {!isPreview && (
        <nav className="fixed bottom-3 inset-x-0 z-40 flex justify-center px-3 pointer-events-none">
          <div
            className="pointer-events-auto flex items-center gap-1 rounded-full border px-3 py-1.5 shadow-2xl backdrop-blur-lg"
            style={{
              backgroundColor: theme.isDark ? 'rgba(12, 16, 24, 0.9)' : 'rgba(255, 255, 255, 0.94)',
              borderColor: palette.border,
            }}
          >
            {[
              { href: '#sec-home', icon: Heart, label: 'Home' },
              { href: '#sec-couple', icon: Users, label: 'Mempelai' },
              { href: '#sec-event', icon: Calendar, label: 'Acara' },
              { href: '#sec-gallery', icon: ImageIcon, label: 'Galeri' },
              ...(invitation.gift?.enabled ? [{ href: '#sec-gift', icon: Gift, label: 'Gift' }] : []),
              { href: '#sec-rsvp', icon: MessageCircleHeart, label: 'RSVP' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex flex-col items-center gap-0.5 px-2 py-1 rounded-full text-[10px] font-medium transition hover:opacity-80"
                  style={{ color: palette.text }}
                >
                  <Icon className="w-3.5 h-3.5" style={{ color: palette.accent }} />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </nav>
      )}

      {/* Gallery Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/88 flex items-center justify-center p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxPhoto(null)}
            className="absolute top-4 right-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-3xl max-h-[88vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightboxPhoto.url}
              alt={lightboxPhoto.caption || 'Foto'}
              className="max-h-[78vh] w-auto rounded-2xl object-contain shadow-2xl"
            />
            {lightboxPhoto.caption && (
              <p className="mt-3 text-sm text-white/90">{lightboxPhoto.caption}</p>
            )}
          </div>
        </div>
      )}

      {/* QRIS Modal */}
      {qrisModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setQrisModal(null)}
        >
          <div
            className="w-full max-w-sm rounded-3xl p-6 text-center shadow-2xl"
            style={{ backgroundColor: palette.surface, color: palette.text }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold">QRIS {qrisModal.bank}</h4>
              <button type="button" onClick={() => setQrisModal(null)} className="cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={qrisModal.qrisUrl}
              alt="QRIS"
              className="w-full max-h-80 object-contain rounded-xl bg-white p-2"
            />
            <p className="text-xs mt-3 opacity-80">a.n. {qrisModal.accountHolder}</p>
          </div>
        </div>
      )}
    </div>
  );
}
