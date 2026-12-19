import { ArrowLeft, ArrowRight, ArrowUpRight, Barbell, ClipboardText, InstagramLogo, Pause, Phone, Play, WhatsappLogo } from '@phosphor-icons/react';
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { COMMUNITY, aboutQuestions, drillCategories, grounds, guides, photo, pillars, programs, questions, welcome } from './content.js';
import { useContact, useSite } from './site.jsx';
import { api } from './api.js';
import { Community, Events, Management, MiniKickers, Partner } from './Sections.jsx';
import TrialForm from './TrialForm.jsx';
import { Footer, Go, Nav, PillButton } from './ui.jsx';

function Arrows({ onMove, label }) {
  return (
    <div className="arrows">
      <button onClick={() => onMove(-1)} aria-label={`Previous ${label}`}><ArrowLeft /></button>
      <button onClick={() => onMove(1)} aria-label={`Next ${label}`}><ArrowRight /></button>
    </div>
  );
}

function Announcement() {
  const { announcement } = useSite();
  if (!announcement?.on || !announcement.text) return null;
  return <p className="announce" role="status">{announcement.text}</p>;
}

function Hero() {
  const { hero } = useSite();
  const { whatsapp, instagram, tel } = useContact();
  return (
    <section className="hero" id="top">
      <img className="hero-img" src={hero.image} alt={hero.imageAlt || ''} fetchPriority="high" />
      <Nav />
      <div className="hero-copy">
        <h1>{hero.title}</h1>
        {hero.text && <p>{hero.text}</p>}
        <div className="row">
          <PillButton to={COMMUNITY}>Join the community</PillButton>
          <PillButton to="/#sports-management" light>Plan an event</PillButton>
        </div>
      </div>
      <div className="hero-card">
        <p>Talk to<br />our team</p>
        <div className="hero-contact">
          <Go to={whatsapp()} aria-label="WhatsApp"><WhatsappLogo weight="fill" /></Go>
          <Go to={instagram} aria-label="Instagram"><InstagramLogo /></Go>
          <a href={tel} aria-label="Call"><Phone weight="fill" /></a>
        </div>
      </div>
    </section>
  );
}

function Pillars() {
  return (
    <section className="pillars wrap" aria-labelledby="pillars-title">
      <div className="pillars-head">
        <h2 id="pillars-title">Sport for everyone in Vadodara</h2>
        <p className="lead">Hindustan United Sports is a sports community, an events team and a football academy. Play, compete, organise or learn: there is a place for you.</p>
      </div>
      <div className="pillar-grid">
        {pillars.map((p) => (
          <Go key={p.id} to={`/#${p.id}`} className="pillar">
            <img src={photo(p.img)} alt="" loading="lazy" />
            <span className="pillar-copy">
              <strong>{p.name}</strong>
              <span>{p.text}</span>
              <span className="pillar-link">{p.cta}<span className="dot dark"><ArrowUpRight weight="bold" /></span></span>
            </span>
          </Go>
        ))}
      </div>
    </section>
  );
}

function AcademyHead() {
  return (
    <header className="academy-head wrap" id="academy">
      <span className="crest-disc"><img src="/logo-white.webp" alt="" width="34" height="55" /></span>
      <div>
        <h2>Hindustan United Sports Football Academy</h2>
        <p className="lead">Licensed coaches, a pathway for every age and six grounds across Vadodara. The first session is free.</p>
      </div>
      <PillButton to="/#trial">Book a free trial</PillButton>
    </header>
  );
}

function PhotoCard({ img, tag, text, tall }) {
  return (
    <figure className={`photo-card${tall ? ' tall' : ''}`} key={img}>
      <img src={photo(img)} alt="" loading="lazy" />
      <span className="chip on-photo">{tag}</span>
      <figcaption>{text}</figcaption>
    </figure>
  );
}

function Welcome() {
  const [i, setI] = useState(0);
  const slide = welcome[i];
  return (
    <section className="welcome wrap">
      <PhotoCard {...slide.left} tall />
      <div className="welcome-copy">
        <div aria-live="polite"><h2>{slide.title}</h2><p>{slide.text}</p></div>
        <PillButton to="/#trial">Book a trial</PillButton>
        <Arrows label="story" onMove={(d) => setI((i + d + welcome.length) % welcome.length)} />
      </div>
      <PhotoCard {...slide.right} />
    </section>
  );
}

function Programs({ onEnrol }) {
  const [i, setI] = useState(1);
  const p = programs[i];
  return (
    <section className="programs wrap" id="programs">
      <div className="programs-copy">
        <span className="crest-disc"><img src="/logo-white.webp" alt="" width="34" height="55" /></span>
        <h2>A pathway for every player</h2>
        <p className="lead">Pick an age group to see how we train.</p>
        <div className="tabs" role="group" aria-label="Age group">
          {programs.map((x, n) => <button key={x.name} className="chip" aria-pressed={n === i} onClick={() => setI(n)}>{x.tab}</button>)}
        </div>
      </div>
      <article className="program-panel">
        <img key={p.img} src={photo(p.img)} alt={`${p.name} training`} loading="lazy" />
        <div aria-live="polite">
          <h3>{p.name}</h3>
          <p>{p.line}</p>
          <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
          <PillButton to="/#trial" onClick={() => onEnrol(p.name)}>Try this program</PillButton>
        </div>
      </article>
    </section>
  );
}

function Grounds() {
  return (
    <section className="grounds" id="grounds">
      <h2>Six grounds across Vadodara</h2>
      <p className="lead">Turf, school grounds and floodlit arenas, chosen for safety, quality and accessibility.</p>
      <div className="ground-grid">
        {grounds.map((g) => (
          <Go key={g.name} to={g.map} className={`ground${g.img ? '' : ' no-photo'}`} aria-label={`${g.name}, open in Google Maps`} title={g.address}>
            {g.img ? <img src={photo(g.img)} alt="" loading="lazy" /> : <img className="ground-crest" src="/logo-white.webp" alt="" loading="lazy" />}
            <span className="chip on-photo">{g.tag}</span>
            <span className="ground-label"><span>{g.name}<small>{g.area}, Vadodara</small></span><span className="dot dark"><ArrowUpRight weight="bold" /></span></span>
          </Go>
        ))}
      </div>
      <p className="ground-help">Not sure which ground suits you? Tell us your area when you book and we'll suggest one.</p>
    </section>
  );
}

function Dial() {
  const n = drillCategories.length;
  return (
    <svg className="dial" viewBox="0 0 120 120" role="img" aria-label={`254 drills in ${n} categories`}>
      {drillCategories.map(([key], i) => (
        <circle key={key} cx="60" cy="60" r="50" pathLength={n} strokeDasharray={`0.72 ${n - 0.72}`} strokeDashoffset={-i} transform="rotate(-90 60 60)" style={{ opacity: 0.25 + (0.75 * i) / (n - 1) }} />
      ))}
      <text x="60" y="64">254</text>
      <text x="60" y="78" className="small">drills</text>
    </svg>
  );
}

function Tools() {
  const { coaches } = useSite();
  return (
    <section className="tools wrap">
      <h2>Coaching that carries on after the session ends</h2>
      <div className="tools-grid">
        <Go to="/#coaches" className="tool-main">
          <img src={photo('photo_27')} alt="" loading="lazy" />
          <span className="faces">{coaches.slice(0, 4).map((c) => <img key={c.name} src={c.image} alt="" />)}</span>
          <span className="tool-main-copy"><strong>Licensed coaches</strong>Train with AIFF C and D licence holders</span>
          <span className="big-dot"><ArrowUpRight /></span>
        </Go>
        <Go to="/drills" className="tool-dial"><Dial /><strong>Drill library with step-by-step guides</strong></Go>
        <Go to="/player-report.html" className="tool-photo">
          <img src={photo('photo_10')} alt="" loading="lazy" />
          <span className="tool-icon"><ClipboardText /></span>
          <strong>Player test report</strong>
        </Go>
        <p className="statement">We give players <mark>structured</mark> training to raise their <mark>performance</mark> and the tools to practise at home.</p>
      </div>
    </section>
  );
}

function Plans() {
  return (
    <section className="plans">
      <h2>Find the right plan for your football journey</h2>
      <div className="plan-grid">
        <Go to="/30-day-plan.html" className="plan crest">
          <img className="plan-crest" src="/logo-white.webp" alt="" loading="lazy" />
          <span className="chip on-photo"><Barbell /> Train on your own</span>
          <strong>30-day training program</strong>
          <span className="plan-line">Technical, physical, mental and tactical work, day by day</span>
          <span className="plan-size"><b>4</b> weeks, tick off each day</span>
          <span className="big-dot"><ArrowUpRight /></span>
        </Go>
        <Go to="/u12-sessions/index.html" className="plan photo">
          <img className="plan-bg" src={photo('photo_26')} alt="" loading="lazy" />
          <span className="chip on-photo"><ClipboardText /> Under 12</span>
          <strong>U-12 session plans</strong>
          <span className="plan-line">Ready-to-run grassroots sessions with a drill timer</span>
          <span className="plan-size"><b>45</b> sessions, ready to open</span>
          <span className="big-dot"><ArrowUpRight /></span>
        </Go>
      </div>
    </section>
  );
}

function TodaysDrill() {
  const [drill, setDrill] = useState(null);
  useEffect(() => {
    let live = true;
    api('/drills/today').then((d) => live && setDrill(d)).catch(() => {});
    return () => { live = false; };
  }, []);
  const category = drill && drillCategories.find(([id]) => id === drill.category)?.[1];
  return (
    <article className="today">
      <h3>Today's drill</h3>
      {drill ? (
        <>
          <p className="today-title">{drill.title}</p>
          <p>{drill.desc}</p>
          <p className="today-tags">{[category, drill.minutes.toLowerCase(), drill.level].map((t) => <span key={t} className="chip on-photo">{t}</span>)}</p>
          <details><summary>How to do it</summary><ol>{drill.steps.map((s) => <li key={s}>{s}</li>)}</ol></details>
        </>
      ) : <p>A new drill every day, picked from our library.</p>}
      <PillButton to="/drills" light>See all drills</PillButton>
    </article>
  );
}

function Guides() {
  const [i, setI] = useState(0);
  const guide = guides[i];
  return (
    <section className="guides wrap" id="guides">
      <TodaysDrill />
      <div>
        <h2>Training guides</h2>
        <div className="tabs" role="group" aria-label="Guide">
          {guides.map((g, n) => <button key={g.tab} className="chip" aria-pressed={n === i} onClick={() => setI(n)}>{g.tab}</button>)}
        </div>
        <div aria-live="polite">
          <p className="lead">{guide.intro}</p>
          <ul className="guide-list">
            {guide.cards.map((c) => (
              <li key={c.title}><div><h3>{c.title}</h3><p>{c.text}</p></div><p className="guide-tags">{c.tags.map((t) => <span key={t}>{t}</span>)}</p></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Coaches() {
  const { coaches } = useSite();
  return (
    <section className="coaches wrap" id="coaches">
      <h2>Meet the coaches</h2>
      <div className="coach-grid">
        {coaches.map((c) => (
          <article key={c.name} className="coach">
            <img src={c.image} alt={c.name} loading="lazy" />
            <div>
              <span className="chip">{c.licence}</span>
              <h3>{c.name}</h3>
              <p className="role">{c.role}</p>
              <p>{c.bio}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Questions() {
  const { whatsapp } = useContact();
  return (
    <section className="questions wrap">
      <div>
        <h2>Quick answers from the training ground</h2>
        <p className="lead">Have a different question?</p>
        <PillButton to={whatsapp('Hi coach, I have a question')}>Ask a coach</PillButton>
      </div>
      <div className="answers">
        {questions.map(([q, a], i) => <details key={q} name="answers" open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </section>
  );
}

function AboutQuestions() {
  return (
    <section className="questions wrap" id="faq">
      <div>
        <h2>Questions about Hindustan United Sports</h2>
        <p className="lead">The short version of who we are, where we play and how to join.</p>
      </div>
      <div className="answers">
        {aboutQuestions.map(([q, a], i) => <details key={q} name="about" open={i === 0}><summary><h3>{q}</h3></summary><p>{a}</p></details>)}
      </div>
    </section>
  );
}

const GALLERY_SPEED = 40; // pixels per second

function Gallery() {
  const { gallery } = useSite();
  const strip = useRef(null);
  const held = useRef(false); // mouse over, finger down or keyboard focus
  const resumeAt = useRef(0); // lets a swipe or arrow click finish first
  const [playing, setPlaying] = useState(() => typeof matchMedia === 'function' && !matchMedia('(prefers-reduced-motion: reduce)').matches);

  // The photos are rendered twice; jumping back by one full set is invisible.
  const setWidth = () => strip.current.children[gallery.length].offsetLeft - strip.current.children[0].offsetLeft;
  const wait = (ms) => { resumeAt.current = performance.now() + ms; };

  useEffect(() => {
    if (!playing) return;
    const el = strip.current;
    let position = el.scrollLeft;
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const elapsed = Math.min(now - last, 100);
      last = now;
      if (held.current || now < resumeAt.current) {
        position = el.scrollLeft;
      } else {
        position += (GALLERY_SPEED * elapsed) / 1000;
        const width = setWidth();
        if (position >= width) position -= width;
        el.scrollLeft = position;
      }
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  const move = (d) => {
    const el = strip.current;
    const width = setWidth();
    wait(1500);
    if (d < 0 && el.scrollLeft < el.clientWidth) el.scrollLeft += width;
    if (d > 0 && el.scrollLeft >= width) el.scrollLeft -= width;
    el.scrollBy({ left: d * el.clientWidth * 0.7, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return (
    <section className="gallery" id="gallery">
      <div className="gallery-head wrap">
        <h2>Moments from Hindustan United</h2>
        <div className="row">
          <button className="pause" aria-label={playing ? 'Pause photos' : 'Play photos'} onClick={() => setPlaying(!playing)}>
            {playing ? <Pause weight="fill" /> : <Play weight="fill" />}
          </button>
          <Arrows label="photos" onMove={move} />
        </div>
      </div>
      <div
        className="strip" ref={strip} tabIndex="0" role="region" aria-label="Academy photos"
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') held.current = true; }}
        onPointerLeave={(e) => { if (e.pointerType === 'mouse') held.current = false; }}
        onTouchStart={() => { held.current = true; }}
        onTouchEnd={() => { held.current = false; wait(2500); }}
        onTouchCancel={() => { held.current = false; wait(2500); }}
        onFocus={(e) => { if (e.target.matches(':focus-visible')) held.current = true; }}
        onBlur={() => { held.current = false; }}
      >
        {[...gallery, ...gallery].map(({ src, alt }, i) => (
          <img key={i} src={src} alt={i < gallery.length ? alt : ''} loading="lazy" />
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const [program, setProgram] = useState(programs[1].name);
  const { hash, key } = useLocation();
  useEffect(() => {
    document.title = 'Hindustan United Sports | Sports Community, Events and Football Academy in Vadodara';
    // `key` changes on every click, so clicking the same link twice scrolls again.
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, key]);
  return (
    <>
      <main>
        <Announcement />
        <Hero />
        <Pillars />
        <Community />
        <Management />
        <Events />
        <AcademyHead />
        <Welcome />
        <Programs onEnrol={setProgram} />
        <MiniKickers />
        <Grounds />
        <Coaches />
        <Tools />
        <Plans />
        <Guides />
        <Questions />
        <Gallery />
        <section className="trial" id="trial">
          <div className="trial-copy">
            <img src={photo('photo_05')} alt="" loading="lazy" />
            <div>
              <h2>Book a free trial session</h2>
              <p>Book a session or reach out to our team. We'll guide you to the right program and ground.</p>
            </div>
          </div>
          <TrialForm program={program} onProgram={setProgram} />
        </section>
        <AboutQuestions />
        <Partner />
      </main>
      <Footer />
    </>
  );
}
