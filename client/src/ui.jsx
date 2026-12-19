import { ArrowUpRight, EnvelopeSimple, InstagramLogo, List, MagnifyingGlass, Phone, UsersThree, WhatsappLogo, X } from '@phosphor-icons/react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { COMMUNITY, EMAIL, nav } from './content.js';
import { useContact } from './site.jsx';

// App pages use the router; the standalone .html tools and outside links are plain links.
export function Go({ to, children, ...rest }) {
  if (to.startsWith('/') && !to.includes('.html')) return <Link to={to} {...rest}>{children}</Link>;
  const outside = to.startsWith('http');
  return <a href={to} {...(outside && { target: '_blank', rel: 'noreferrer' })} {...rest}>{children}</a>;
}

export function PillButton({ to, children, light, ...rest }) {
  return (
    <Go to={to} className={`pill-btn${light ? ' light' : ''}`} {...rest}>
      {children}<span className="dot"><ArrowUpRight weight="bold" /></span>
    </Go>
  );
}

const menuLinks = [['Community', '/#community'], ['Sports events', '/#sports-management'], ['Past events', '/#events'], ['Football academy', '/#academy'], ['Mini Kickers', '/#mini-kickers'], ['Drills', '/drills'], ['Gallery', '/#gallery'], ['Partner with us', '/#partner'], ['Book a trial', '/#trial']];

export function Nav({ solid }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const search = (e) => {
    e.preventDefault();
    const q = new FormData(e.currentTarget).get('q').trim();
    navigate(q ? `/drills?q=${encodeURIComponent(q)}` : '/drills');
  };
  return (
    <header className={`nav${solid ? ' solid' : ''}`} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <nav className="nav-links" aria-label="Main">
        {nav.map(([label, to]) => <Go key={to} to={to} className="chip">{label}</Go>)}
      </nav>
      <Go to="/#top" className="notch" aria-label="Hindustan United, home">
        {!solid && (
          <svg viewBox="0 0 260 72" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0H260C232 0 226 10 214 28L200 52C191 67 183 72 168 72H92C77 72 69 67 60 52L46 28C34 10 28 0 0 0Z" />
          </svg>
        )}
        <img src="/logo-blue.webp" alt="" width="29" height="46" />
        <span>Hindustan United</span>
      </Go>
      <div className="nav-tools">
        <form className="search" role="search" onSubmit={search}>
          <input name="q" aria-label="Search drills" placeholder="Search drills" maxLength="60" />
          <button aria-label="Search"><MagnifyingGlass weight="bold" /></button>
        </form>
        <PillButton to={COMMUNITY}>Join the community</PillButton>
        <button className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <List />}
        </button>
      </div>
      {open && (
        <nav className="menu" aria-label="Menu" onClick={() => setOpen(false)}>
          {menuLinks.map(([label, to]) => <Go key={to} to={to}>{label}</Go>)}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const { whatsapp, phone, tel, instagram } = useContact();
  return (
    <footer className="footer">
      <div className="footer-top">
        <img src="/logo-white.webp" alt="Hindustan United crest" width="72" height="116" loading="lazy" />
        <nav aria-label="What we do">
          <h2>What we do</h2>
          <Go to="/#community">Sports community</Go>
          <Go to="/#sports-management">Sports events</Go>
          <Go to="/#events">Past events</Go>
          <Go to="/#academy">Football academy</Go>
          <Go to="/#partner">Partner with us</Go>
        </nav>
        <nav aria-label="Academy">
          <h2>Academy</h2>
          <Go to="/#programs">Programs</Go>
          <Go to="/#mini-kickers">Mini Kickers</Go>
          <Go to="/#grounds">Grounds</Go>
          <Go to="/#coaches">Coaches</Go>
          <Go to="/#gallery">Gallery</Go>
        </nav>
        <nav aria-label="Training tools">
          <h2>Train</h2>
          <Go to="/drills">Drill library</Go>
          <Go to="/#guides">Training guides</Go>
          <Go to="/30-day-plan.html">30-day plan</Go>
          <Go to="/u12-sessions/index.html">U-12 session plans</Go>
          <Go to="/player-report.html">Player test report</Go>
        </nav>
        <nav aria-label="Contact">
          <h2>Contact</h2>
          <Go to={whatsapp()}><WhatsappLogo /> WhatsApp</Go>
          <a href={tel}><Phone /> {phone}</a>
          <Go to={instagram}><InstagramLogo /> Instagram</Go>
          <Go to={COMMUNITY}><UsersThree /> Join our community</Go>
          <a href={`mailto:${EMAIL}`}><EnvelopeSimple /> {EMAIL}</a>
        </nav>
      </div>
      <p>© {new Date().getFullYear()} Hindustan United Sports, Vadodara, Gujarat. Established 2024.</p>
    </footer>
  );
}
