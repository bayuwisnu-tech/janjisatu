import React, { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { api } from '../utils/api';
import InvitationRenderer from '../components/InvitationRenderer';
import { AlertCircle, ArrowLeft, Loader2 } from 'lucide-react';

export default function PublicInvitation() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const guestName = searchParams.get('to') || '';
  const isPreview = searchParams.get('preview') === '1';

  const [invitation, setInvitation] = useState(null);
  const [rsvps, setRsvps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    api
      .getPublicInvitation(slug, isPreview)
      .then((res) => {
        if (!active) return;
        setInvitation(res.invitation);
        setRsvps(res.rsvps || []);
        document.title = `${res.invitation.title} — Undangan Pernikahan`;
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Undangan tidak ditemukan.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug, isPreview]);

  const handleSubmitRsvp = async (payload) => {
    const created = await api.submitRsvp(slug, payload);
    setRsvps((prev) => [created, ...prev]);
    return created;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 text-slate-200 gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-amber-400" />
        <p className="text-sm tracking-wide">Membuka undangan...</p>
      </div>
    );
  }

  if (error || !invitation) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 p-6">
        <div className="max-w-md w-full rounded-3xl border border-slate-800 bg-slate-900 p-8 text-center">
          <AlertCircle className="w-12 h-12 text-rose-400 mx-auto mb-3" />
          <h1 className="text-xl font-bold mb-2">Undangan Tidak Tersedia</h1>
          <p className="text-sm text-slate-400 mb-6">{error || 'Tautan undangan tidak valid atau sudah dihapus.'}</p>
          <Link
            to="/admin"
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-300"
          >
            <ArrowLeft className="w-4 h-4" />
            Ke Dashboard Admin
          </Link>
        </div>
      </div>
    );
  }

  return (
    <InvitationRenderer
      invitation={invitation}
      rsvps={rsvps}
      guestName={guestName}
      onSubmitRsvp={handleSubmitRsvp}
    />
  );
}
