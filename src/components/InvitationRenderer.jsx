import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar,
  Check,
  Clock,
  Copy,
  Disc3,
  ExternalLink,
  Gift,
  Heart,
  Image as ImageIcon,
  Instagram,
  MailOpen,
  MapPin,
  MessageCircleHeart,
  Music,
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
  FloralEaselQuoteCard,
  ThemeCornerAccent,
  ThemeDivider,
  WatercolorFloralCorner,
} from './ThemeOrnaments';
import SignatureOpeningGate from './OpeningGates';
import JogloHeritageLayout from './JogloHeritageLayout';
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

  const musicRef = useRef(null);

  useEffect(() => {
    if (guestName && !rsvpName) setRsvpName(guestName);
  }, [guestName]);

  useEffect(() => {
    musicRef.current = new BackgroundMusicController();
    return () => {
      musicRef.current?.stop();
    };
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
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 2200);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 2200);
    }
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
      setRsvpSuccess('Terima kasih! Konfirmasi & ucapan Anda telah tersimpan.');
    } catch (err) {
      setRsvpError(err.message || 'Gagal mengirim ucapan.');
    } finally {
      setRsvpSubmitting(false);
    }
  };

  if (!invitation) return null;

  const brideInitial = (invitation.bride?.nickname || 'W').charAt(0).toUpperCase();
  const groomInitial = (invitation.groom?.nickname || 'P').charAt(0).toUpperCase();

  const frameClass =
    theme.frameShape === 'arch'
      ? 'rounded-t-[140px] rounded-b-2xl'
      : theme.frameShape === 'circle'
      ? 'rounded-full aspect-square'
      : theme.frameShape === 'editorial'
      ? 'rounded-none'
      : theme.frameShape === 'sharp'
      ? 'rounded-lg'
      : 'rounded-2xl';

  const cardRadius =
    theme.frameShape === 'editorial'
      ? 'rounded-none'
      : theme.frameShape === 'sharp'
      ? 'rounded-xl'
      : 'rounded-3xl';

  const showAkad = invitation.eventMode === 'akad' || invitation.eventMode === 'both';
  const showResepsi = invitation.eventMode === 'resepsi' || invitation.eventMode === 'both';

  const eventsToRender = [
    ...(showAkad && invitation.akad ? [{ key: 'akad', data: invitation.akad }] : []),
    ...(showResepsi && invitation.resepsi ? [{ key: 'resepsi', data: invitation.resepsi }] : []),
  ];

  // Opening Envelope Cover Gate (Signature Animated Gates for 3 Video-Inspired Themes)
  if (!isOpened) {
    if (theme.openingGate) {
      return (
        <SignatureOpeningGate
          gateType={theme.openingGate}
          invitation={invitation}
          guestName={guestName}
          primaryDate={primaryEvent?.date}
          onComplete={handleOpenInvitation}
        />
      );
    }

    return (
      <div
        className={`relative min-h-screen w-full overflow-hidden flex items-center justify-center p-5 ${fonts.body}`}
        style={{ backgroundColor: palette.pageBg, color: palette.text }}
      >
        {/* Background cover photo */}
        <div className="absolute inset-0">
          <SmartImage
            src={invitation.coverImage}
            alt={invitation.title}
            fallbackText={`${brideInitial} & ${groomInitial}`}
            accentColor={palette.accent}
            bgColor={palette.pageBg}
            className="h-full w-full object-cover scale-105 opacity-45"
          />
          <div className="absolute inset-0" style={{ background: palette.heroOverlay }} />
        </div>

        {/* Ornamental invitation envelope card */}
        <div
          className={`relative z-10 w-full max-w-md border px-7 py-10 text-center shadow-2xl backdrop-blur-md animate-fade-in-up ${cardRadius}`}
          style={{
            backgroundColor: theme.isDark ? 'rgba(15, 15, 20, 0.72)' : 'rgba(255, 255, 255, 0.84)',
            borderColor: palette.border,
          }}
        >
          <ThemeCornerAccent color={palette.accent} position="tl" />
          <ThemeCornerAccent color={palette.accent} position="tr" />
          <ThemeCornerAccent color={palette.accent} position="bl" />
          <ThemeCornerAccent color={palette.accent} position="br" />

          <p
            className="text-xs uppercase tracking-[0.3em] mb-3"
            style={{ color: palette.accent }}
          >
            The Wedding Of
          </p>

          <h1
            className={`text-4xl sm:text-5xl leading-tight mb-2 ${fonts.script}`}
            style={{ color: palette.text }}
          >
            {invitation.bride?.nickname || 'Wanita'} &amp; {invitation.groom?.nickname || 'Pria'}
          </h1>

          <ThemeDivider ornament={theme.ornament} color={palette.accent} />

          <p className="text-sm tracking-widest uppercase mb-6" style={{ color: palette.textMuted }}>
            {formatIndonesianDate(primaryEvent?.date)}
          </p>

          <div
            className="mx-auto mb-7 rounded-2xl border px-5 py-4"
            style={{
              backgroundColor: palette.accentSoft,
              borderColor: palette.border,
            }}
          >
            <p className="text-xs uppercase tracking-widest mb-1" style={{ color: palette.textMuted }}>
              Kepada Yth. Bapak/Ibu/Saudara/i
            </p>
            <p className={`text-xl font-semibold ${fonts.display}`} style={{ color: palette.text }}>
              {guestName || 'Tamu Undangan'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpenInvitation}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer"
            style={{
              backgroundColor: palette.buttonBg,
              color: palette.buttonText,
            }}
          >
            <MailOpen className="w-4 h-4" />
            Buka Undangan
          </button>

          {invitation.music?.enabled && (
            <p className="mt-4 text-[11px] flex items-center justify-center gap-1.5 opacity-75">
              <Music className="w-3.5 h-3.5" />
              Disertai musik latar: {invitation.music.title || 'Romantic Melody'}
            </p>
          )}
        </div>
      </div>
    );
  }

  // Opened Full Wedding Invitation
  const isIvoryWax = invitation.themeId === 'ivory-wax-seal';
  const isRibbonFloral = invitation.themeId === 'ribbon-floral-gate';
  const isJogloDoor = invitation.themeId === 'joglo-heritage-door';

  return (
    <div
      className={`min-h-screen w-full pb-28 ${fonts.body} ${isIvoryWax ? 'linen-texture' : ''}`}
      style={{ backgroundColor: palette.pageBg, color: palette.text }}
    >
      {/* Floating Music Button */}
      {invitation.music?.enabled && !isPreview && (
        <button
          type="button"
          onClick={toggleMusic}
          title={isMusicPlaying ? 'Matikan Musik' : 'Putar Musik'}
          className="fixed top-4 right-4 z-40 flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium shadow-xl backdrop-blur-md transition-transform hover:scale-105 cursor-pointer"
          style={{
            backgroundColor: theme.isDark ? 'rgba(15, 20, 30, 0.85)' : 'rgba(255, 255, 255, 0.9)',
            borderColor: palette.border,
            color: palette.text,
          }}
        >
          <Disc3
            className={`w-4 h-4 ${isMusicPlaying ? 'animate-spin-slow' : ''}`}
            style={{ color: palette.accent }}
          />
          <span className="hidden sm:inline max-w-[140px] truncate">
            {invitation.music.title || 'Musik Latar'}
          </span>
          {isMusicPlaying ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5 opacity-60" />}
        </button>
      )}

      {/* Main Centered Mobile-First Wedding Canvas */}
      <div className="mx-auto max-w-2xl">
        {/* 1. HERO SECTION */}
        <section id="sec-home" className="relative min-h-[82vh] flex flex-col items-center justify-end text-center px-6 pb-14 pt-20 overflow-hidden">
          <div className="absolute inset-0">
            <SmartImage
              src={invitation.coverImage}
              alt={invitation.title}
              fallbackText={`${brideInitial} & ${groomInitial}`}
              accentColor={palette.accent}
              bgColor={palette.pageBg}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0" style={{ background: palette.heroOverlay }} />
          </div>

          <div className="relative z-10 max-w-lg animate-fade-in-up w-full">
            {isRibbonFloral && (
              <>
                <WatercolorFloralCorner position="tl" />
                <WatercolorFloralCorner position="tr" />
              </>
            )}

            {isJogloDoor && (
              <div className="mb-3 flex items-center justify-center gap-4 text-white/85 animate-dove">
                <span className="text-xs tracking-[0.28em] uppercase bg-[#1E5042]/80 border border-[#D8AC45]/60 rounded-full px-4 py-1 text-[#F6E5B2]">
                  ✦ Pendopo Heritage ✦
                </span>
              </div>
            )}

            {!isJogloDoor && (
              <span
                className="inline-block rounded-full border px-4 py-1 text-[11px] uppercase tracking-[0.28em] mb-4 backdrop-blur-sm"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.accentSoft,
                  color: palette.accent,
                }}
              >
                {isIvoryWax ? 'Thank You For Celebrating With Us' : 'We Are Getting Married'}
              </span>
            )}

            <h1 className={`text-5xl sm:text-6xl leading-tight mb-3 ${fonts.script}`} style={{ color: palette.text }}>
              {invitation.bride?.nickname} &amp; {invitation.groom?.nickname}
            </h1>

            <p className="text-sm sm:text-base tracking-[0.22em] uppercase mb-5" style={{ color: palette.textMuted }}>
              {formatShortDate(primaryEvent?.date)}
            </p>

            <ThemeDivider ornament={theme.ornament} color={palette.accent} />

            {/* Countdown Display: Big Days Hero for Ribbon Floral (Video 2), 4-Box Grid for others */}
            {isRibbonFloral ? (
              <div
                className="mt-6 rounded-3xl border px-6 py-6 backdrop-blur-md shadow-sm"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.85)',
                  borderColor: palette.border,
                }}
              >
                <p className="text-[10px] uppercase tracking-[0.3em] mb-1" style={{ color: palette.textMuted }}>
                  Menuju Hari Bahagia
                </p>
                <div className={`text-6xl font-light leading-none ${fonts.display}`} style={{ color: palette.text }}>
                  {countdown.days}
                </div>
                <p className="text-xs uppercase tracking-[0.28em] mt-1 mb-4" style={{ color: palette.accent }}>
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
              <div className="grid grid-cols-4 gap-2.5 sm:gap-3.5 mt-6">
                {[
                  { label: 'Hari', val: countdown.days },
                  { label: 'Jam', val: countdown.hours },
                  { label: 'Menit', val: countdown.minutes },
                  { label: 'Detik', val: countdown.seconds },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border py-3 px-2 backdrop-blur-md"
                    style={{
                      backgroundColor: theme.isDark ? 'rgba(20, 20, 28, 0.72)' : 'rgba(255, 255, 255, 0.82)',
                      borderColor: palette.border,
                    }}
                  >
                    <div className={`text-2xl sm:text-3xl font-bold ${fonts.display}`} style={{ color: palette.accent }}>
                      {String(item.val).padStart(2, '0')}
                    </div>
                    <div className="text-[11px] uppercase tracking-wider mt-0.5" style={{ color: palette.textMuted }}>
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 2. GREETING & QUOTE */}
        <section className="px-5 py-12">
          {isJogloDoor ? (
            <FloralEaselQuoteCard
              greeting={invitation.greeting}
              openingText={invitation.openingText}
              quote={invitation.quote?.text}
              source={invitation.quote?.source}
            />
          ) : (
            <div
              className={`relative overflow-hidden border p-7 sm:p-10 text-center ${cardRadius}`}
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

              <p className={`text-lg sm:text-xl font-semibold mb-3 ${fonts.display}`} style={{ color: palette.accent }}>
                {invitation.greeting || "Assalamu'alaikum Wr. Wb."}
              </p>
              <p className="text-sm sm:text-base leading-relaxed mb-6" style={{ color: palette.textMuted }}>
                {invitation.openingText}
              </p>

              {invitation.quote?.text && (
                <div
                  className="rounded-2xl border px-5 py-5 italic"
                  style={{
                    backgroundColor: palette.surfaceAlt,
                    borderColor: palette.border,
                  }}
                >
                  <p className="text-sm sm:text-base leading-relaxed">“{invitation.quote.text}”</p>
                  {invitation.quote.source && (
                    <p className="mt-2.5 text-xs font-semibold not-italic tracking-wider uppercase" style={{ color: palette.accent }}>
                      — {invitation.quote.source}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </section>

        {/* 3. COUPLE PROFILES (WANITA & PRIA) */}
        <section id="sec-couple" className="px-5 py-10 text-center">
          <p className="text-xs uppercase tracking-[0.26em] mb-1" style={{ color: palette.accent }}>
            Mempelai Berbahagia
          </p>
          <h2 className={`text-3xl sm:text-4xl mb-2 ${fonts.display}`}>Bride &amp; Groom</h2>
          <ThemeDivider ornament={theme.ornament} color={palette.accent} />

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
            {/* Bride Card */}
            <div
              className={`border p-6 flex flex-col items-center ${cardRadius}`}
              style={{ backgroundColor: palette.surface, borderColor: palette.border }}
            >
              <div
                className={`w-44 h-52 overflow-hidden border-2 mb-5 shadow-md ${frameClass}`}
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
              <span className="text-[11px] uppercase tracking-[0.2em] mb-1" style={{ color: palette.accent }}>
                Mempelai Wanita
              </span>
              <h3 className={`text-3xl mb-1 ${fonts.script}`}>{invitation.bride?.nickname}</h3>
              <p className={`text-base font-semibold mb-2 ${fonts.display}`}>
                {invitation.bride?.fullName}
              </p>
              <p className="text-xs sm:text-sm leading-relaxed mb-4" style={{ color: palette.textMuted }}>
                {invitation.bride?.parents}
              </p>
              {invitation.bride?.instagram && (
                <a
                  href={`https://instagram.com/${invitation.bride.instagram.replace(/^@/, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs transition hover:opacity-80"
                  style={{ borderColor: palette.border, color: palette.accent }}
                >
                  <Instagram className="w-3.5 h-3.5" />
                  {invitation.bride.instagram}
                </a>
              )}
            </div>

            {/* Groom Card */}
            <div
              className={`border p-6 flex flex-col items-center ${cardRadius}`}
              style={{ backgroundColor: palette.surface, borderColor: palette.border }}
            >
              <div
                className={`w-44 h-52 overflow-hidden border-2 mb-5 shadow-md ${frameClass}`}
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
              <span className="text-[11px] uppercase tracking-[0.2em] mb-1" style={{ color: palette.accent }}>
                Mempelai Pria
              </span>
              <h3 className={`text-3xl mb-1 ${fonts.script}`}>{invitation.groom?.nickname}</h3>
              <p className={`text-base font-semibold mb-2 ${fonts.display}`}>
                {invitation.groom?.fullName}
              </p>
              <p className="text-xs sm:text-sm leading-relaxed mb-4" style={{ color: palette.textMuted }}>
                {invitation.groom?.parents}
              </p>
              {invitation.groom?.instagram && (
                <a
                  href={`https://instagram.com/${invitation.groom.instagram.replace(/^@/, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs transition hover:opacity-80"
                  style={{ borderColor: palette.border, color: palette.accent }}
                >
                  <Instagram className="w-3.5 h-3.5" />
                  {invitation.groom.instagram}
                </a>
              )}
            </div>
          </div>
        </section>

        {/* 4. EVENT DETAILS (AKAD / RESEPSI / BOTH) */}
        <section id="sec-event" className="px-5 py-10 text-center">
          <p className="text-xs uppercase tracking-[0.26em] mb-1" style={{ color: palette.accent }}>
            Rangkaian Acara
          </p>
          <h2 className={`text-3xl sm:text-4xl mb-2 ${fonts.display}`}>Save The Date</h2>
          <ThemeDivider ornament={theme.ornament} color={palette.accent} />

          <div className="mt-7 space-y-6">
            {eventsToRender.map(({ key, data }) => {
              const embedUrl = buildGoogleMapsEmbedUrl(data);
              const isMapVisible = openMapKey === key;
              return (
                <div
                  key={key}
                  className={`relative border p-7 text-center shadow-sm ${cardRadius}`}
                  style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                >
                  <ThemeCornerAccent color={palette.accent} position="tl" />
                  <ThemeCornerAccent color={palette.accent} position="tr" />

                  <h3 className={`text-2xl sm:text-3xl font-semibold mb-4 ${fonts.display}`} style={{ color: palette.accent }}>
                    {data.title || (key === 'akad' ? 'Akad Nikah' : 'Resepsi Pernikahan')}
                  </h3>

                  <div className="space-y-2.5 text-sm sm:text-base mb-5">
                    <div className="flex items-center justify-center gap-2 font-medium">
                      <Calendar className="w-4 h-4 shrink-0" style={{ color: palette.accent }} />
                      <span>{formatIndonesianDate(data.date)}</span>
                    </div>
                    <div className="flex items-center justify-center gap-2" style={{ color: palette.textMuted }}>
                      <Clock className="w-4 h-4 shrink-0" style={{ color: palette.accent }} />
                      <span>{formatEventTime(data)}</span>
                    </div>
                  </div>

                  <div
                    className="rounded-2xl border p-4 mb-5"
                    style={{ backgroundColor: palette.surfaceAlt, borderColor: palette.border }}
                  >
                    <div className="flex items-center justify-center gap-1.5 font-semibold mb-1">
                      <MapPin className="w-4 h-4 shrink-0" style={{ color: palette.accent }} />
                      <span>{data.venueName || 'Lokasi Acara'}</span>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: palette.textMuted }}>
                      {data.address}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    {data.gmapsUrl && (
                      <a
                        href={data.gmapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold shadow transition hover:opacity-90"
                        style={{ backgroundColor: palette.buttonBg, color: palette.buttonText }}
                      >
                        <MapPin className="w-4 h-4" />
                        Buka Google Maps
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {embedUrl && (
                      <button
                        type="button"
                        onClick={() => setOpenMapKey(isMapVisible ? '' : key)}
                        className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs sm:text-sm font-medium transition hover:opacity-85 cursor-pointer"
                        style={{ borderColor: palette.border, color: palette.text }}
                      >
                        {isMapVisible ? 'Sembunyikan Peta' : 'Lihat Peta'}
                      </button>
                    )}

                    <a
                      href={buildGoogleCalendarUrl(invitation, data)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs sm:text-sm font-medium transition hover:opacity-85"
                      style={{ borderColor: palette.border, color: palette.accent }}
                    >
                      <Calendar className="w-4 h-4" />
                      Simpan Kalender
                    </a>
                  </div>

                  {isMapVisible && embedUrl && (
                    <div className="mt-5 overflow-hidden rounded-2xl border" style={{ borderColor: palette.border }}>
                      <iframe
                        title={`Peta ${data.venueName}`}
                        src={embedUrl}
                        className="w-full h-60 border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Optional Live Stream */}
            {invitation.liveStream?.enabled && invitation.liveStream?.url && (
              <div
                className={`border p-6 text-center ${cardRadius}`}
                style={{ backgroundColor: palette.surface, borderColor: palette.border }}
              >
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest mb-2" style={{ color: palette.accent }}>
                  <Radio className="w-4 h-4" />
                  Live Streaming
                </div>
                <p className="text-sm mb-4" style={{ color: palette.textMuted }}>
                  Bagi tamu yang berhalangan hadir langsung, dapat menyaksikan siaran langsung melalui {invitation.liveStream.platform || 'YouTube Live'}.
                </p>
                <a
                  href={invitation.liveStream.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold"
                  style={{ backgroundColor: palette.buttonBg, color: palette.buttonText }}
                >
                  Tonton Live Streaming
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </section>

        {/* 5. LOVE STORY / STORYBOARD */}
        {Array.isArray(invitation.story) && invitation.story.length > 0 && (
          <section id="sec-story" className="px-5 py-10">
            <div className="text-center mb-8">
              <p className="text-xs uppercase tracking-[0.26em] mb-1" style={{ color: palette.accent }}>
                Perjalanan Cinta
              </p>
              <h2 className={`text-3xl sm:text-4xl mb-2 ${fonts.display}`}>Our Love Story</h2>
              <ThemeDivider ornament={theme.ornament} color={palette.accent} />
            </div>

            <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-2.5 sm:before:left-3 before:top-2 before:bottom-2 before:w-[2px]" style={{ '--tw-border-opacity': 1 }}>
              <div
                className="pointer-events-none absolute left-2.5 sm:left-3 top-2 bottom-2 w-[2px] opacity-35"
                style={{ backgroundColor: palette.accent }}
              />
              {invitation.story.map((item, index) => (
                <div
                  key={item.id || index}
                  className={`relative border p-5 sm:p-6 ${cardRadius}`}
                  style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                >
                  <span
                    className="absolute -left-[25px] sm:-left-[29px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2"
                    style={{ backgroundColor: palette.pageBg, borderColor: palette.accent }}
                  >
                    <Heart className="w-2.5 h-2.5" style={{ color: palette.accent }} fill={palette.accent} />
                  </span>

                  <div className="flex flex-col sm:flex-row gap-4 items-start">
                    {item.photo && (
                      <div className="w-full sm:w-28 h-40 sm:h-28 shrink-0 overflow-hidden rounded-xl border" style={{ borderColor: palette.border }}>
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
                    <div className="flex-1">
                      {item.year && (
                        <span
                          className="inline-block rounded-full px-3 py-0.5 text-[11px] font-semibold tracking-wider mb-1.5"
                          style={{ backgroundColor: palette.accentSoft, color: palette.accent }}
                        >
                          {item.year}
                        </span>
                      )}
                      <h3 className={`text-xl font-semibold mb-1.5 ${fonts.display}`}>{item.title}</h3>
                      <p className="text-sm leading-relaxed" style={{ color: palette.textMuted }}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 6. PHOTO GALLERY */}
        {Array.isArray(invitation.gallery) && invitation.gallery.length > 0 && (
          <section id="sec-gallery" className="px-5 py-10">
            <div className="text-center mb-7">
              <p className="text-xs uppercase tracking-[0.26em] mb-1" style={{ color: palette.accent }}>
                Galeri Momen
              </p>
              <h2 className={`text-3xl sm:text-4xl mb-2 ${fonts.display}`}>Prewedding Gallery</h2>
              <ThemeDivider ornament={theme.ornament} color={palette.accent} />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {invitation.gallery.map((photo, idx) => (
                <button
                  type="button"
                  key={photo.id || idx}
                  onClick={() => setLightboxPhoto(photo)}
                  className="group relative aspect-[3/4] overflow-hidden rounded-2xl border focus:outline-none cursor-pointer"
                  style={{ borderColor: palette.border }}
                >
                  <SmartImage
                    src={photo.url}
                    alt={photo.caption || `Foto ${idx + 1}`}
                    fallbackText={`${idx + 1}`}
                    accentColor={palette.accent}
                    bgColor={palette.surfaceAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {photo.caption && (
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2.5 text-left opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-[11px] text-white truncate">{photo.caption}</p>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* 7. WEDDING GIFT / AMPLOP DIGITAL */}
        {invitation.gift?.enabled && (
          <section id="sec-gift" className="px-5 py-10">
            <div
              className={`border p-6 sm:p-8 text-center ${cardRadius}`}
              style={{ backgroundColor: palette.surface, borderColor: palette.border }}
            >
              <div
                className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full"
                style={{ backgroundColor: palette.accentSoft, color: palette.accent }}
              >
                <Gift className="w-6 h-6" />
              </div>
              <h2 className={`text-3xl mb-2 ${fonts.display}`}>Wedding Gift</h2>
              <p className="text-sm leading-relaxed max-w-md mx-auto mb-6" style={{ color: palette.textMuted }}>
                {invitation.gift.introText}
              </p>

              <div className="space-y-3.5 text-left">
                {(invitation.gift.accounts || []).map((acc, idx) => (
                  <div
                    key={acc.id || idx}
                    className="rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    style={{ backgroundColor: palette.surfaceAlt, borderColor: palette.border }}
                  >
                    <div>
                      <span
                        className="inline-block rounded-md px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider mb-1.5"
                        style={{ backgroundColor: palette.accentSoft, color: palette.accent }}
                      >
                        {acc.bank}
                      </span>
                      <p className="text-lg sm:text-xl font-bold tracking-wider font-mono">
                        {acc.accountNumber}
                      </p>
                      <p className="text-xs sm:text-sm" style={{ color: palette.textMuted }}>
                        a.n. {acc.accountHolder}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(acc.accountNumber, `acc-${idx}`)}
                        className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer"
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
                          className="inline-flex items-center gap-1 rounded-full border px-3 py-2 text-xs font-medium cursor-pointer"
                          style={{ borderColor: palette.border, color: palette.accent }}
                        >
                          QRIS
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {invitation.gift.physicalGift?.enabled && invitation.gift.physicalGift?.address && (
                  <div
                    className="rounded-2xl border p-4 sm:p-5"
                    style={{ backgroundColor: palette.surfaceAlt, borderColor: palette.border }}
                  >
                    <div className="flex items-center gap-2 font-semibold text-sm mb-1.5" style={{ color: palette.accent }}>
                      <Package className="w-4 h-4" />
                      Kirim Kado Fisik
                    </div>
                    <p className="text-sm font-medium">
                      Penerima: {invitation.gift.physicalGift.recipientName}
                      {invitation.gift.physicalGift.phone ? ` (${invitation.gift.physicalGift.phone})` : ''}
                    </p>
                    <p className="text-xs sm:text-sm mt-1 mb-3" style={{ color: palette.textMuted }}>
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

        {/* 8. RSVP & GUESTBOOK WISHES */}
        <section id="sec-rsvp" className="px-5 py-10">
          <div
            className={`border p-6 sm:p-8 ${cardRadius}`}
            style={{ backgroundColor: palette.surface, borderColor: palette.border }}
          >
            <div className="text-center mb-6">
              <p className="text-xs uppercase tracking-[0.26em] mb-1" style={{ color: palette.accent }}>
                Konfirmasi &amp; Doa Restu
              </p>
              <h2 className={`text-3xl mb-1 ${fonts.display}`}>RSVP &amp; Ucapan</h2>
              <ThemeDivider ornament={theme.ornament} color={palette.accent} />
            </div>

            {!isPreview && (
              <form onSubmit={handleRsvpSubmit} className="space-y-4 mb-8">
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: palette.textMuted }}>
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    required
                    value={rsvpName}
                    onChange={(e) => setRsvpName(e.target.value)}
                    placeholder="Contoh: Budi Santoso & Keluarga"
                    className="w-full rounded-xl border px-4 py-2.5 text-sm outline-none focus:ring-2"
                    style={{
                      backgroundColor: palette.surfaceAlt,
                      borderColor: palette.border,
                      color: palette.text,
                    }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: palette.textMuted }}>
                      Konfirmasi Kehadiran
                    </label>
                    <select
                      value={rsvpAttendance}
                      onChange={(e) => setRsvpAttendance(e.target.value)}
                      className="w-full rounded-xl border px-4 py-2.5 text-sm outline-none"
                      style={{
                        backgroundColor: palette.surfaceAlt,
                        borderColor: palette.border,
                        color: palette.text,
                      }}
                    >
                      <option value="hadir">InsyaAllah Hadir</option>
                      <option value="tidak_hadir">Maaf, Belum Bisa Hadir</option>
                      <option value="ragu">Masih Ragu</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: palette.textMuted }}>
                      Jumlah Tamu
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={rsvpGuestCount}
                      onChange={(e) => setRsvpGuestCount(e.target.value)}
                      className="w-full rounded-xl border px-4 py-2.5 text-sm outline-none"
                      style={{
                        backgroundColor: palette.surfaceAlt,
                        borderColor: palette.border,
                        color: palette.text,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: palette.textMuted }}>
                    Ucapan &amp; Doa untuk Mempelai
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={rsvpMessage}
                    onChange={(e) => setRsvpMessage(e.target.value)}
                    placeholder="Tuliskan doa dan harapan terbaik Anda..."
                    className="w-full rounded-xl border px-4 py-2.5 text-sm outline-none resize-none"
                    style={{
                      backgroundColor: palette.surfaceAlt,
                      borderColor: palette.border,
                      color: palette.text,
                    }}
                  />
                </div>

                {rsvpError && (
                  <p className="text-xs text-rose-400 bg-rose-500/10 rounded-lg px-3 py-2">{rsvpError}</p>
                )}
                {rsvpSuccess && (
                  <p className="text-xs text-emerald-500 bg-emerald-500/10 rounded-lg px-3 py-2">{rsvpSuccess}</p>
                )}

                <button
                  type="submit"
                  disabled={rsvpSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold shadow transition hover:opacity-90 disabled:opacity-60 cursor-pointer"
                  style={{ backgroundColor: palette.buttonBg, color: palette.buttonText }}
                >
                  <Send className="w-4 h-4" />
                  {rsvpSubmitting ? 'Mengirim...' : 'Kirim Konfirmasi & Ucapan'}
                </button>
              </form>
            )}

            {/* Wishes Wall */}
            <div>
              <div className="flex items-center justify-between mb-3 text-xs font-semibold uppercase tracking-wider" style={{ color: palette.textMuted }}>
                <span>Ucapan Tamu ({rsvps.length})</span>
                <span className="inline-flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" style={{ color: palette.accent }} />
                  {rsvps.filter((r) => r.attendance === 'hadir').length} Hadir
                </span>
              </div>

              {rsvps.length === 0 ? (
                <p className="text-center text-sm py-6 opacity-70">
                  Jadilah yang pertama memberikan doa restu untuk kedua mempelai.
                </p>
              ) : (
                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                  {rsvps.map((r) => (
                    <div
                      key={r.id}
                      className="rounded-2xl border p-4"
                      style={{ backgroundColor: palette.surfaceAlt, borderColor: palette.border }}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <p className="font-semibold text-sm">{r.name}</p>
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase"
                          style={{ backgroundColor: palette.accentSoft, color: palette.accent }}
                        >
                          {r.attendance === 'hadir'
                            ? `Hadir (${r.guestCount || 1})`
                            : r.attendance === 'tidak_hadir'
                            ? 'Berhalangan'
                            : 'Masih Ragu'}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed" style={{ color: palette.textMuted }}>
                        {r.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 9. CLOSING */}
        <footer className="px-6 py-12 text-center">
          <p className="text-sm leading-relaxed max-w-md mx-auto mb-5" style={{ color: palette.textMuted }}>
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
              <p className="text-xs uppercase tracking-[0.25em] mb-2" style={{ color: palette.accent }}>
                Kami Yang Berbahagia
              </p>
              <h3 className={`text-4xl mb-4 ${fonts.script}`}>
                {invitation.bride?.nickname} &amp; {invitation.groom?.nickname}
              </h3>
              <ThemeDivider ornament={theme.ornament} color={palette.accent} />
            </>
          )}
          <p className="text-[11px] opacity-60 mt-6 flex items-center justify-center gap-1">
            <Sparkles className="w-3 h-3" /> Dibuat dengan Janji Kita Digital Invitation
          </p>
        </footer>
      </div>

      {/* Bottom Floating Navigation Bar */}
      {!isPreview && (
        <nav className="fixed bottom-3 inset-x-0 z-40 flex justify-center px-3 pointer-events-none">
          <div
            className="pointer-events-auto flex items-center gap-1 sm:gap-2 rounded-full border px-3 py-2 shadow-2xl backdrop-blur-lg"
            style={{
              backgroundColor: theme.isDark ? 'rgba(15, 20, 30, 0.88)' : 'rgba(255, 255, 255, 0.92)',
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
                  className="flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-full text-[10px] font-medium transition hover:opacity-80"
                  style={{ color: palette.text }}
                >
                  <Icon className="w-4 h-4" style={{ color: palette.accent }} />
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
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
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
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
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
