import { DownloadSimple, MagnifyingGlass } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Loading, PageHead, useAdmin, useAdminApi, useLoad, when } from './kit.jsx';

const STATUSES = { new: 'New', contacted: 'Contacted', booked: 'Booked', closed: 'Closed' };
const waNumber = (phone) => {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 ? `91${digits}` : digits;
};

function downloadCsv(trials) {
  // A leading ' stops spreadsheet apps treating text such as =SUM() as a formula.
  const cell = (v) => `"${String(v ?? '').replace(/^([=+\-@])/, "'$1").replace(/"/g, '""')}"`;
  const rows = [['Date', 'Player', 'Age', 'Phone', 'Program', 'Ground', 'Message', 'Status'],
    ...trials.map((t) => [when(t.createdAt), t.playerName, t.age, t.phone, t.program, t.ground, t.message, STATUSES[t.status]])];
  const url = URL.createObjectURL(new Blob([`\uFEFF${rows.map((r) => r.map(cell).join(',')).join('\r\n')}`], { type: 'text/csv' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `trial-bookings-${new Date().toISOString().slice(0, 10)}.csv` });
  a.click();
  URL.revokeObjectURL(url);
}

export default function Bookings() {
  const [params, setParams] = useSearchParams();
  const status = params.get('status') || '';
  const q = params.get('q') || '';
  const [search, setSearch] = useState(q);
  const { data, error, reload } = useLoad(`/admin/trials?${new URLSearchParams({ status, q })}`);
  const call = useAdminApi();
  const { toast } = useAdmin();

  // Search as the person types, after a short pause.
  useEffect(() => {
    const t = setTimeout(() => setParams((p) => { const n = new URLSearchParams(p); if (search.trim()) n.set('q', search.trim()); else n.delete('q'); return n; }, { replace: true }), 300);
    return () => clearTimeout(t);
  }, [search, setParams]);

  const setStatus = (s) => setParams((p) => { const n = new URLSearchParams(p); if (s) n.set('status', s); else n.delete('status'); return n; });
  const act = async (path, options, done) => {
    try { await call(path, options); toast(done); reload(); } catch (e) { if (e.status !== 401) toast(e.message, 'bad'); }
  };
  const total = data ? Object.values(data.counts).reduce((a, b) => a + b, 0) : 0;

  return (
    <>
      <PageHead title="Trial bookings" intro="Requests from the booking form on the website.">
        <button className="adm-btn" disabled={!data?.trials.length} onClick={() => downloadCsv(data.trials)}><DownloadSimple />Download spreadsheet</button>
      </PageHead>
      <div className="adm-toolbar">
        <label className="adm-search"><MagnifyingGlass /><span className="sr">Search bookings</span>
          <input type="search" placeholder="Search by name or phone" value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
        <div className="adm-tabs" role="group" aria-label="Status">
          <button aria-pressed={!status} onClick={() => setStatus('')}>All <b>{total}</b></button>
          {Object.entries(STATUSES).map(([id, label]) => (
            <button key={id} aria-pressed={status === id} onClick={() => setStatus(id)}>{label} <b>{data?.counts[id] || 0}</b></button>
          ))}
        </div>
      </div>
      {!data ? <Loading error={error} onRetry={reload} /> : data.trials.length === 0 ? (
        <p className="adm-empty">{q ? `No bookings match “${q}”.` : status ? 'No bookings with this status.' : 'No bookings yet. New requests from the website appear here.'}</p>
      ) : (
        <div className="adm-card flush">
          <table className="adm-table">
            <thead><tr><th>Player</th><th>Program</th><th>Contact</th><th>Status</th><th><span className="sr">Actions</span></th></tr></thead>
            <tbody>
              {data.trials.map((t) => (
                <tr key={t._id}>
                  <td><strong>{t.playerName}, {t.age}</strong><small>{when(t.createdAt)}</small></td>
                  <td>{t.program}<small>{t.ground || 'Ground not chosen'}</small>{t.message && <p className="adm-note">{t.message}</p>}</td>
                  <td><a href={`tel:${t.phone}`}>{t.phone}</a><small><a href={`https://wa.me/${waNumber(t.phone)}`} target="_blank" rel="noreferrer">WhatsApp</a></small></td>
                  <td>
                    <select aria-label={`Status for ${t.playerName}`} className={`adm-status ${t.status}`} value={t.status}
                      onChange={(e) => act(`/admin/trials/${t._id}`, { method: 'PATCH', body: { status: e.target.value } }, `Marked as ${STATUSES[e.target.value].toLowerCase()}`)}>
                      {Object.entries(STATUSES).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
                    </select>
                  </td>
                  <td className="adm-actions">
                    <button className="adm-link danger" onClick={() => confirm(`Delete the booking for ${t.playerName}? This can't be undone.`) && act(`/admin/trials/${t._id}`, { method: 'DELETE' }, 'Booking deleted')}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
