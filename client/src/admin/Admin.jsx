import './admin.css';
import {
  ArrowSquareOut, Barbell, CalendarCheck, ClipboardText, Gear, Images, List, SignOut, SquaresFour, UsersThree, X,
} from '@phosphor-icons/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { api } from '../api.js';
import Bookings from './Bookings.jsx';
import Coaches from './Coaches.jsx';
import Gallery from './Gallery.jsx';
import { AdminContext } from './kit.jsx';
import Overview from './Overview.jsx';
import { Players, Reports } from './People.jsx';
import Settings from './Settings.jsx';

const pages = [
  ['', 'Overview', SquaresFour],
  ['bookings', 'Trial bookings', CalendarCheck],
  ['gallery', 'Gallery', Images],
  ['coaches', 'Coaches', UsersThree],
  ['settings', 'Website settings', Gear],
  ['players', '30-day plan players', Barbell],
  ['reports', 'Player reports', ClipboardText],
];

function Login({ onDone }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => { document.title = 'Log in | Hindustan United admin'; }, []);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api('/admin/login', { method: 'POST', body: Object.fromEntries(new FormData(e.currentTarget)) });
      onDone();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };
  return (
    <main className="adm-login">
      <form onSubmit={submit}>
        <img src="/logo-blue.webp" alt="" width="50" height="80" />
        <h1>Academy admin</h1>
        <p>Log in to manage bookings, photos and the website.</p>
        <div className="adm-field">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required autoFocus />
        </div>
        {error && <p className="adm-error" role="alert">{error}</p>}
        <button className="adm-btn primary" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
      </form>
    </main>
  );
}

export default function Admin() {
  const [session, setSession] = useState('checking'); // checking | in | out
  const [menu, setMenu] = useState(false);
  const [message, setMessage] = useState(null);
  const timer = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    api('/admin/overview').then(() => setSession('in'), (e) => setSession(e.status === 401 ? 'out' : 'in'));
  }, []);
  useEffect(() => setMenu(false), [pathname]);

  const toast = useCallback((text, tone = 'ok') => {
    clearTimeout(timer.current);
    setMessage({ text, tone });
    timer.current = setTimeout(() => setMessage(null), 3500);
  }, []);
  const context = useMemo(() => ({ loggedOut: () => setSession('out'), toast }), [toast]);

  const logOut = async () => {
    await api('/admin/logout', { method: 'POST' }).catch(() => {});
    setSession('out');
  };

  if (session === 'checking') return <p className="adm-empty adm-boot">Loading…</p>;
  if (session === 'out') return <Login onDone={() => setSession('in')} />;

  return (
    <AdminContext.Provider value={context}>
      <div className="adm">
        <aside className={`adm-side${menu ? ' open' : ''}`}>
          <div className="adm-brand">
            <img src="/logo-white.webp" alt="" width="31" height="50" />
            <span>Hindustan United<small>Admin</small></span>
            <button className="adm-menu-btn" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>
              {menu ? <X /> : <List />}
            </button>
          </div>
          <nav aria-label="Admin">
            {pages.map(([path, label, Icon]) => (
              <NavLink key={path} to={`/admin/${path}`} end={!path}><Icon />{label}</NavLink>
            ))}
          </nav>
          <div className="adm-side-foot">
            <a href="/" target="_blank" rel="noreferrer"><ArrowSquareOut />View website</a>
            <button onClick={logOut}><SignOut />Log out</button>
          </div>
        </aside>
        <main className="adm-main">
          <Routes>
            <Route index element={<Overview />} />
            <Route path="bookings" element={<Bookings />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="coaches" element={<Coaches />} />
            <Route path="settings" element={<Settings />} />
            <Route path="players" element={<Players />} />
            <Route path="reports" element={<Reports />} />
            <Route path="*" element={<Overview />} />
          </Routes>
        </main>
        {message && <p className={`adm-toast ${message.tone}`} role="status">{message.text}</p>}
      </div>
    </AdminContext.Provider>
  );
}
