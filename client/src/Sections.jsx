import { EnvelopeSimple, InstagramLogo, Phone, WhatsappLogo } from '@phosphor-icons/react';
import {
  COMMUNITY, EMAIL, MINI_KICKERS_INSTAGRAM, comingUp, community, eventFigures, events, management, miniKickers, partners, photo,
} from './content.js';
import { useContact } from './site.jsx';
import { Go, PillButton } from './ui.jsx';

function Points({ items, className = 'points' }) {
  return (
    <ul className={className}>
      {items.map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}
    </ul>
  );
}

export function MiniKickers() {
  const { whatsapp } = useContact();
  return (
    <section className="kickers" id="mini-kickers">
      <div className="kickers-top">
        <div>
          <h2>Mini Kickers: football for little feet</h2>
          <p className="kickers-intro">Our grassroots football and movement programme for young children in Vadodara. Fun first, ball mastery always.</p>
          {miniKickers.body.map((p) => <p key={p}>{p}</p>)}
          <div className="row">
            <PillButton to={whatsapp("Hi, I'd like to know about Mini Kickers")} light>Ask about Mini Kickers</PillButton>
            <Go to={MINI_KICKERS_INSTAGRAM} className="text-btn"><InstagramLogo /> @minikickersindia</Go>
          </div>
        </div>
        <img src={photo('photo_25')} alt="Three young players holding footballs" loading="lazy" />
      </div>
      <Points items={miniKickers.points} />
      <p className="kickers-grounds"><strong>Grounds near you:</strong> {miniKickers.grounds.join(', ')}.</p>
    </section>
  );
}

export function Events() {
  const showComingUp = Date.now() < new Date(comingUp.until).getTime();
  return (
    <section className="events wrap" id="events">
      <div className="events-head">
        <div>
          <h2>Events we’ve been part of</h2>
          <p className="lead">Camps, rides and tournaments that brought Vadodara out to play.</p>
        </div>
        <p>Every event is a chance for more people to try sport, and for families to see what grassroots sport can do. Here are some recent ones.</p>
      </div>
      {showComingUp && (
        <aside className="coming-up">
          <span className="chip">Coming up</span>
          <div><h3>{comingUp.name}</h3><p>{comingUp.text}</p></div>
        </aside>
      )}
      <div className="event-grid">
        {events.map((e) => (
          <article key={e.name} className="event">
            <span className="chip">{e.when}</span>
            <h3>{e.name}</h3>
            <p>{e.text}</p>
          </article>
        ))}
        <div className="event-figures">
          {eventFigures.map(([n, text]) => <p key={text}><b>{n}</b>{text}</p>)}
        </div>
      </div>
      <div className="row">
        <PillButton to="/#sports-management">Bring an event to your school or company</PillButton>
        <Go to={MINI_KICKERS_INSTAGRAM} className="text-btn">See more on Instagram</Go>
      </div>
    </section>
  );
}

export function Management() {
  const { whatsapp } = useContact();
  return (
    <section className="manage" id="sports-management">
      <div className="manage-head">
        <h2>Corporate sports events, leagues and tournaments, managed end to end</h2>
        <div>
          <p className="manage-intro">Corporate sports days, inter-company leagues and tournaments. We plan them, run them and look after every detail, so your people just play.</p>
          <p>Hindustan United Sports runs football coaching every week across Vadodara. Our main focus is corporates: sports days, team-building games, inter-department and inter-company leagues, and tournaments that bring teams together.</p>
          <p>We also manage and conduct leagues and tournaments for clubs, sports venues, schools and community groups. You tell us the goal and the audience. We handle the format, the venue, the people on the ground and the experience on the day.</p>
        </div>
      </div>
      <Points items={management.points} />
      <div className="manage-cta">
        <PillButton to={whatsapp("Hi, I'd like to discuss a sports event")}>Plan your event with us</PillButton>
        <p>Tell us the date, the number of participants and the sport, and we will come back with a plan.</p>
      </div>
    </section>
  );
}

export function Community() {
  const { instagram } = useContact();
  return (
    <section className="community wrap" id="community">
      <div className="community-copy">
        <h2>Building Vadodara’s biggest sports community</h2>
        <p className="lead">One city, one team. We want every child, parent, coach and weekend player in Vadodara to have a reason to step outside and play.</p>
        {community.body.map(([lead, text]) => <p key={lead}><strong>{lead}</strong> {text}</p>)}
      </div>
      <div className="community-side">
        <img src={photo('photo_15')} alt="Players with their families on the ground" loading="lazy" />
        <Points items={community.points} className="points compact" />
        <div className="community-cta">
          <PillButton to={COMMUNITY}>Join the community</PillButton>
          <p>Open to players of every age, parents, coaches and fans.</p>
          <Go to={instagram} className="text-btn"><InstagramLogo /> Follow us on Instagram</Go>
        </div>
      </div>
    </section>
  );
}

export function Partner() {
  const { whatsapp, phone, tel } = useContact();
  const subject = encodeURIComponent('Partnership with Hindustan United Sports');
  return (
    <section className="partner wrap" id="partner">
      <div>
        <h2>Partner with us</h2>
        <p className="lead">Grow sport in Vadodara with Hindustan United Sports.</p>
        <p>We work with corporates, schools, playgroups, clubs, sports venues and brands. Host a league, bring a camp to your campus, open your ground to our programmes or sponsor a community event. Tell us what you have in mind and we will shape it with you.</p>
        <div className="row">
          <PillButton to={`mailto:${EMAIL}?subject=${subject}`}>Partner with us</PillButton>
          <PillButton to={whatsapp("Hi, I'd like to partner with Hindustan United Sports")} light>WhatsApp us</PillButton>
        </div>
      </div>
      <div className="partner-side">
        <Points items={partners} className="points compact" />
        <p className="partner-contact">
          <a href={tel}><Phone /> {phone}</a>
          <Go to={whatsapp("Hi, I'd like to partner with Hindustan United Sports")}><WhatsappLogo /> WhatsApp</Go>
          <a href={`mailto:${EMAIL}`}><EnvelopeSimple /> {EMAIL}</a>
        </p>
      </div>
    </section>
  );
}
