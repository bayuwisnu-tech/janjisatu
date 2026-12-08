import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Calendar,
  CopyPlus,
  Edit3,
  ExternalLink,
  Eye,
  HeartHandshake,
  Loader2,
  MessageSquareHeart,
  Palette,
  Plus,
  Search,
  Share2,
  Sparkles,
  Trash2,
  Users,
} from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import ShareLinkModal from '../components/ShareLinkModal';
import { api } from '../utils/api';
import { getThemeById } from '../data/themes';
import { formatIndonesianDate, getPrimaryEvent } from '../utils/formatters';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all'); // 'all' | 'custom' | 'demo'
  const [shareTarget, setShareTarget] = useState(null);
  const [busyId, setBusyId] = useState('');

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await api.getOverview();
      setData(res);
    } catch (err) {
      if (err.status === 401) {
        navigate('/admin/login');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDuplicate = async (inv) => {
    setBusyId(inv.id);
    try {
      const copy = await api.duplicateInvitation(inv.id);
      navigate(`/admin/edit/${copy.id}`);
    } catch (err) {
      alert(err.message || 'Gagal menduplikat undangan.');
    } finally {
      setBusyId('');
    }
  };

  const handleDelete = async (inv) => {
    if (!window.confirm(`Hapus undangan "${inv.title}" secara permanen?`)) return;
    setBusyId(inv.id);
    try {
      await api.deleteInvitation(inv.id);
      await loadData();
    } catch (err) {
      alert(err.message || 'Gagal menghapus undangan.');
    } finally {
      setBusyId('');
    }
  };

  const filteredInvitations = useMemo(() => {
    const list = data?.invitations || [];
    return list.filter((inv) => {
      if (filterType === 'custom' && inv.isDemo) return false;
      if (filterType === 'demo' && !inv.isDemo) return false;
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        inv.title?.toLowerCase().includes(q) ||
        inv.slug?.toLowerCase().includes(q) ||
        inv.themeId?.toLowerCase().includes(q) ||
        inv.bride?.fullName?.toLowerCase().includes(q) ||
        inv.groom?.fullName?.toLowerCase().includes(q)
      );
    });
  }, [data?.invitations, filterType, search]);

  const stats = data?.stats || {
    totalInvitations: 0,
    customInvitations: 0,
    totalViews: 0,
    totalRsvps: 0,
    attendingGuests: 0,
  };

  return (
    <AdminLayout
      title="Dashboard Undangan"
      subtitle="Kelola seluruh undangan klien & 13 demo tema pernikahan dalam satu tempat"
      actions={
        <>
          <Link
            to="/admin/themes"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Palette className="w-4 h-4 text-amber-600" />
            Lihat 13 Tema
          </Link>
          <Link
            to="/admin/create"
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-slate-800 shadow"
          >
            <Plus className="w-4 h-4" />
            Buat Undangan
          </Link>
        </>
      }
    >
      {loading ? (
        <div className="flex items-center justify-center py-24 text-slate-500 gap-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          Memuat data dashboard...
        </div>
      ) : (
        <div className="space-y-7">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                label: 'Total Undangan',
                value: stats.totalInvitations,
                sub: `${stats.customInvitations} undangan kustom + ${stats.totalInvitations - stats.customInvitations} demo`,
                icon: HeartHandshake,
                accent: 'bg-amber-100 text-amber-700',
              },
              {
                label: 'Total Kunjungan',
                value: stats.totalViews.toLocaleString('id-ID'),
                sub: 'Akumulasi kunjungan link',
                icon: Eye,
                accent: 'bg-sky-100 text-sky-700',
              },
              {
                label: 'Ucapan & RSVP',
                value: stats.totalRsvps,
                sub: 'Konfirmasi tamu tersimpan',
                icon: MessageSquareHeart,
                accent: 'bg-rose-100 text-rose-700',
              },
              {
                label: 'Tamu Hadir',
                value: stats.attendingGuests,
                sub: 'Total konfirmasi kehadiran',
                icon: Users,
                accent: 'bg-emerald-100 text-emerald-700',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {card.label}
                    </span>
                    <div className={`rounded-xl p-2 ${card.accent}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-2xl sm:text-3xl font-bold text-slate-900">{card.value}</p>
                  <p className="text-xs text-slate-500 mt-1">{card.sub}</p>
                </div>
              );
            })}
          </div>

          {/* Search & Filter Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl p-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari nama mempelai, slug link, atau tema..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2 text-sm outline-none focus:bg-white focus:border-amber-500"
              />
            </div>

            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
              {[
                { key: 'all', label: `Semua (${data?.invitations?.length || 0})` },
                {
                  key: 'custom',
                  label: `Klien (${(data?.invitations || []).filter((i) => !i.isDemo).length})`,
                },
                {
                  key: 'demo',
                  label: `Demo (${(data?.invitations || []).filter((i) => i.isDemo).length})`,
                },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilterType(tab.key)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    filterType === tab.key
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Invitations List */}
          {filteredInvitations.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <Sparkles className="w-10 h-10 text-amber-400 mx-auto mb-3" />
              <h3 className="font-bold text-slate-900 mb-1">Belum ada undangan ditemukan</h3>
              <p className="text-sm text-slate-500 mb-5">
                Buat undangan baru dari form input atau duplikat salah satu dari 10 tema demo.
              </p>
              <Link
                to="/admin/create"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
              >
                <Plus className="w-4 h-4" /> Buat Undangan Pertama
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredInvitations.map((inv) => {
                const theme = getThemeById(inv.themeId);
                const primaryEv = getPrimaryEvent(inv);
                const modeLabel =
                  inv.eventMode === 'akad'
                    ? 'Akad Saja'
                    : inv.eventMode === 'resepsi'
                    ? 'Resepsi Saja'
                    : 'Akad & Resepsi';

                return (
                  <div
                    key={inv.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                            {inv.isDemo ? (
                              <span className="rounded-full bg-indigo-100 text-indigo-700 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                                Demo Tema
                              </span>
                            ) : (
                              <span className="rounded-full bg-emerald-100 text-emerald-700 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                                Undangan Klien
                              </span>
                            )}
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                                inv.status === 'published'
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-slate-200 text-slate-600'
                              }`}
                            >
                              {inv.status === 'published' ? 'Aktif' : 'Draft'}
                            </span>
                            <span className="rounded-full bg-slate-100 text-slate-600 px-2.5 py-0.5 text-[10px] font-medium">
                              {modeLabel}
                            </span>
                          </div>
                          <h3 className="font-playfair text-xl font-bold text-slate-900 truncate">
                            {inv.title}
                          </h3>
                          <p className="text-xs font-mono text-slate-500 mt-0.5 truncate">
                            /u/{inv.slug}
                          </p>
                        </div>

                        {/* Theme Swatch Pill */}
                        <div className="shrink-0 flex flex-col items-end">
                          <div className="flex items-center -space-x-1 mb-1">
                            {theme.swatch.map((c, i) => (
                              <span
                                key={i}
                                className="h-4 w-4 rounded-full border border-white shadow-xs"
                                style={{ backgroundColor: c }}
                              />
                            ))}
                          </div>
                          <span className="text-[11px] font-semibold text-slate-600">
                            {theme.name}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500 pt-2 border-t border-slate-100">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-amber-600" />
                          {formatIndonesianDate(primaryEv?.date)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5 text-sky-600" />
                          {inv.views || 0} views
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MessageSquareHeart className="w-3.5 h-3.5 text-rose-500" />
                          {inv.rsvpCount || 0} ucapan
                        </span>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
                      <Link
                        to={`/admin/edit/${inv.id}`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        Edit Isi
                      </Link>
                      <button
                        type="button"
                        onClick={() => setShareTarget(inv)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        Share Link
                      </button>
                      <a
                        href={`/u/${inv.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Buka
                      </a>
                      <button
                        type="button"
                        disabled={busyId === inv.id}
                        onClick={() => handleDuplicate(inv)}
                        title="Duplikat menjadi undangan baru"
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
                      >
                        <CopyPlus className="w-3.5 h-3.5" />
                        Duplikat
                      </button>
                      <button
                        type="button"
                        disabled={busyId === inv.id}
                        onClick={() => handleDelete(inv)}
                        title="Hapus undangan"
                        className="ml-auto inline-flex items-center justify-center rounded-xl border border-rose-200 bg-rose-50 p-1.5 text-rose-600 hover:bg-rose-100 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {shareTarget && (
        <ShareLinkModal invitation={shareTarget} onClose={() => setShareTarget(null)} />
      )}
    </AdminLayout>
  );
}
