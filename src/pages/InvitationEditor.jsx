import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  BookHeart,
  Calendar,
  Check,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  Gift,
  Image as ImageIcon,
  Loader2,
  MapPin,
  MessageSquareHeart,
  Music,
  Palette,
  Play,
  Plus,
  Save,
  Share2,
  Smartphone,
  Square,
  Trash2,
  Upload,
  Users,
  Wand2,
} from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import InvitationRenderer from '../components/InvitationRenderer';
import ShareLinkModal from '../components/ShareLinkModal';
import { THEME_LIST } from '../data/themes';
import { api } from '../utils/api';
import {
  BackgroundMusicController,
  MUSIC_PRESETS,
  ROMANTIC_YOUTUBE_SUGGESTIONS,
} from '../utils/musicEngine';
import { sanitizeSlugClient } from '../utils/formatters';

const BANK_OPTIONS = [
  'BCA',
  'Bank Mandiri',
  'BRI',
  'BNI',
  'BSI (Bank Syariah Indonesia)',
  'CIMB Niaga',
  'Bank Jago',
  'SeaBank',
  'GoPay',
  'OVO',
  'DANA',
  'ShopeePay',
  'Lainnya',
];

const QUOTE_PRESETS = [
  {
    label: 'Islami (QS. Ar-Rum: 21)',
    text: 'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.',
    source: 'QS. Ar-Rum: 21',
  },
  {
    label: 'Kristiani (Matius 19:6)',
    text: 'Demikianlah mereka bukan lagi dua, melainkan satu. Karena itu, apa yang telah dipersatukan Allah, tidak boleh diceraikan manusia.',
    source: 'Matius 19:6',
  },
  {
    label: 'Hindu (Rg Veda X.85.42)',
    text: 'Ya Tuhanku Yang Maha Pengasih, anugerahkanlah kepada pasangan pengantin ini kebahagiaan, kesetiaan, dan keharmonisan sepanjang hidup.',
    source: 'Rg Veda X.85.42',
  },
  {
    label: 'Romantis Universal',
    text: 'Dua jiwa, satu pikiran; dua hati yang berdetak sebagai satu melodi sepanjang masa.',
    source: 'John Keats',
  },
];

function createDefaultForm(themeId = 'keraton-royal') {
  return {
    themeId,
    slug: '',
    status: 'published',
    title: '',
    greeting: "Assalamu'alaikum Wr. Wb.",
    openingText:
      'Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:',
    quote: {
      text: QUOTE_PRESETS[0].text,
      source: QUOTE_PRESETS[0].source,
    },
    coverImage:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    bride: {
      nickname: 'Ayu',
      fullName: 'Ayu Lestari Putri, S.E.',
      parents: 'Putri pertama dari Bapak H. Ahmad Santoso & Ibu Hj. Rahmawati',
      instagram: '@ayulestari',
      photo:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80',
    },
    groom: {
      nickname: 'Bima',
      fullName: 'Bima Pratama Putra, S.T.',
      parents: 'Putra kedua dari Bapak Drs. Joko Widodo & Ibu Endang Lestari',
      instagram: '@bimapratama',
      photo:
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80',
    },
    eventMode: 'both',
    akad: {
      title: 'Akad Nikah',
      date: '2027-05-15',
      startTime: '08:00',
      endTime: '10:00',
      timezone: 'WIB',
      untilFinished: false,
      venueName: 'Masjid Agung Al-Falah',
      address: 'Jl. Merdeka Selatan No. 45, Kota Bandung, Jawa Barat',
      gmapsUrl: 'https://www.google.com/maps/search/?api=1&query=Masjid+Agung+Bandung',
      gmapsEmbed: '',
    },
    resepsi: {
      title: 'Resepsi Pernikahan',
      date: '2027-05-15',
      startTime: '11:00',
      endTime: '14:00',
      timezone: 'WIB',
      untilFinished: false,
      venueName: 'Grand Ballroom Hotel Harmoni',
      address: 'Jl. Asia Afrika No. 112, Kota Bandung, Jawa Barat',
      gmapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jalan+Asia+Afrika+Bandung',
      gmapsEmbed: '',
    },
    liveStream: {
      enabled: false,
      platform: 'YouTube Live',
      url: '',
    },
    story: [
      {
        id: 'st-init-1',
        year: '2023',
        title: 'Awal Pertemuan',
        description:
          'Pertemuan pertama kami di acara reuni kampus menjadi titik awal kisah indah yang tak terlupakan.',
        photo: '',
      },
      {
        id: 'st-init-2',
        year: '2026',
        title: 'Lamaran & Janji Suci',
        description:
          'Dengan restu kedua keluarga besar, kami mantap melangkah bersama menuju jenjang pernikahan.',
        photo: '',
      },
    ],
    gallery: [
      {
        id: 'gal-init-1',
        url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
        caption: 'Momen Prewedding 1',
      },
      {
        id: 'gal-init-2',
        url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80',
        caption: 'Momen Prewedding 2',
      },
    ],
    music: {
      enabled: true,
      type: 'preset',
      presetId: 'marry-you-ballad',
      customUrl: '',
      youtubeUrl: '',
      title: 'Marry You Vibe — Romantic Pop Piano',
      autoplay: true,
    },
    gift: {
      enabled: true,
      introText:
        'Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika memberi adalah ungkapan tanda kasih Anda, Anda dapat mengirimkan kado secara cashless melalui rekening berikut:',
      accounts: [
        {
          id: 'acc-init-1',
          bank: 'BCA',
          accountNumber: '1234567890',
          accountHolder: 'Bima Pratama Putra',
          qrisUrl: '',
        },
      ],
      physicalGift: {
        enabled: false,
        recipientName: 'Ayu & Bima',
        phone: '0812-3456-7890',
        address: '',
      },
    },
    closingText:
      'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu. Atas kehadiran dan doa restunya kami ucapkan terima kasih.',
    whatsappTemplate: `Kepada Yth.\nBapak/Ibu/Saudara/i *{nama}*\n\nTanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:\n\n*{mempelai}*\n\nInformasi lengkap acara dapat diakses melalui tautan berikut:\n{link}\n\nTerima kasih atas doa restunya.`,
  };
}

export default function InvitationEditor() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [form, setForm] = useState(() =>
    createDefaultForm(searchParams.get('theme') || 'keraton-royal')
  );
  const [rsvps, setRsvps] = useState([]);
  const [activeTab, setActiveTab] = useState('theme');
  const [showLivePreview, setShowLivePreview] = useState(true);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState('');
  const [toast, setToast] = useState({ type: '', text: '' });
  const [shareOpen, setShareOpen] = useState(false);
  const [previewPlaying, setPreviewPlaying] = useState(false);

  const musicPreviewRef = useRef(null);

  useEffect(() => {
    musicPreviewRef.current = new BackgroundMusicController();
    return () => musicPreviewRef.current?.stop();
  }, []);

  useEffect(() => {
    if (!isEditing) return;
    setLoading(true);
    api
      .getInvitation(id)
      .then((res) => {
        setForm({ ...createDefaultForm(res.invitation.themeId), ...res.invitation });
        setRsvps(res.rsvps || []);
      })
      .catch((err) => {
        if (err.status === 401) {
          navigate('/admin/login');
        } else {
          setToast({ type: 'error', text: err.message || 'Gagal memuat undangan.' });
        }
      })
      .finally(() => setLoading(false));
  }, [id, isEditing, navigate]);

  const showNotice = (type, text) => {
    setToast({ type, text });
    setTimeout(() => setToast({ type: '', text: '' }), 4000);
  };

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const updateNested = (section, key, value) => {
    setForm((prev) => ({
      ...prev,
      [section]: {
        ...(prev[section] || {}),
        [key]: value,
      },
    }));
  };

  const handleUpload = async (file, onDone, fieldKey) => {
    if (!file) return;
    setUploadingField(fieldKey);
    try {
      const res = await api.uploadFile(file);
      onDone(res.url, res.originalName);
      showNotice('success', `Berhasil mengunggah ${res.originalName}`);
    } catch (err) {
      showNotice('error', err.message || 'Gagal mengunggah file.');
    } finally {
      setUploadingField('');
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const computedTitle =
        form.title?.trim() ||
        `${form.bride?.nickname || 'Wanita'} & ${form.groom?.nickname || 'Pria'}`;
      const computedSlug =
        sanitizeSlugClient(form.slug) ||
        sanitizeSlugClient(`${form.bride?.nickname || 'pengantin'}-${form.groom?.nickname || 'pasangan'}`);

      const payload = {
        ...form,
        title: computedTitle,
        slug: computedSlug,
      };

      if (isEditing) {
        const updated = await api.updateInvitation(id, payload);
        setForm(updated);
        showNotice('success', 'Perubahan undangan berhasil disimpan! Link siap dibagikan.');
      } else {
        const created = await api.createInvitation(payload);
        showNotice('success', 'Undangan baru berhasil dibuat! Mengalihkan ke halaman editor...');
        navigate(`/admin/edit/${created.id}`, { replace: true });
      }
    } catch (err) {
      if (err.status === 401) {
        navigate('/admin/login');
        return;
      }
      showNotice('error', err.message || 'Gagal menyimpan undangan.');
    } finally {
      setSaving(false);
    }
  };

  const toggleMusicPreview = async () => {
    if (!musicPreviewRef.current) return;
    if (previewPlaying) {
      musicPreviewRef.current.stop();
      setPreviewPlaying(false);
    } else {
      const ok = await musicPreviewRef.current.play(form.music);
      setPreviewPlaying(ok);
    }
  };

  // Storyboard helpers
  const addStoryItem = () => {
    setForm((prev) => ({
      ...prev,
      story: [
        ...(prev.story || []),
        {
          id: `st-${Date.now()}`,
          year: '2026',
          title: 'Momen Spesial Baru',
          description: '',
          photo: '',
        },
      ],
    }));
  };

  const updateStoryItem = (idx, key, val) => {
    setForm((prev) => {
      const next = [...(prev.story || [])];
      next[idx] = { ...next[idx], [key]: val };
      return { ...prev, story: next };
    });
  };

  const removeStoryItem = (idx) => {
    setForm((prev) => ({
      ...prev,
      story: (prev.story || []).filter((_, i) => i !== idx),
    }));
  };

  const moveStoryItem = (idx, dir) => {
    setForm((prev) => {
      const arr = [...(prev.story || [])];
      const target = idx + dir;
      if (target < 0 || target >= arr.length) return prev;
      [arr[idx], arr[target]] = [arr[target], arr[idx]];
      return { ...prev, story: arr };
    });
  };

  // Gallery helpers
  const addGalleryPhoto = (url = '', caption = '') => {
    setForm((prev) => ({
      ...prev,
      gallery: [...(prev.gallery || []), { id: `gal-${Date.now()}-${Math.random()}`, url, caption }],
    }));
  };

  const updateGalleryItem = (idx, key, val) => {
    setForm((prev) => {
      const next = [...(prev.gallery || [])];
      next[idx] = { ...next[idx], [key]: val };
      return { ...prev, gallery: next };
    });
  };

  const removeGalleryItem = (idx) => {
    setForm((prev) => ({
      ...prev,
      gallery: (prev.gallery || []).filter((_, i) => i !== idx),
    }));
  };

  // Gift Account helpers
  const addGiftAccount = () => {
    setForm((prev) => ({
      ...prev,
      gift: {
        ...prev.gift,
        accounts: [
          ...(prev.gift?.accounts || []),
          { id: `acc-${Date.now()}`, bank: 'BCA', accountNumber: '', accountHolder: '', qrisUrl: '' },
        ],
      },
    }));
  };

  const updateGiftAccount = (idx, key, val) => {
    setForm((prev) => {
      const next = [...(prev.gift?.accounts || [])];
      next[idx] = { ...next[idx], [key]: val };
      return { ...prev, gift: { ...prev.gift, accounts: next } };
    });
  };

  const removeGiftAccount = (idx) => {
    setForm((prev) => ({
      ...prev,
      gift: {
        ...prev.gift,
        accounts: (prev.gift?.accounts || []).filter((_, i) => i !== idx),
      },
    }));
  };

  const handleDeleteRsvp = async (rsvpId) => {
    if (!window.confirm('Hapus ucapan ini?')) return;
    try {
      await api.deleteRsvp(rsvpId);
      setRsvps((prev) => prev.filter((r) => r.id !== rsvpId));
    } catch (err) {
      showNotice('error', err.message || 'Gagal menghapus ucapan.');
    }
  };

  const exportRsvpCsv = () => {
    const header = ['Nama', 'Kehadiran', 'Jumlah Tamu', 'Ucapan', 'Waktu'];
    const rows = rsvps.map((r) => [
      `"${String(r.name || '').replace(/"/g, '""')}"`,
      r.attendance,
      r.guestCount || 1,
      `"${String(r.message || '').replace(/"/g, '""')}"`,
      r.createdAt,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rsvp-${form.slug || 'undangan'}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs = [
    { id: 'theme', label: '1. Tema & Link', icon: Palette },
    { id: 'couple', label: '2. Mempelai', icon: Users },
    { id: 'event', label: '3. Akad & Resepsi', icon: Calendar },
    { id: 'story', label: '4. Story Board', icon: BookHeart },
    { id: 'gallery', label: '5. Galeri Foto', icon: ImageIcon },
    { id: 'music', label: '6. Musik Latar', icon: Music },
    { id: 'gift', label: '7. Rekening Gift', icon: Gift },
    ...(isEditing ? [{ id: 'rsvp', label: `8. RSVP (${rsvps.length})`, icon: MessageSquareHeart }] : []),
  ];

  const renderEventForm = (sectionKey, heading) => {
    const ev = form[sectionKey] || {};
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-4">
        <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <h4 className="font-bold text-slate-900 text-sm">{heading}</h4>
          <span className="text-[11px] font-medium text-slate-500 uppercase">{sectionKey}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Acara</label>
            <input
              type="text"
              value={ev.title || ''}
              onChange={(e) => updateNested(sectionKey, 'title', e.target.value)}
              placeholder={sectionKey === 'akad' ? 'Akad Nikah / Pemberkatan' : 'Resepsi Pernikahan'}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none focus:border-amber-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Tanggal Acara</label>
            <input
              type="date"
              value={ev.date || ''}
              onChange={(e) => updateNested(sectionKey, 'date', e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none focus:border-amber-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 items-end">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Jam Mulai</label>
            <input
              type="time"
              value={ev.startTime || '08:00'}
              onChange={(e) => updateNested(sectionKey, 'startTime', e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Jam Selesai</label>
            <input
              type="time"
              disabled={ev.untilFinished}
              value={ev.endTime || '10:00'}
              onChange={(e) => updateNested(sectionKey, 'endTime', e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500 disabled:opacity-45"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Zona Waktu</label>
            <select
              value={ev.timezone || 'WIB'}
              onChange={(e) => updateNested(sectionKey, 'timezone', e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500"
            >
              <option value="WIB">WIB</option>
              <option value="WITA">WITA</option>
              <option value="WIT">WIT</option>
            </select>
          </div>
          <label className="flex items-center gap-2 text-xs font-medium text-slate-700 pb-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(ev.untilFinished)}
              onChange={(e) => updateNested(sectionKey, 'untilFinished', e.target.checked)}
              className="rounded border-slate-300 text-amber-500"
            />
            Sampai Selesai
          </label>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Nama Lokasi / Gedung / Masjid / Rumah
          </label>
          <input
            type="text"
            value={ev.venueName || ''}
            onChange={(e) => updateNested(sectionKey, 'venueName', e.target.value)}
            placeholder="Contoh: Pendopo Agung / Masjid Istiqlal / Kediaman Mempelai Wanita"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none focus:border-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Alamat Lengkap</label>
          <textarea
            rows={2}
            value={ev.address || ''}
            onChange={(e) => updateNested(sectionKey, 'address', e.target.value)}
            placeholder="Jl. Nama Jalan No. XX, Kelurahan, Kecamatan, Kota, Provinsi"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none focus:border-amber-500"
          />
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <label className="block text-xs font-semibold text-slate-700">
              Link Google Maps (GMaps URL)
            </label>
            <button
              type="button"
              onClick={() => {
                const q = [ev.venueName, ev.address].filter(Boolean).join(' ');
                if (!q) return;
                updateNested(
                  sectionKey,
                  'gmapsUrl',
                  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
                );
              }}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 hover:text-amber-800 cursor-pointer"
            >
              <Wand2 className="w-3 h-3" /> Buat Link GMaps dari Alamat
            </button>
          </div>
          <div className="relative">
            <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="url"
              value={ev.gmapsUrl || ''}
              onChange={(e) => updateNested(sectionKey, 'gmapsUrl', e.target.value)}
              placeholder="https://maps.google.com/?q=..."
              className="w-full rounded-xl border border-slate-300 bg-white pl-9 pr-3.5 py-2 text-sm outline-none focus:border-amber-500"
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <AdminLayout
      title={isEditing ? `Edit Undangan: ${form.title || 'Tanpa Judul'}` : 'Buat Undangan Digital Baru'}
      subtitle="Isi konten mempelai, jadwal acara, storyboard, musik, dan rekening gift — lalu simpan & bagikan link"
      actions={
        <>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali
          </Link>
          <button
            type="button"
            onClick={() => setShowLivePreview((v) => !v)}
            className="hidden xl:inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Smartphone className="w-4 h-4 text-amber-600" />
            {showLivePreview ? 'Sembunyikan Preview' : 'Tampilkan Preview'}
          </button>
          {isEditing && form.slug && (
            <>
              <button
                type="button"
                onClick={() => setShareOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-500 cursor-pointer"
              >
                <Share2 className="w-4 h-4" /> Bagikan Link
              </button>
              <a
                href={`/u/${form.slug}?preview=1`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <ExternalLink className="w-4 h-4" /> Buka Fullscreen
              </a>
            </>
          )}
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-slate-800 shadow disabled:opacity-60 cursor-pointer"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4 text-amber-400" />}
            {saving ? 'Menyimpan...' : 'Simpan Undangan'}
          </button>
        </>
      }
    >
      {toast.text && (
        <div
          className={`mb-5 rounded-2xl border px-4 py-3 text-sm flex items-center gap-2 shadow-xs ${
            toast.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-700'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast.text}</span>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-24 text-slate-500 gap-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          Memuat editor undangan...
        </div>
      ) : (
        <div className={`grid gap-6 ${showLivePreview ? 'xl:grid-cols-12' : 'grid-cols-1'}`}>
          {/* LEFT: Form Tabs & Inputs */}
          <div className={showLivePreview ? 'xl:col-span-7 space-y-5' : 'space-y-5'}>
            {/* Horizontal Scrollable Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white shadow'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${active ? 'text-amber-400' : 'text-slate-400'}`} />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content Card */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-6">
              {/* TAB 1: THEME & BASIC */}
              {activeTab === 'theme' && (
                <>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">
                      Pilih Tema Undangan ({THEME_LIST.length} Desain)
                    </h3>
                    <p className="text-xs text-slate-500 mb-3.5">
                      Klik salah satu tema di bawah ini — tampilan preview akan langsung berubah.
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                      {THEME_LIST.map((t) => {
                        const selected = form.themeId === t.id;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => updateField('themeId', t.id)}
                            className={`rounded-2xl border p-2.5 text-left transition cursor-pointer ${
                              selected
                                ? 'border-amber-500 ring-2 ring-amber-400/40 bg-amber-50/40'
                                : 'border-slate-200 hover:border-slate-300 bg-white'
                            }`}
                          >
                            <div
                              className="h-12 rounded-xl mb-2 flex items-center justify-center relative overflow-hidden"
                              style={{ backgroundColor: t.palette.pageBg }}
                            >
                              <span
                                className={`text-lg ${t.fonts.script}`}
                                style={{ color: t.palette.accent }}
                              >
                                A &amp; B
                              </span>
                              {selected && (
                                <span className="absolute top-1 right-1 rounded-full bg-amber-400 text-slate-950 p-0.5">
                                  <Check className="w-2.5 h-2.5" />
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] font-bold text-slate-900 truncate">{t.name}</p>
                            <p className="text-[10px] text-slate-500 truncate">{t.category}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Judul Undangan
                      </label>
                      <input
                        type="text"
                        value={form.title || ''}
                        onChange={(e) => updateField('title', e.target.value)}
                        placeholder="Contoh: Ayu & Bima"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Status Publikasi
                      </label>
                      <select
                        value={form.status || 'published'}
                        onChange={(e) => updateField('status', e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                      >
                        <option value="published">Aktif (Link Bisa Dibuka Tamu)</option>
                        <option value="draft">Draft (Belum Dipublikasikan)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-semibold text-slate-700">
                        Slug Link Undangan (URL Share)
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          updateField(
                            'slug',
                            sanitizeSlugClient(
                              `${form.bride?.nickname || 'wanita'}-${form.groom?.nickname || 'pria'}`
                            )
                          )
                        }
                        className="text-[11px] font-semibold text-amber-700 hover:underline cursor-pointer"
                      >
                        Isi Otomatis dari Nama Mempelai
                      </button>
                    </div>
                    <div className="flex items-center rounded-xl border border-slate-300 overflow-hidden focus-within:border-amber-500">
                      <span className="bg-slate-100 px-3 py-2 text-xs font-mono text-slate-500 border-r border-slate-300">
                        {window.location.origin}/u/
                      </span>
                      <input
                        type="text"
                        value={form.slug || ''}
                        onChange={(e) => updateField('slug', sanitizeSlugClient(e.target.value))}
                        placeholder="ayu-bima"
                        className="flex-1 px-3 py-2 text-sm font-mono outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Salam Pembuka
                      </label>
                      <input
                        type="text"
                        value={form.greeting || ''}
                        onChange={(e) => updateField('greeting', e.target.value)}
                        placeholder="Assalamu'alaikum Wr. Wb."
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Preset Ayat / Quotes
                      </label>
                      <select
                        onChange={(e) => {
                          const p = QUOTE_PRESETS[Number(e.target.value)];
                          if (p) updateField('quote', { text: p.text, source: p.source });
                        }}
                        defaultValue=""
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                      >
                        <option value="" disabled>
                          -- Pilih Preset Kutipan --
                        </option>
                        {QUOTE_PRESETS.map((q, i) => (
                          <option key={q.label} value={i}>
                            {q.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Paragraf Pembuka Undangan
                    </label>
                    <textarea
                      rows={2}
                      value={form.openingText || ''}
                      onChange={(e) => updateField('openingText', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Isi Kutipan / Ayat
                      </label>
                      <textarea
                        rows={2}
                        value={form.quote?.text || ''}
                        onChange={(e) => updateNested('quote', 'text', e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Sumber Kutipan
                      </label>
                      <input
                        type="text"
                        value={form.quote?.source || ''}
                        onChange={(e) => updateNested('quote', 'source', e.target.value)}
                        placeholder="QS. Ar-Rum: 21"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Paragraf Penutup
                    </label>
                    <textarea
                      rows={2}
                      value={form.closingText || ''}
                      onChange={(e) => updateField('closingText', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                    />
                  </div>
                </>
              )}

              {/* TAB 2: COUPLE (WANITA & PRIA) */}
              {activeTab === 'couple' && (
                <div className="space-y-6">
                  {/* Cover Image */}
                  <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                      Foto Cover / Sampul Utama
                    </label>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="text"
                        value={form.coverImage || ''}
                        onChange={(e) => updateField('coverImage', e.target.value)}
                        placeholder="URL gambar cover atau klik tombol upload"
                        className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                      />
                      <label className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer shrink-0">
                        <Upload className="w-3.5 h-3.5" />
                        {uploadingField === 'cover' ? 'Mengunggah...' : 'Upload Foto'}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleUpload(e.target.files?.[0], (url) => updateField('coverImage', url), 'cover')
                          }
                        />
                      </label>
                    </div>
                  </div>

                  {/* Bride & Groom Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Calon Wanita */}
                    <div className="rounded-2xl border border-rose-200/80 bg-rose-50/30 p-5 space-y-3.5">
                      <h4 className="font-bold text-rose-900 text-sm flex items-center gap-2">
                        Data Calon Mempelai Wanita
                      </h4>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Nama Panggilan Wanita
                        </label>
                        <input
                          type="text"
                          value={form.bride?.nickname || ''}
                          onChange={(e) => updateNested('bride', 'nickname', e.target.value)}
                          placeholder="Contoh: Ayu"
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Nama Lengkap &amp; Gelar
                        </label>
                        <input
                          type="text"
                          value={form.bride?.fullName || ''}
                          onChange={(e) => updateNested('bride', 'fullName', e.target.value)}
                          placeholder="Contoh: Ayu Lestari Putri, S.E."
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Keterangan Orang Tua
                        </label>
                        <textarea
                          rows={2}
                          value={form.bride?.parents || ''}
                          onChange={(e) => updateNested('bride', 'parents', e.target.value)}
                          placeholder="Putri pertama dari Bapak ... & Ibu ..."
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Instagram (Opsional)
                        </label>
                        <input
                          type="text"
                          value={form.bride?.instagram || ''}
                          onChange={(e) => updateNested('bride', 'instagram', e.target.value)}
                          placeholder="@username"
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Foto Mempelai Wanita
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={form.bride?.photo || ''}
                            onChange={(e) => updateNested('bride', 'photo', e.target.value)}
                            placeholder="URL foto"
                            className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs outline-none"
                          />
                          <label className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold hover:bg-slate-50 cursor-pointer">
                            <Upload className="w-3.5 h-3.5" />
                            {uploadingField === 'bride' ? '...' : 'Upload'}
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleUpload(
                                  e.target.files?.[0],
                                  (url) => updateNested('bride', 'photo', url),
                                  'bride'
                                )
                              }
                            />
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Calon Pria */}
                    <div className="rounded-2xl border border-sky-200/80 bg-sky-50/30 p-5 space-y-3.5">
                      <h4 className="font-bold text-sky-950 text-sm flex items-center gap-2">
                        Data Calon Mempelai Pria
                      </h4>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Nama Panggilan Pria
                        </label>
                        <input
                          type="text"
                          value={form.groom?.nickname || ''}
                          onChange={(e) => updateNested('groom', 'nickname', e.target.value)}
                          placeholder="Contoh: Bima"
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Nama Lengkap &amp; Gelar
                        </label>
                        <input
                          type="text"
                          value={form.groom?.fullName || ''}
                          onChange={(e) => updateNested('groom', 'fullName', e.target.value)}
                          placeholder="Contoh: Bima Pratama Putra, S.T."
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Keterangan Orang Tua
                        </label>
                        <textarea
                          rows={2}
                          value={form.groom?.parents || ''}
                          onChange={(e) => updateNested('groom', 'parents', e.target.value)}
                          placeholder="Putra kedua dari Bapak ... & Ibu ..."
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Instagram (Opsional)
                        </label>
                        <input
                          type="text"
                          value={form.groom?.instagram || ''}
                          onChange={(e) => updateNested('groom', 'instagram', e.target.value)}
                          placeholder="@username"
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Foto Mempelai Pria
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={form.groom?.photo || ''}
                            onChange={(e) => updateNested('groom', 'photo', e.target.value)}
                            placeholder="URL foto"
                            className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs outline-none"
                          />
                          <label className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold hover:bg-slate-50 cursor-pointer">
                            <Upload className="w-3.5 h-3.5" />
                            {uploadingField === 'groom' ? '...' : 'Upload'}
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleUpload(
                                  e.target.files?.[0],
                                  (url) => updateNested('groom', 'photo', url),
                                  'groom'
                                )
                              }
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: EVENT (AKAD / RESEPSI / BOTH) */}
              {activeTab === 'event' && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2.5">
                      Jenis Rangkaian Acara Yang Ditampilkan
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        {
                          key: 'both',
                          title: 'Akad & Resepsi',
                          desc: 'Menampilkan jadwal Akad/Pemberkatan dan Resepsi sekaligus',
                        },
                        {
                          key: 'akad',
                          title: 'Akad Saja',
                          desc: 'Hanya menampilkan jadwal Akad Nikah / Pemberkatan',
                        },
                        {
                          key: 'resepsi',
                          title: 'Resepsi Saja',
                          desc: 'Hanya menampilkan jadwal Resepsi Pernikahan',
                        },
                      ].map((opt) => {
                        const active = form.eventMode === opt.key;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => updateField('eventMode', opt.key)}
                            className={`rounded-2xl border p-4 text-left transition cursor-pointer ${
                              active
                                ? 'border-amber-500 bg-amber-50/70 ring-2 ring-amber-400/35'
                                : 'border-slate-200 bg-white hover:bg-slate-50'
                            }`}
                          >
                            <p className="font-bold text-sm text-slate-900">{opt.title}</p>
                            <p className="text-[11px] text-slate-500 mt-1">{opt.desc}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {(form.eventMode === 'akad' || form.eventMode === 'both') &&
                    renderEventForm('akad', 'Detail Acara Akad Nikah / Pemberkatan')}

                  {(form.eventMode === 'resepsi' || form.eventMode === 'both') &&
                    renderEventForm('resepsi', 'Detail Acara Resepsi Pernikahan')}

                  {/* Optional Live Streaming */}
                  <div className="rounded-2xl border border-slate-200 p-4 space-y-3">
                    <label className="flex items-center gap-2.5 text-sm font-semibold text-slate-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(form.liveStream?.enabled)}
                        onChange={(e) => updateNested('liveStream', 'enabled', e.target.checked)}
                        className="rounded border-slate-300"
                      />
                      Tampilkan Tombol Live Streaming (YouTube / Instagram / Zoom)
                    </label>
                    {form.liveStream?.enabled && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                        <input
                          type="text"
                          value={form.liveStream.platform || ''}
                          onChange={(e) => updateNested('liveStream', 'platform', e.target.value)}
                          placeholder="YouTube Live"
                          className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none"
                        />
                        <input
                          type="url"
                          value={form.liveStream.url || ''}
                          onChange={(e) => updateNested('liveStream', 'url', e.target.value)}
                          placeholder="https://youtube.com/live/..."
                          className="sm:col-span-2 rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 4: STORY BOARD */}
              {activeTab === 'story' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-slate-900">Love Story / Story Board</h3>
                      <p className="text-xs text-slate-500">
                        Ceritakan perjalanan cinta kedua mempelai dalam format timeline.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={addStoryItem}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Tambah Momen
                    </button>
                  </div>

                  {(form.story || []).length === 0 ? (
                    <p className="text-sm text-slate-500 text-center py-8 border border-dashed border-slate-300 rounded-2xl">
                      Belum ada cerita. Klik "Tambah Momen" untuk menambahkan Story Board.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {(form.story || []).map((st, idx) => (
                        <div
                          key={st.id || idx}
                          className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                              Bab #{idx + 1}
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => moveStoryItem(idx, -1)}
                                disabled={idx === 0}
                                className="rounded-lg border border-slate-300 bg-white p-1 text-slate-600 disabled:opacity-35 cursor-pointer"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => moveStoryItem(idx, 1)}
                                disabled={idx === (form.story || []).length - 1}
                                className="rounded-lg border border-slate-300 bg-white p-1 text-slate-600 disabled:opacity-35 cursor-pointer"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => removeStoryItem(idx)}
                                className="rounded-lg border border-rose-200 bg-rose-50 p-1 text-rose-600 hover:bg-rose-100 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <input
                              type="text"
                              value={st.year || ''}
                              onChange={(e) => updateStoryItem(idx, 'year', e.target.value)}
                              placeholder="Tahun / Tanggal (mis. 2022)"
                              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none"
                            />
                            <input
                              type="text"
                              value={st.title || ''}
                              onChange={(e) => updateStoryItem(idx, 'title', e.target.value)}
                              placeholder="Judul Momen (mis. Pertama Bertemu)"
                              className="sm:col-span-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none"
                            />
                          </div>

                          <textarea
                            rows={2}
                            value={st.description || ''}
                            onChange={(e) => updateStoryItem(idx, 'description', e.target.value)}
                            placeholder="Tuliskan cerita singkat momen tersebut..."
                            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none"
                          />

                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={st.photo || ''}
                              onChange={(e) => updateStoryItem(idx, 'photo', e.target.value)}
                              placeholder="URL foto momen (opsional)"
                              className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs outline-none"
                            />
                            <label className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-slate-50 cursor-pointer">
                              <Upload className="w-3.5 h-3.5" />
                              {uploadingField === `story-${idx}` ? '...' : 'Upload'}
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) =>
                                  handleUpload(
                                    e.target.files?.[0],
                                    (url) => updateStoryItem(idx, 'photo', url),
                                    `story-${idx}`
                                  )
                                }
                              />
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 5: GALLERY */}
              {activeTab === 'gallery' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-slate-900">Galeri Foto Prewedding</h3>
                      <p className="text-xs text-slate-500">
                        Unggah foto langsung dari komputer atau masukkan URL gambar.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        {uploadingField === 'gallery' ? 'Mengunggah...' : 'Upload Foto Baru'}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleUpload(
                              e.target.files?.[0],
                              (url, name) => addGalleryPhoto(url, name.replace(/\.[^.]+$/, '')),
                              'gallery'
                            )
                          }
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => addGalleryPhoto('', 'Momen Bahagia')}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Tambah via URL
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {(form.gallery || []).map((photo, idx) => (
                      <div
                        key={photo.id || idx}
                        className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 flex gap-3 items-start"
                      >
                        <div className="w-16 h-20 rounded-xl overflow-hidden bg-slate-200 shrink-0">
                          {photo.url && (
                            <img src={photo.url} alt="" className="w-full h-full object-cover" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0 space-y-2">
                          <input
                            type="text"
                            value={photo.url || ''}
                            onChange={(e) => updateGalleryItem(idx, 'url', e.target.value)}
                            placeholder="https://..."
                            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs outline-none"
                          />
                          <input
                            type="text"
                            value={photo.caption || ''}
                            onChange={(e) => updateGalleryItem(idx, 'caption', e.target.value)}
                            placeholder="Caption foto (opsional)"
                            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs outline-none"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => removeGalleryItem(idx)}
                          className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-100 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 6: BACKGROUND MUSIC */}
              {activeTab === 'music' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <label className="flex items-center gap-2.5 text-sm font-bold text-slate-900 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(form.music?.enabled)}
                        onChange={(e) => updateNested('music', 'enabled', e.target.checked)}
                        className="rounded border-slate-300"
                      />
                      Aktifkan Latar Belakang Musik (Background Music)
                    </label>

                    {form.music?.enabled && (
                      <button
                        type="button"
                        onClick={toggleMusicPreview}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                          previewPlaying
                            ? 'bg-rose-600 text-white'
                            : 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                        }`}
                      >
                        {previewPlaying ? (
                          <>
                            <Square className="w-3.5 h-3.5 fill-current" /> Hentikan Preview
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 fill-current" /> Putar Preview Musik
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  {form.music?.enabled && (
                    <>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {[
                          { key: 'preset', label: 'Ballad Piano Romantis' },
                          { key: 'youtube', label: 'YouTube (Lagu Asli)' },
                          { key: 'upload', label: 'Upload File MP3' },
                          { key: 'url', label: 'Link URL MP3' },
                        ].map((m) => (
                          <button
                            key={m.key}
                            type="button"
                            onClick={() => updateNested('music', 'type', m.key)}
                            className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition cursor-pointer ${
                              form.music.type === m.key
                                ? 'border-amber-500 bg-amber-50 text-amber-950'
                                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            {m.label}
                          </button>
                        ))}
                      </div>

                      {form.music.type === 'youtube' && (
                        <div className="space-y-3 rounded-2xl border border-rose-200/80 bg-rose-50/40 p-4">
                          <div>
                            <label className="block text-xs font-semibold text-slate-800 mb-1">
                              Link YouTube Lagu Romantis (Contoh: Bruno Mars — Marry You)
                            </label>
                            <input
                              type="url"
                              value={form.music.youtubeUrl || ''}
                              onChange={(e) => updateNested('music', 'youtubeUrl', e.target.value)}
                              placeholder="https://www.youtube.com/watch?v=..."
                              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                            />
                          </div>
                          <div>
                            <p className="text-[11px] font-semibold text-slate-600 mb-2">
                              Pilih Cepat Lagu Pernikahan Populer (1-Klik):
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {ROMANTIC_YOUTUBE_SUGGESTIONS.map((song) => (
                                <button
                                  key={song.url}
                                  type="button"
                                  onClick={() => {
                                    updateNested('music', 'youtubeUrl', song.url);
                                    updateNested('music', 'title', song.title);
                                  }}
                                  className="rounded-full border border-rose-200 bg-white px-3 py-1 text-[11px] font-medium text-slate-700 hover:bg-rose-100/70 transition cursor-pointer"
                                >
                                  ♪ {song.title}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {form.music.type === 'preset' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {MUSIC_PRESETS.map((preset) => {
                            const selected = form.music.presetId === preset.id;
                            return (
                              <button
                                key={preset.id}
                                type="button"
                                onClick={() => {
                                  updateNested('music', 'presetId', preset.id);
                                  updateNested('music', 'title', preset.name);
                                }}
                                className={`rounded-2xl border p-3.5 text-left transition cursor-pointer flex items-center justify-between ${
                                  selected
                                    ? 'border-amber-500 bg-amber-50/70'
                                    : 'border-slate-200 bg-white hover:bg-slate-50'
                                }`}
                              >
                                <div>
                                  <p className="font-semibold text-sm text-slate-900">{preset.name}</p>
                                  <p className="text-xs text-slate-500">{preset.mood}</p>
                                </div>
                                {selected && <Check className="w-4 h-4 text-amber-600" />}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {form.music.type === 'upload' && (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center space-y-3">
                          <Music className="w-8 h-8 text-amber-600 mx-auto" />
                          <p className="text-xs text-slate-600">
                            Unggah file audio lagu pernikahan favorit Anda (MP3, M4A, OGG, WAV — maks. 20 MB).
                          </p>
                          <label className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer">
                            <Upload className="w-4 h-4" />
                            {uploadingField === 'music' ? 'Mengunggah Audio...' : 'Pilih File Audio'}
                            <input
                              type="file"
                              accept="audio/*"
                              className="hidden"
                              onChange={(e) =>
                                handleUpload(
                                  e.target.files?.[0],
                                  (url, originalName) => {
                                    updateNested('music', 'customUrl', url);
                                    updateNested('music', 'title', originalName.replace(/\.[^.]+$/, ''));
                                  },
                                  'music'
                                )
                              }
                            />
                          </label>
                          {form.music.customUrl && (
                            <p className="text-xs font-mono text-emerald-700 break-all">
                              File aktif: {form.music.customUrl}
                            </p>
                          )}
                        </div>
                      )}

                      {form.music.type === 'url' && (
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            URL File Audio (.mp3 / .m4a / .ogg)
                          </label>
                          <input
                            type="url"
                            value={form.music.customUrl || ''}
                            onChange={(e) => updateNested('music', 'customUrl', e.target.value)}
                            placeholder="https://example.com/lagu-pernikahan.mp3"
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                          />
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Judul Lagu Yang Ditampilkan
                          </label>
                          <input
                            type="text"
                            value={form.music.title || ''}
                            onChange={(e) => updateNested('music', 'title', e.target.value)}
                            placeholder="Contoh: Beautiful in White - Instrument"
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                          />
                        </div>
                        <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 pt-5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={form.music.autoplay !== false}
                            onChange={(e) => updateNested('music', 'autoplay', e.target.checked)}
                            className="rounded border-slate-300"
                          />
                          Otomatis Putar Saat Tamu Klik "Buka Undangan"
                        </label>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* TAB 7: WEDDING GIFT (REKENING & ALAMAT KADO) */}
              {activeTab === 'gift' && (
                <div className="space-y-5">
                  <label className="flex items-center gap-2.5 text-sm font-bold text-slate-900 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(form.gift?.enabled)}
                      onChange={(e) => updateNested('gift', 'enabled', e.target.checked)}
                      className="rounded border-slate-300"
                    />
                    Aktifkan Fitur Amplop Digital / Wedding Gift
                  </label>

                  {form.gift?.enabled && (
                    <>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Teks Pengantar Wedding Gift
                        </label>
                        <textarea
                          rows={2}
                          value={form.gift.introText || ''}
                          onChange={(e) => updateNested('gift', 'introText', e.target.value)}
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-amber-500"
                        />
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-sm text-slate-900">
                            Daftar Nomor Rekening / E-Wallet
                          </h4>
                          <button
                            type="button"
                            onClick={addGiftAccount}
                            className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" /> Tambah Rekening
                          </button>
                        </div>

                        {(form.gift.accounts || []).map((acc, idx) => (
                          <div
                            key={acc.id || idx}
                            className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-amber-700">
                                Rekening #{idx + 1}
                              </span>
                              <button
                                type="button"
                                onClick={() => removeGiftAccount(idx)}
                                className="text-rose-600 hover:bg-rose-100 rounded-lg p-1 cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div>
                                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                  Bank / E-Wallet
                                </label>
                                <select
                                  value={BANK_OPTIONS.includes(acc.bank) ? acc.bank : 'Lainnya'}
                                  onChange={(e) =>
                                    updateGiftAccount(
                                      idx,
                                      'bank',
                                      e.target.value === 'Lainnya' ? '' : e.target.value
                                    )
                                  }
                                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none"
                                >
                                  {BANK_OPTIONS.map((b) => (
                                    <option key={b} value={b}>
                                      {b}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                  Nomor Rekening / No HP
                                </label>
                                <input
                                  type="text"
                                  value={acc.accountNumber || ''}
                                  onChange={(e) =>
                                    updateGiftAccount(idx, 'accountNumber', e.target.value)
                                  }
                                  placeholder="8720194821"
                                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-mono outline-none"
                                />
                              </div>
                              <div>
                                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                  Atas Nama
                                </label>
                                <input
                                  type="text"
                                  value={acc.accountHolder || ''}
                                  onChange={(e) =>
                                    updateGiftAccount(idx, 'accountHolder', e.target.value)
                                  }
                                  placeholder="Nama pemilik rekening"
                                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none"
                                />
                              </div>
                            </div>
                            <div className="flex gap-2 items-center">
                              <input
                                type="text"
                                value={acc.qrisUrl || ''}
                                onChange={(e) => updateGiftAccount(idx, 'qrisUrl', e.target.value)}
                                placeholder="URL gambar QRIS (opsional)"
                                className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs outline-none"
                              />
                              <label className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-slate-50 cursor-pointer">
                                <Upload className="w-3.5 h-3.5" />
                                {uploadingField === `qris-${idx}` ? '...' : 'Upload QRIS'}
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) =>
                                    handleUpload(
                                      e.target.files?.[0],
                                      (url) => updateGiftAccount(idx, 'qrisUrl', url),
                                      `qris-${idx}`
                                    )
                                  }
                                />
                              </label>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Physical Gift Address */}
                      <div className="rounded-2xl border border-slate-200 p-4 space-y-3">
                        <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(form.gift.physicalGift?.enabled)}
                            onChange={(e) =>
                              updateNested('gift', 'physicalGift', {
                                ...(form.gift.physicalGift || {}),
                                enabled: e.target.checked,
                              })
                            }
                            className="rounded border-slate-300"
                          />
                          Tampilkan Alamat Pengiriman Kado Fisik
                        </label>
                        {form.gift.physicalGift?.enabled && (
                          <div className="space-y-3 pt-1">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <input
                                type="text"
                                value={form.gift.physicalGift.recipientName || ''}
                                onChange={(e) =>
                                  updateNested('gift', 'physicalGift', {
                                    ...form.gift.physicalGift,
                                    recipientName: e.target.value,
                                  })
                                }
                                placeholder="Nama Penerima Kado"
                                className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none"
                              />
                              <input
                                type="text"
                                value={form.gift.physicalGift.phone || ''}
                                onChange={(e) =>
                                  updateNested('gift', 'physicalGift', {
                                    ...form.gift.physicalGift,
                                    phone: e.target.value,
                                  })
                                }
                                placeholder="No. HP Penerima"
                                className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none"
                              />
                            </div>
                            <textarea
                              rows={2}
                              value={form.gift.physicalGift.address || ''}
                              onChange={(e) =>
                                updateNested('gift', 'physicalGift', {
                                  ...form.gift.physicalGift,
                                  address: e.target.value,
                                })
                              }
                              placeholder="Alamat lengkap pengiriman kado fisik..."
                              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none"
                            />
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* TAB 8: RSVP & WISHES LIST */}
              {activeTab === 'rsvp' && isEditing && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-slate-900">
                        Daftar RSVP &amp; Ucapan Tamu ({rsvps.length})
                      </h3>
                      <p className="text-xs text-slate-500">
                        Hadir: {rsvps.filter((r) => r.attendance === 'hadir').length} · Berhalangan:{' '}
                        {rsvps.filter((r) => r.attendance === 'tidak_hadir').length}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShareOpen(true)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-500 cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5" /> Generator Link Tamu
                      </button>
                      {rsvps.length > 0 && (
                        <button
                          type="button"
                          onClick={exportRsvpCsv}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" /> Export CSV
                        </button>
                      )}
                    </div>
                  </div>

                  {rsvps.length === 0 ? (
                    <p className="text-center text-sm text-slate-500 py-10 border border-dashed border-slate-300 rounded-2xl">
                      Belum ada tamu yang mengisi RSVP &amp; ucapan untuk undangan ini.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {rsvps.map((r) => (
                        <div
                          key={r.id}
                          className="rounded-2xl border border-slate-200 bg-slate-50 p-4 flex items-start justify-between gap-3"
                        >
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-bold text-sm text-slate-900">{r.name}</span>
                              <span
                                className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                                  r.attendance === 'hadir'
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : r.attendance === 'tidak_hadir'
                                    ? 'bg-rose-100 text-rose-700'
                                    : 'bg-amber-100 text-amber-800'
                                }`}
                              >
                                {r.attendance === 'hadir'
                                  ? `Hadir (${r.guestCount} org)`
                                  : r.attendance === 'tidak_hadir'
                                  ? 'Tidak Hadir'
                                  : 'Ragu'}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed">{r.message}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteRsvp(r.id)}
                            className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-100 cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Live Mobile Phone Preview */}
          {showLivePreview && (
            <div className="hidden xl:block xl:col-span-5">
              <div className="sticky top-24">
                <div className="flex items-center justify-between mb-2.5 px-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <Eye className="w-3.5 h-3.5 text-amber-600" />
                    Live Preview (Tampilan HP)
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    /u/{form.slug || 'preview'}
                  </span>
                </div>

                {/* Phone Bezel */}
                <div className="mx-auto w-full max-w-[390px] rounded-[42px] border-[10px] border-slate-900 bg-slate-900 shadow-2xl overflow-hidden">
                  <div className="h-6 bg-slate-900 flex items-center justify-center">
                    <span className="h-1.5 w-16 rounded-full bg-slate-700" />
                  </div>
                  <div className="h-[72vh] overflow-y-auto bg-white">
                    <InvitationRenderer
                      invitation={form}
                      rsvps={rsvps}
                      guestName="Tamu Kehormatan"
                      isPreview={true}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {shareOpen && (
        <ShareLinkModal invitation={form} onClose={() => setShareOpen(false)} />
      )}
    </AdminLayout>
  );
}
