import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, KeyRound, Save, ShieldCheck } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { api } from '../utils/api';

export default function AdminSettings() {
  const navigate = useNavigate();
  const [brandName, setBrandName] = useState('Janji Kita');
  const [newPassword, setNewPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .me()
      .then((res) => {
        setBrandName(res.brandName || 'Janji Kita');
      })
      .catch((err) => {
        if (err.status === 401) navigate('/admin/login');
      });
  }, [navigate]);

  const handleSave = async (e) => {
    e.preventDefault();
    setNotice('');
    setError('');
    setSaving(true);
    try {
      await api.updateSettings({
        brandName,
        newPassword: newPassword.trim() || undefined,
      });
      setNewPassword('');
      setNotice('Pengaturan admin berhasil diperbarui.');
    } catch (err) {
      setError(err.message || 'Gagal menyimpan pengaturan.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout
      title="Pengaturan Administrator"
      subtitle="Atur nama brand dan keamanan akun dashboard Anda"
    >
      <div className="max-w-xl rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-amber-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900">Profil &amp; Keamanan Admin</h2>
            <p className="text-xs text-slate-500">Username default: admin</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Nama Brand / Studio Undangan
            </label>
            <input
              type="text"
              required
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5">
              <KeyRound className="w-3.5 h-3.5 text-amber-600" />
              Password Admin Baru (kosongkan jika tidak ingin mengubah)
            </label>
            <input
              type="password"
              minLength={4}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Minimal 4 karakter"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-amber-500"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-xs text-rose-700">
              {error}
            </p>
          )}
          {notice && (
            <p className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs text-emerald-700 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> {notice}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Menyimpan...' : 'Simpan Pengaturan'}
          </button>
        </form>
      </div>
    </AdminLayout>
  );
}
