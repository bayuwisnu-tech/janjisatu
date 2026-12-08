const DAYS_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const MONTHS_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export function formatIndonesianDate(dateStr) {
  if (!dateStr) return '-';
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  const dt = new Date(y, m - 1, d);
  return `${DAYS_ID[dt.getDay()]}, ${d} ${MONTHS_ID[m - 1]} ${y}`;
}

export function formatShortDate(dateStr) {
  if (!dateStr) return '-';
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  return `${String(d).padStart(2, '0')} . ${String(m).padStart(2, '0')} . ${y}`;
}

export function formatEventTime(event) {
  if (!event) return '-';
  const start = event.startTime || '08:00';
  const tz = event.timezone || 'WIB';
  if (event.untilFinished) {
    return `${start} ${tz} — Selesai`;
  }
  const end = event.endTime || '10:00';
  return `${start} — ${end} ${tz}`;
}

export function getPrimaryEvent(invitation) {
  if (!invitation) return null;
  if (invitation.eventMode === 'resepsi') return invitation.resepsi;
  return invitation.akad || invitation.resepsi;
}

export function getCountdownParts(dateStr, timeStr = '08:00') {
  if (!dateStr) return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: false };
  const target = new Date(`${dateStr}T${timeStr}:00`);
  const diff = target.getTime() - Date.now();
  if (isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, passed: false };
}

export function buildGoogleCalendarUrl(invitation, event) {
  if (!event?.date) return 'https://calendar.google.com';
  const cleanDate = event.date.replace(/-/g, '');
  const startClock = (event.startTime || '08:00').replace(':', '') + '00';
  const endClock = (event.endTime || '11:00').replace(':', '') + '00';
  const title = `${event.title || 'Pernikahan'} ${invitation.bride?.nickname || ''} & ${invitation.groom?.nickname || ''}`;
  const location = [event.venueName, event.address].filter(Boolean).join(', ');
  const details = `Undangan Pernikahan ${invitation.bride?.fullName || ''} & ${invitation.groom?.fullName || ''}`;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${cleanDate}T${startClock}/${cleanDate}T${endClock}`,
    details,
    location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildGoogleMapsEmbedUrl(event) {
  if (!event) return '';
  if (event.gmapsEmbed && event.gmapsEmbed.includes('google.com/maps/embed')) {
    return event.gmapsEmbed;
  }
  const query = [event.venueName, event.address].filter(Boolean).join(' ');
  if (!query) return '';
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

export function buildInvitationShareUrl(slug, guestName = '') {
  const origin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';
  const base = `${origin}/u/${slug}`;
  if (guestName && guestName.trim()) {
    return `${base}?to=${encodeURIComponent(guestName.trim())}`;
  }
  return base;
}

export function formatWhatsAppMessage(template, { guestName, coupleName, link }) {
  const raw =
    template ||
    `Kepada Yth.\nBapak/Ibu/Saudara/i *{nama}*\n\nKami mengundang Anda ke pernikahan *{mempelai}*:\n{link}`;
  return raw
    .replace(/\{nama\}/gi, guestName || 'Tamu Undangan')
    .replace(/\{mempelai\}/gi, coupleName || 'Mempelai')
    .replace(/\{link\}/gi, link || '');
}

export function sanitizeSlugClient(input) {
  return String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}
