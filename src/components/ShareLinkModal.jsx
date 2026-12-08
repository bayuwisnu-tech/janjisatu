import React, { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, MessageSquare, Share2, Users, X } from 'lucide-react';
import { buildInvitationShareUrl, formatWhatsAppMessage } from '../utils/formatters';

export default function ShareLinkModal({ invitation, onClose }) {
  const [guestListText, setGuestListText] = useState(
    'Bapak Budi Santoso & Keluarga\nIbu Siti Aminah\nRekan Kerja Divisi Kreatif'
  );
  const [template, setTemplate] = useState(
    invitation?.whatsappTemplate ||
      `Kepada Yth.\nBapak/Ibu/Saudara/i *{nama}*\n\nTanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:\n\n*{mempelai}*\n\nSilakan buka undangan digital kami melalui tautan berikut:\n{link}\n\nTerima kasih atas doa restunya.`
  );
  const [copiedId, setCopiedId] = useState('');

  const coupleName = `${invitation?.bride?.nickname || 'Mempelai Wanita'} & ${
    invitation?.groom?.nickname || 'Mempelai Pria'
  }`;
  const baseUrl = buildInvitationShareUrl(invitation?.slug || '');

  const guestEntries = useMemo(() => {
    return guestListText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((name, idx) => {
        const url = buildInvitationShareUrl(invitation?.slug || '', name);
        const waMessage = formatWhatsAppMessage(template, {
          guestName: name,
          coupleName,
          link: url,
        });
        return {
          id: `g-${idx}`,
          name,
          url,
          waMessage,
          waLink: `https://wa.me/?text=${encodeURIComponent(waMessage)}`,
        };
      });
  }, [guestListText, template, invitation?.slug, coupleName]);

  const copyText = async (text, id) => {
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
    setCopiedId(id);
    setTimeout(() => setCopiedId(''), 2000);
  };

  if (!invitation) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">Bagikan Link Undangan — {coupleName}</h2>
              <p className="text-xs text-slate-500">
                Salin link umum atau buat link personalisasi nama tamu untuk WhatsApp
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Base Link */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Link Undangan Utama
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                readOnly
                value={baseUrl}
                className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-mono text-slate-700"
              />
              <button
                type="button"
                onClick={() => copyText(baseUrl, 'base')}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                {copiedId === 'base' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedId === 'base' ? 'Tersalin!' : 'Salin Link'}
              </button>
              <a
                href={baseUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <ExternalLink className="w-4 h-4" /> Buka
              </a>
            </div>
          </div>

          {/* Personalized Bulk Guest Generator */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5">
                <Users className="w-4 h-4 text-amber-600" />
                Daftar Nama Tamu (1 nama per baris)
              </label>
              <textarea
                rows={6}
                value={guestListText}
                onChange={(e) => setGuestListText(e.target.value)}
                placeholder={'Bapak Hendra & Keluarga\nIbu Ratna\nSahabat Kampus'}
                className="w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5">
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                Template Pesan WhatsApp
              </label>
              <textarea
                rows={6}
                value={template}
                onChange={(e) => setTemplate(e.target.value)}
                className="w-full rounded-xl border border-slate-300 p-3 text-xs leading-relaxed outline-none focus:border-amber-500"
              />
              <p className="text-[11px] text-slate-400 mt-1">
                Gunakan variabel <code>{'{nama}'}</code>, <code>{'{mempelai}'}</code>, dan <code>{'{link}'}</code>.
              </p>
            </div>
          </div>

          {/* Generated Guest Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Hasil Link Personalisasi ({guestEntries.length} Tamu)
            </h3>
            <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
              {guestEntries.map((g) => (
                <div
                  key={g.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-sm text-slate-900 truncate">{g.name}</p>
                    <p className="text-xs font-mono text-slate-500 truncate">{g.url}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => copyText(g.url, `link-${g.id}`)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      {copiedId === `link-${g.id}` ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      Link
                    </button>
                    <button
                      type="button"
                      onClick={() => copyText(g.waMessage, `msg-${g.id}`)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      {copiedId === `msg-${g.id}` ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      Pesan
                    </button>
                    <a
                      href={g.waLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
                    >
                      Kirim WA
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
