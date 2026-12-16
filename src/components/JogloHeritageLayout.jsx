import React, { useEffect, useRef, useState } from 'react';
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
import SmartImage from './SmartImage';
import AmbientParticles from './AmbientParticles';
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

function GununganGoldEmblem({ className = 'w-20 h-24' }) {
  return (
    <svg viewBox="0 0 120 150" className={className} fill="none">
      <path
        d="M60 6 C40 36 16 68 16 112 C16 130 34 142 60 142 C86 142 104 130 104 112 C104 68 80 36 60 6 Z"
        fill="#10291F"
        stroke="#D4AF37"
        strokeWidth="3.2"
      />
      <path
        d="M60 22 C45 48 28 74 28 110 C28 124 42 132 60 132 C78 132 92 124 92 110 C92 74 75 48 60 22 Z"
        stroke="#F3E5AB"
        strokeWidth="1.4"
      />
      <path
        d="M60 24 V130 M38 92 C48 82 72 82 82 92 M44 70 C52 63 68 63 76 70 M40 112 H80 M48 112 V128 M72 112 V128 M60 112 V128"
        stroke="#D4AF37"
        strokeWidth="2"
      />
      <circle cx="60" cy="52" r="4" fill="#F3E5AB" />
    </svg>
  );
}

export default function JogloHeritageLayout({
  invitation,
  rsvps = [],
  guestName = '',
  onSubmitRsvp,
  isPreview = false,
}) {
  const [doorOpen, setDoorOpen] = useState(isPreview);
  const [doorHidden, setDoorHidden] = useState(isPreview);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [copiedKey, setCopiedKey] = useState('');
  const [openMapKey, setOpenMapKey] = useState('');
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const [qrisModal, setQrisModal] = useState(null);

  // RSVP form
  const [rsvpName, setRsvpName] = useState(guestName || '');
  const [rsvpAttendance, setRsvpAttendance] = useState('hadir');
  const [rsvpGuestCount, setRsvpGuestCount] = useState(1);
  const [rsvpMessage, setRsvpMessage] = useState('');
  const [rsvpSubmitting, setRsvpSubmitting] = useState(false);
  const [rsvpSuccess, setRsvpSuccess] = useState('');
  const [rsvpError, setRsvpError] = useState('');

  const wrapperRef = useRef(null);
  const musicRef = useRef(null);

  useEffect(() => {
    if (guestName && !rsvpName) setRsvpName(guestName);
  }, [guestName]);

  useEffect(() => {
    musicRef.current = new BackgroundMusicController();
    return () => musicRef.current?.stop();
  }, []);

  // Lock page scroll until door is opened (non-preview mode)
  useEffect(() => {
    if (isPreview) return;
    document.body.style.overflowY = doorOpen ? 'auto' : 'hidden';
    return () => {
      document.body.style.overflowY = 'auto';
    };
  }, [doorOpen, isPreview]);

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

  // Scroll-triggered fade-in sections (matches reference HTML IntersectionObserver)
  useEffect(() => {
    const root = wrapperRef.current;
    if (!root) return;
    const sections = root.querySelectorAll('[data-joglo-sec]');
    if (isPreview || typeof IntersectionObserver === 'undefined') {
      sections.forEach((s) => s.classList.add('opacity-100', 'translate-y-0'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0', 'translate-y-7');
            entry.target.classList.add('opacity-100', 'translate-y-0');
          }
        });
      },
      { threshold: 0.14 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [doorOpen, isPreview]);

  const handleOpenDoor = async () => {
    if (doorOpen) return;
    setDoorOpen(true);
    setTimeout(() => setDoorHidden(true), 1350);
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

  const showAkad = invitation.eventMode === 'akad' || invitation.eventMode === 'both';
  const showResepsi = invitation.eventMode === 'resepsi' || invitation.eventMode === 'both';
  const eventsToRender = [
    ...(showAkad && invitation.akad ? [{ key: 'akad', data: invitation.akad }] : []),
    ...(showResepsi && invitation.resepsi ? [{ key: 'resepsi', data: invitation.resepsi }] : []),
  ];

  const brideInitial = (invitation.bride?.nickname || 'I').charAt(0).toUpperCase();
  const groomInitial = (invitation.groom?.nickname || 'E').charAt(0).toUpperCase();

  const secBase =
    'relative px-6 py-16 flex flex-col items-center justify-center text-center transition-all duration-900 ease-out ' +
    (isPreview ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7');

  return (
    <div className="min-h-screen w-full bg-[#111111] text-white font-poppins flex justify-center overflow-x-hidden">
      {!isPreview && <AmbientParticles type="gold-dust" color="#D4AF37" />}
      {/* 9:16 Mobile Stage Wrapper matching reference max-width: 430px */}
      <div
        ref={wrapperRef}
        className="relative w-full max-w-[430px] min-h-screen overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.75)] pb-24"
        style={{ backgroundColor: '#16382b' }}
      >
        {/* ================= 1. COVER PINTU JAWA (TWIN SLIDING DOORS) ================= */}
        {!doorHidden && (
          <div
            className="fixed inset-0 max-w-[430px] mx-auto z-50 flex transition-all duration-[1200ms] ease-out"
            style={{
              backgroundColor: '#16382b',
              opacity: doorOpen ? 0 : 1,
              pointerEvents: doorOpen ? 'none' : 'auto',
            }}
          >
            {/* Left Emerald Door Panel */}
            <div
              className="w-1/2 h-full relative border-4 border-[#d4af37] border-r-2"
              style={{
                background: 'linear-gradient(135deg, #234f3d, #16382b)',
                transition: 'transform 1.4s cubic-bezier(0.77, 0, 0.175, 1)',
                transform: doorOpen ? 'translateX(-100%)' : 'translateX(0%)',
              }}
            >
              {/* Subtle Javanese carved wooden panels */}
              <div className="absolute inset-4 border border-[#d4af37]/30 rounded-sm pointer-events-none flex flex-col justify-between p-3">
                <div className="h-[42%] border border-[#d4af37]/25 bg-[#10291f]/30 rounded-sm" />
                <div className="h-[42%] border border-[#d4af37]/25 bg-[#10291f]/30 rounded-sm" />
              </div>
              {/* Brass Handle */}
              <div className="absolute right-3 top-1/2 -translate-y-1/2 w-2 h-14 rounded-full bg-gradient-to-b from-[#f3e5ab] to-[#b58b25] shadow-md" />
            </div>

            {/* Right Emerald Door Panel */}
            <div
              className="w-1/2 h-full relative border-4 border-[#d4af37] border-l-2"
              style={{
                background: 'linear-gradient(225deg, #234f3d, #16382b)',
                transition: 'transform 1.4s cubic-bezier(0.77, 0, 0.175, 1)',
                transform: doorOpen ? 'translateX(100%)' : 'translateX(0%)',
              }}
            >
              <div className="absolute inset-4 border border-[#d4af37]/30 rounded-sm pointer-events-none flex flex-col justify-between p-3">
                <div className="h-[42%] border border-[#d4af37]/25 bg-[#10291f]/30 rounded-sm" />
                <div className="h-[42%] border border-[#d4af37]/25 bg-[#10291f]/30 rounded-sm" />
              </div>
              <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-14 rounded-full bg-gradient-to-b from-[#f3e5ab] to-[#b58b25] shadow-md" />
            </div>

            {/* Center Emblem, Couple Name, Guest & Open Button */}
            <div
              className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-8 transition-opacity duration-500"
              style={{ opacity: doorOpen ? 0 : 1 }}
            >
              <div className="rounded-3xl bg-[#10291f]/80 backdrop-blur-md border border-[#d4af37]/60 px-7 py-8 shadow-[0_20px_50px_rgba(0,0,0,0.55)] w-full max-w-[320px]">
                <div className="flex justify-center mb-3 drop-shadow-[0_6px_14px_rgba(0,0,0,0.5)]">
                  <GununganGoldEmblem className="w-20 h-24" />
                </div>

                <h2 className="font-cinzel-dec text-2xl font-bold text-[#f3e5ab] tracking-wide">
                  {invitation.bride?.nickname} &amp; {invitation.groom?.nickname}
                </h2>
                <p className="text-xs uppercase tracking-[0.25em] text-[#e2e8f0]/85 mt-1.5">
                  Undangan Pernikahan
                </p>

                <div className="mt-5 rounded-xl border border-[#d4af37]/40 bg-[#16382b]/75 px-4 py-3">
                  <p className="text-[10px] uppercase tracking-widest text-[#f3e5ab]/80">
                    Kepada Yth. Bapak/Ibu/Saudara/i
                  </p>
                  <p className="text-base font-semibold text-white mt-0.5">
                    {guestName || 'Tamu Undangan'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleOpenDoor}
                  className="mt-5 w-full rounded-full bg-[#d4af37] hover:bg-[#e5c24f] text-[#16382b] font-semibold text-sm py-3 px-6 shadow-[0_4px_18px_rgba(212,175,55,0.45)] transition-transform hover:scale-[1.03] active:scale-95 cursor-pointer"
                >
                  Buka Undangan
                </button>

                {invitation.music?.enabled && (
                  <p className="mt-3 text-[11px] text-[#f3e5ab]/75 flex items-center justify-center gap-1.5">
                    <Music className="w-3.5 h-3.5" />
                    {invitation.music.title || 'Gamelan Pendopo Jawa'}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Floating Music Disc Control */}
        {invitation.music?.enabled && !isPreview && doorOpen && (
          <button
            type="button"
            onClick={toggleMusic}
            title={isMusicPlaying ? 'Matikan Musik' : 'Putar Musik'}
            className="fixed top-4 right-4 z-40 flex items-center gap-1.5 rounded-full border border-[#d4af37]/60 bg-[#16382b]/90 px-3 py-2 text-xs font-medium text-[#f3e5ab] shadow-xl backdrop-blur-md cursor-pointer hover:scale-105 transition"
          >
            <Disc3 className={`w-4 h-4 text-[#d4af37] ${isMusicPlaying ? 'animate-spin-slow' : ''}`} />
            {isMusicPlaying ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5 opacity-60" />}
          </button>
        )}

        {/* ================= 2. HERO / SAVE THE DATE ================= */}
        <section
          id="sec-home"
          data-joglo-sec
          className="relative min-h-screen px-6 py-16 flex flex-col items-center justify-center text-center overflow-hidden"
        >
          {/* Background Pendopo / Cover Image */}
          <div className="absolute inset-0">
            <SmartImage
              src={invitation.coverImage}
              alt={invitation.title}
              fallbackText={`${brideInitial} & ${groomInitial}`}
              accentColor="#d4af37"
              bgColor="#16382b"
              className="h-full w-full object-cover animate-ken-burns"
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(180deg, rgba(22,56,43,0.45) 0%, rgba(22,56,43,0.82) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 w-full flex flex-col items-center">
            <GununganGoldEmblem className="w-14 h-16 mb-3 opacity-90" />

            <h1 className="font-script text-6xl text-white leading-[1.08] drop-shadow-[0_4px_14px_rgba(0,0,0,0.55)]">
              Save the
              <br />
              Date
            </h1>

            <p className="tracking-[4px] font-semibold text-base text-white mt-4 mb-2">
              {formatShortDate(primaryEvent?.date)}
            </p>

            <h2 className="font-cinzel-dec text-3xl text-[#f3e5ab] drop-shadow-[0_3px_10px_rgba(0,0,0,0.6)]">
              {invitation.bride?.nickname} &amp; {invitation.groom?.nickname}
            </h2>

            {/* Compact Emerald-Gold Countdown */}
            <div className="grid grid-cols-4 gap-2 w-full max-w-[330px] mt-7">
              {[
                { label: 'Hari', val: countdown.days },
                { label: 'Jam', val: countdown.hours },
                { label: 'Menit', val: countdown.minutes },
                { label: 'Detik', val: countdown.seconds },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#d4af37]/50 bg-[#16382b]/70 backdrop-blur-md py-2.5 px-1"
                >
                  <div className="font-cinzel-dec text-xl font-bold text-[#f3e5ab]">
                    {String(item.val).padStart(2, '0')}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-200 mt-0.5">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-10 text-xs text-white/80 tracking-widest animate-bounce">
              ↓ Gulir ke bawah ↓
            </p>
          </div>
        </section>

        {/* ================= 3. MEMPELAI WANITA ================= */}
        <section
          id="sec-couple"
          data-joglo-sec
          className={`${secBase} min-h-[78vh] border-t-2 border-[#d4af37]`}
          style={{ background: 'linear-gradient(180deg, #1b3b2e, #10251c)' }}
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#d4af37] mb-5">
            Mempelai Wanita
          </p>
          <div className="w-40 h-40 rounded-full border-4 border-[#d4af37] bg-[#2c5242] overflow-hidden shadow-[0_10px_25px_rgba(0,0,0,0.5)] mb-6">
            <SmartImage
              src={invitation.bride?.photo}
              alt={invitation.bride?.fullName}
              fallbackText={brideInitial}
              accentColor="#f3e5ab"
              bgColor="#234f3d"
              className="h-full w-full object-cover"
            />
          </div>
          <h2 className="font-cinzel-dec text-2xl sm:text-[1.7rem] text-[#f3e5ab] mb-2 leading-snug">
            {invitation.bride?.fullName || invitation.bride?.nickname}
          </h2>
          <p className="text-sm text-slate-200 leading-relaxed max-w-[300px]">
            {invitation.bride?.parents}
          </p>
          {invitation.bride?.instagram && (
            <a
              href={`https://instagram.com/${invitation.bride.instagram.replace(/^@/, '')}`}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/55 bg-[#d4af37]/10 px-4 py-1.5 text-xs text-[#f3e5ab] hover:bg-[#d4af37]/20 transition"
            >
              <Instagram className="w-3.5 h-3.5" />
              {invitation.bride.instagram}
            </a>
          )}
        </section>

        {/* ================= 4. MEMPELAI PRIA ================= */}
        <section
          data-joglo-sec
          className={`${secBase} min-h-[78vh] border-t-2 border-[#d4af37]`}
          style={{ background: 'linear-gradient(180deg, #1b3b2e, #10251c)' }}
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#d4af37] mb-5">
            Mempelai Pria
          </p>
          <div className="w-40 h-40 rounded-full border-4 border-[#d4af37] bg-[#2c5242] overflow-hidden shadow-[0_10px_25px_rgba(0,0,0,0.5)] mb-6">
            <SmartImage
              src={invitation.groom?.photo}
              alt={invitation.groom?.fullName}
              fallbackText={groomInitial}
              accentColor="#f3e5ab"
              bgColor="#234f3d"
              className="h-full w-full object-cover"
            />
          </div>
          <h2 className="font-cinzel-dec text-2xl sm:text-[1.7rem] text-[#f3e5ab] mb-2 leading-snug">
            {invitation.groom?.fullName || invitation.groom?.nickname}
          </h2>
          <p className="text-sm text-slate-200 leading-relaxed max-w-[300px]">
            {invitation.groom?.parents}
          </p>
          {invitation.groom?.instagram && (
            <a
              href={`https://instagram.com/${invitation.groom.instagram.replace(/^@/, '')}`}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/55 bg-[#d4af37]/10 px-4 py-1.5 text-xs text-[#f3e5ab] hover:bg-[#d4af37]/20 transition"
            >
              <Instagram className="w-3.5 h-3.5" />
              {invitation.groom.instagram}
            </a>
          )}
        </section>

        {/* ================= 5 & 6. AKAD NIKAH & RESEPSI ================= */}
        <div id="sec-event">
          {eventsToRender.map(({ key, data }) => {
            const embedUrl = buildGoogleMapsEmbedUrl(data);
            const isMapVisible = openMapKey === key;
            return (
              <section
                key={key}
                data-joglo-sec
                className={`${secBase} min-h-[78vh] border-t-2 border-[#d4af37]`}
                style={{
                  background: 'linear-gradient(180deg, rgba(40,26,15,0.92), rgba(22,56,43,0.96))',
                }}
              >
                <div className="w-full rounded-2xl border border-[#d4af37]/55 bg-white/[0.08] backdrop-blur-md px-5 py-8 shadow-xl">
                  <h2 className="font-cinzel-dec text-3xl text-[#f3e5ab] drop-shadow-[0_3px_10px_rgba(0,0,0,0.6)] mb-4">
                    {data.title || (key === 'akad' ? 'Akad Nikah' : 'Resepsi')}
                  </h2>

                  <p className="text-lg font-semibold text-white mb-1 flex items-center justify-center gap-2">
                    <Calendar className="w-4 h-4 text-[#d4af37]" />
                    {formatIndonesianDate(data.date)}
                  </p>
                  <p className="text-sm text-[#f3e5ab] mb-5 flex items-center justify-center gap-2">
                    <Clock className="w-4 h-4 text-[#d4af37]" />
                    Pukul {formatEventTime(data)}
                  </p>

                  <div className="rounded-xl bg-[#10251c]/55 border border-[#d4af37]/30 p-4 mb-5">
                    <p className="font-semibold text-white text-sm mb-1">{data.venueName}</p>
                    <p className="text-xs text-slate-200 leading-relaxed">{data.address}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {data.gmapsUrl && (
                      <a
                        href={data.gmapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#d4af37] px-4 py-2 text-xs font-semibold text-[#16382b] shadow hover:bg-[#e5c24f] transition"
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
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/60 px-3.5 py-2 text-xs font-medium text-[#f3e5ab] hover:bg-white/10 cursor-pointer"
                      >
                        {isMapVisible ? 'Tutup Peta' : 'Lihat Peta'}
                      </button>
                    )}
                    <a
                      href={buildGoogleCalendarUrl(invitation, data)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/60 px-3.5 py-2 text-xs font-medium text-[#f3e5ab] hover:bg-white/10"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      Kalender
                    </a>
                  </div>

                  {isMapVisible && embedUrl && (
                    <div className="mt-4 overflow-hidden rounded-xl border border-[#d4af37]/50">
                      <iframe
                        title={`Peta ${data.venueName}`}
                        src={embedUrl}
                        className="w-full h-52 border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                  )}
                </div>
              </section>
            );
          })}

          {invitation.liveStream?.enabled && invitation.liveStream?.url && (
            <section
              data-joglo-sec
              className={`${secBase} border-t border-[#d4af37]/40`}
              style={{ background: '#16382b' }}
            >
              <div className="w-full rounded-2xl border border-[#d4af37]/50 bg-white/[0.06] p-6">
                <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#d4af37] mb-2">
                  <Radio className="w-4 h-4" /> Live Streaming
                </p>
                <p className="text-xs text-slate-200 mb-4">
                  Saksikan siaran langsung acara melalui {invitation.liveStream.platform || 'YouTube Live'}.
                </p>
                <a
                  href={invitation.liveStream.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#d4af37] px-5 py-2 text-xs font-semibold text-[#16382b]"
                >
                  Tonton Siaran Langsung <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </section>
          )}
        </div>

        {/* ================= 7. PAPAN EASEL QS AR-RUM : 21 ================= */}
        {invitation.quote?.text && (
          <section
            data-joglo-sec
            className={`${secBase} min-h-[75vh] border-t-2 border-[#d4af37]`}
            style={{ background: 'linear-gradient(180deg, #2a1d14, #16382b)' }}
          >
            <div className="relative w-full pb-8">
              {/* Wooden easel legs */}
              <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-52 h-14 flex justify-between px-4">
                <div className="w-2.5 h-14 bg-gradient-to-b from-[#8c6239] to-[#5c3a21] rotate-[10deg] rounded-b" />
                <div className="w-2.5 h-12 bg-[#5c3a21] rounded-b opacity-85" />
                <div className="w-2.5 h-14 bg-gradient-to-b from-[#8c6239] to-[#5c3a21] -rotate-[10deg] rounded-b" />
              </div>

              {/* Exact Cream Canvas Board with 6px Carved Wood Border */}
              <div className="relative z-10 rounded-lg border-[6px] border-[#8c6239] bg-[#fcf9f2] text-[#2d241e] px-6 py-9 shadow-[0_15px_35px_rgba(0,0,0,0.55)]">
                {/* White Roses Corner Accent */}
                <svg viewBox="0 0 120 100" className="pointer-events-none absolute -top-5 -left-5 w-24 drop-shadow" fill="none">
                  <ellipse cx="42" cy="60" rx="14" ry="6" transform="rotate(-55 42 60)" fill="#2d5a43" />
                  <ellipse cx="70" cy="30" rx="14" ry="6" transform="rotate(-15 70 30)" fill="#3b7054" />
                  <circle cx="44" cy="38" r="16" fill="#fffdf7" stroke="#e4d8be" strokeWidth="1.4" />
                  <circle cx="44" cy="38" r="8" fill="#f2ead9" />
                  <circle cx="68" cy="24" r="11" fill="#fffdf7" stroke="#e4d8be" strokeWidth="1.2" />
                  <circle cx="28" cy="60" r="10" fill="#fffdf7" stroke="#e4d8be" strokeWidth="1.2" />
                </svg>

                <h3 className="font-script text-4xl text-[#5c3a21] mb-4">
                  {invitation.quote.source || 'QS Ar-Rum : 21'}
                </h3>
                <p className="text-[13px] leading-[1.85] italic text-[#2d241e]">
                  “{invitation.quote.text}”
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ================= LOVE STORY / STORYBOARD ================= */}
        {Array.isArray(invitation.story) && invitation.story.length > 0 && (
          <section
            id="sec-story"
            data-joglo-sec
            className={`${secBase} border-t-2 border-[#d4af37]`}
            style={{ background: 'linear-gradient(180deg, #16382b, #10251c)' }}
          >
            <h2 className="font-cinzel-dec text-2xl text-[#f3e5ab] mb-6">Kisah Cinta</h2>
            <div className="w-full space-y-4 text-left">
              {invitation.story.map((st, idx) => (
                <div
                  key={st.id || idx}
                  className="rounded-2xl border border-[#d4af37]/40 bg-white/[0.06] backdrop-blur-sm p-4"
                >
                  {st.year && (
                    <span className="inline-block rounded-full bg-[#d4af37]/20 text-[#f3e5ab] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider mb-1.5">
                      {st.year}
                    </span>
                  )}
                  <h3 className="font-cinzel-dec text-base text-[#f3e5ab] mb-1">{st.title}</h3>
                  <p className="text-xs text-slate-200 leading-relaxed">{st.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ================= GALERI FOTO ================= */}
        {Array.isArray(invitation.gallery) && invitation.gallery.length > 0 && (
          <section
            id="sec-gallery"
            data-joglo-sec
            className={`${secBase} border-t-2 border-[#d4af37]`}
            style={{ background: 'linear-gradient(180deg, #10251c, #16382b)' }}
          >
            <h2 className="font-cinzel-dec text-2xl text-[#f3e5ab] mb-6">Galeri Momen</h2>
            <div className="grid grid-cols-2 gap-2.5 w-full">
              {invitation.gallery.map((photo, idx) => (
                <button
                  type="button"
                  key={photo.id || idx}
                  onClick={() => setLightboxPhoto(photo)}
                  className="aspect-[3/4] overflow-hidden rounded-xl border border-[#d4af37]/45 cursor-pointer group"
                >
                  <SmartImage
                    src={photo.url}
                    alt={photo.caption || `Foto ${idx + 1}`}
                    fallbackText={`${idx + 1}`}
                    accentColor="#d4af37"
                    bgColor="#1b3b2e"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </button>
              ))}
            </div>
          </section>
        )}

        {/* ================= AMPLOP DIGITAL / WEDDING GIFT ================= */}
        {invitation.gift?.enabled && (
          <section
            id="sec-gift"
            data-joglo-sec
            className={`${secBase} border-t-2 border-[#d4af37]`}
            style={{ background: 'linear-gradient(180deg, #1b3b2e, #10251c)' }}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d4af37]/20 text-[#f3e5ab] mb-3">
              <Gift className="w-6 h-6" />
            </div>
            <h2 className="font-cinzel-dec text-2xl text-[#f3e5ab] mb-2">Tanda Kasih</h2>
            <p className="text-xs text-slate-200 leading-relaxed mb-6">{invitation.gift.introText}</p>

            <div className="w-full space-y-3 text-left">
              {(invitation.gift.accounts || []).map((acc, idx) => (
                <div
                  key={acc.id || idx}
                  className="shimmer-card rounded-2xl border border-[#d4af37]/50 p-4 shadow-lg"
                  style={{ background: 'linear-gradient(135deg, #234F3D 0%, #10291F 55%, #3B3517 100%)' }}
                >
                  <span className="inline-block rounded bg-[#d4af37]/20 px-2 py-0.5 text-[10px] font-bold uppercase text-[#f3e5ab] mb-1">
                    {acc.bank}
                  </span>
                  <p className="font-mono text-lg font-bold text-white tracking-wider">
                    {acc.accountNumber}
                  </p>
                  <p className="text-xs text-slate-300 mb-3">a.n. {acc.accountHolder}</p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(acc.accountNumber, `acc-${idx}`)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#d4af37] px-4 py-1.5 text-xs font-semibold text-[#16382b] cursor-pointer"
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
                        className="rounded-full border border-[#d4af37]/50 px-3 py-1.5 text-xs text-[#f3e5ab] cursor-pointer"
                      >
                        QRIS
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {invitation.gift.physicalGift?.enabled && invitation.gift.physicalGift?.address && (
                <div className="rounded-2xl border border-[#d4af37]/45 bg-white/[0.07] p-4">
                  <p className="text-xs font-semibold text-[#f3e5ab] flex items-center gap-1.5 mb-1">
                    <Package className="w-3.5 h-3.5" /> Kirim Kado Fisik
                  </p>
                  <p className="text-xs font-semibold text-white">
                    {invitation.gift.physicalGift.recipientName}
                    {invitation.gift.physicalGift.phone ? ` (${invitation.gift.physicalGift.phone})` : ''}
                  </p>
                  <p className="text-xs text-slate-300 mt-1 mb-2.5">
                    {invitation.gift.physicalGift.address}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        `${invitation.gift.physicalGift.recipientName} - ${invitation.gift.physicalGift.address}`,
                        'phys'
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-[#d4af37]/60 px-3 py-1 text-[11px] text-[#f3e5ab] cursor-pointer"
                  >
                    {copiedKey === 'phys' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copiedKey === 'phys' ? 'Alamat Tersalin' : 'Salin Alamat'}
                  </button>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ================= RSVP & UCAPAN ================= */}
        <section
          id="sec-rsvp"
          data-joglo-sec
          className={`${secBase} border-t-2 border-[#d4af37]`}
          style={{ background: 'linear-gradient(180deg, #10251c, #16382b)' }}
        >
          <h2 className="font-cinzel-dec text-2xl text-[#f3e5ab] mb-5">RSVP &amp; Doa Restu</h2>

          {!isPreview && (
            <form onSubmit={handleRsvpSubmit} className="w-full space-y-3 text-left mb-7">
              <input
                type="text"
                required
                value={rsvpName}
                onChange={(e) => setRsvpName(e.target.value)}
                placeholder="Nama Lengkap Anda"
                className="w-full rounded-xl border border-[#d4af37]/45 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-300/70 outline-none focus:border-[#d4af37]"
              />
              <div className="grid grid-cols-2 gap-2.5">
                <select
                  value={rsvpAttendance}
                  onChange={(e) => setRsvpAttendance(e.target.value)}
                  className="rounded-xl border border-[#d4af37]/45 bg-[#16382b] px-3 py-2.5 text-xs text-white outline-none"
                >
                  <option value="hadir">InsyaAllah Hadir</option>
                  <option value="tidak_hadir">Berhalangan</option>
                  <option value="ragu">Masih Ragu</option>
                </select>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={rsvpGuestCount}
                  onChange={(e) => setRsvpGuestCount(e.target.value)}
                  className="rounded-xl border border-[#d4af37]/45 bg-white/10 px-3 py-2.5 text-xs text-white outline-none"
                />
              </div>
              <textarea
                rows={3}
                required
                value={rsvpMessage}
                onChange={(e) => setRsvpMessage(e.target.value)}
                placeholder="Tuliskan ucapan & doa restu..."
                className="w-full rounded-xl border border-[#d4af37]/45 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-300/70 outline-none resize-none"
              />
              {rsvpError && <p className="text-xs text-rose-300">{rsvpError}</p>}
              {rsvpSuccess && <p className="text-xs text-emerald-300">{rsvpSuccess}</p>}
              <button
                type="submit"
                disabled={rsvpSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#d4af37] py-2.5 text-sm font-semibold text-[#16382b] shadow cursor-pointer disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                {rsvpSubmitting ? 'Mengirim...' : 'Kirim Ucapan'}
              </button>
            </form>
          )}

          <div className="w-full space-y-2.5 text-left max-h-72 overflow-y-auto pr-1">
            {rsvps.length === 0 ? (
              <p className="text-center text-xs text-slate-300/75 py-4">
                Belum ada ucapan. Jadilah yang pertama mendoakan mempelai.
              </p>
            ) : (
              rsvps.map((r) => (
                <div
                  key={r.id}
                  className="rounded-xl border border-[#d4af37]/35 bg-white/[0.06] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-semibold text-xs text-[#f3e5ab]">{r.name}</span>
                    <span className="rounded-full bg-[#d4af37]/20 px-2 py-0.5 text-[10px] text-[#f3e5ab]">
                      {r.attendance === 'hadir' ? `Hadir (${r.guestCount || 1})` : 'Berhalangan'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">{r.message}</p>
                </div>
              ))
            )}
          </div>
        </section>

        {/* ================= 8. PENUTUP ================= */}
        <section
          data-joglo-sec
          className={`${secBase} min-h-[70vh] border-t-2 border-[#d4af37]`}
          style={{ background: 'linear-gradient(180deg, #16382b, #0c1f17)' }}
        >
          <p className="text-sm leading-[1.85] text-slate-100 max-w-[330px]">
            {invitation.closingText}
          </p>
          <h3 className="font-script text-5xl text-white mt-7 drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]">
            {invitation.bride?.nickname} &amp; {invitation.groom?.nickname}
          </h3>
          <p className="mt-8 text-[11px] text-[#f3e5ab]/60 flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Janji Kita Digital Invitation
          </p>
        </section>
      </div>

      {/* Compact Floating Bottom Navigation Bar */}
      {!isPreview && doorOpen && (
        <nav className="fixed bottom-3 inset-x-0 z-40 flex justify-center px-3 pointer-events-none">
          <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-[#d4af37]/50 bg-[#0e251c]/92 px-3 py-1.5 shadow-2xl backdrop-blur-lg">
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
                  className="flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] text-[#f3e5ab]"
                >
                  <Icon className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </nav>
      )}

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxPhoto(null)}
            className="absolute top-4 right-4 rounded-full bg-white/15 p-2 text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxPhoto.url}
            alt={lightboxPhoto.caption || 'Foto'}
            className="max-h-[82vh] max-w-full rounded-xl object-contain"
          />
        </div>
      )}

      {/* QRIS Modal */}
      {qrisModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setQrisModal(null)}
        >
          <div
            className="w-full max-w-xs rounded-2xl bg-[#16382b] border border-[#d4af37]/60 p-5 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold text-sm text-[#f3e5ab]">QRIS {qrisModal.bank}</span>
              <button type="button" onClick={() => setQrisModal(null)} className="cursor-pointer text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <img src={qrisModal.qrisUrl} alt="QRIS" className="w-full rounded-xl bg-white p-2" />
            <p className="text-xs text-slate-200 mt-2">a.n. {qrisModal.accountHolder}</p>
          </div>
        </div>
      )}
    </div>
  );
}
