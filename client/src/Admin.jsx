import { useCallback, useEffect, useState } from 'react';
import { api } from './api.js';
import { Go } from './ui.jsx';

const STATUSES = { new: 'New', contacted: 'Contacted', booked: 'Booked', closed: 'Closed' };
const waNumber = (phone) => {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 ? `91${digits}` : digits;
};

function Login({ onDone }) {
  const [error, setError] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    try {
      await api('/admin/login', { method: 'POST', body: Object.fromEntries(new FormData(e.currentTarget)) });
      onDone();
    } catch (err) {
      setError(err.message);
    }
  };
  return (
    <form className="login" onSubmit={submit}>
      <img src="/logo-blue.webp" alt="" width="44" height="72" />
      <h1>Academy log in</h1>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required />
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="solid-btn">Log in</button>
    </form>
  );
}

export default function Admin() {
  const [filter, setFilter] = useState('');
  const [data, setData] = useState(null);
  const [loggedOut, setLoggedOut] = useState(false);
  const [error, setError] = useState('');

  const fail = (e) => (e.status === 401 ? setLoggedOut(true) : setError(e.message));
  const load = useCallback(async () => {
    try {
      setData(await api(`/admin/trials?status=${filter}`));
      setLoggedOut(false);
      setError('');
    } catch (e) {
      fail(e);
    }
  }, [filter]);
  useEffect(() => { document.title = 'Trial bookings | Hindustan United Sports'; load(); }, [load]);

  const act = async (path, options) => {
    try {
      await api(path, options);
      await load();
    } catch (e) {
      fail(e);
    }
  };
  const logOut = async () => {
    try {
      await api('/admin/logout', { method: 'POST' });
      setData(null);
      setLoggedOut(true);
    } catch (e) {
      fail(e);
    }
  };

  if (loggedOut) return <Login onDone={load} />;
  if (!data) return <p className="notice wrap">{error || 'Loading bookings…'}</p>;
  const total = Object.values(data.counts).reduce((a, b) => a + b, 0);

  return (
    <main className="admin wrap">
      <header>
        <h1>Trial bookings</h1>
        <div className="row"><Go to="/" className="text-btn">View website</Go><button className="text-btn" onClick={logOut}>Log out</button></div>
      </header>
      <div className="tabs" role="group" aria-label="Status">
        <button className="chip" aria-pressed={!filter} onClick={() => setFilter('')}>All {total}</button>
        {Object.entries(STATUSES).map(([id, label]) => (
          <button key={id} className="chip" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label} {data.counts[id] || 0}</button>
        ))}
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      {data.trials.length === 0 && <p className="notice">{filter ? 'No bookings with this status.' : 'No bookings yet. New requests from the website appear here.'}</p>}
      <ul className="bookings">
        {data.trials.map((t) => (
          <li key={t._id}>
            <div><strong>{t.playerName}, {t.age}</strong><span>{new Date(t.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</span></div>
            <div><b>{t.program}</b><span>{t.ground || 'Ground not chosen'}</span>{t.message && <p>{t.message}</p>}</div>
            <div><a href={`tel:${t.phone}`}>{t.phone}</a><Go to={`https://wa.me/${waNumber(t.phone)}`}>WhatsApp</Go></div>
            <div className="row">
              <select aria-label={`Status for ${t.playerName}`} value={t.status} onChange={(e) => act(`/admin/trials/${t._id}`, { method: 'PATCH', body: { status: e.target.value } })}>
                {Object.entries(STATUSES).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
              </select>
              <button className="text-btn" onClick={() => confirm(`Delete the booking for ${t.playerName}? This can't be undone.`) && act(`/admin/trials/${t._id}`, { method: 'DELETE' })}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
