import { ArrowRight } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { Loading, PageHead, useLoad, when } from './kit.jsx';

function Stat({ value, label, note, to }) {
  return (
    <Link to={to} className="adm-stat">
      <strong>{value}</strong>
      <span>{label}</span>
      {note && <small>{note}</small>}
    </Link>
  );
}

export default function Overview() {
  const { data, error, reload } = useLoad('/admin/overview');
  return (
    <>
      <PageHead title="Overview" intro="What's happening at the academy." />
      {!data ? <Loading error={error} onRetry={reload} /> : (
        <>
          <div className="adm-stats">
            <Stat to="/admin/bookings?status=new" value={data.newTrials} label="New trial bookings" note={`${data.weekTrials} in the last 7 days`} />
            <Stat to="/admin/bookings" value={data.totalTrials} label="All trial bookings" />
            <Stat to="/admin/players" value={data.players} label="30-day plan players" note={`${data.activePlayers} active this week`} />
            <Stat to="/admin/reports" value={data.reports} label="Player reports" />
          </div>

          <div className="adm-grid-2">
            <section className="adm-card">
              <div className="adm-card-head">
                <h2>Latest bookings</h2>
                <Link to="/admin/bookings" className="adm-link">See all <ArrowRight /></Link>
              </div>
              {data.recent.length === 0 ? <p className="adm-muted">No bookings yet. Requests from the website appear here.</p> : (
                <ul className="adm-list">
                  {data.recent.map((t) => (
                    <li key={t._id}>
                      <div><strong>{t.playerName}, {t.age}</strong><span>{t.program}</span></div>
                      <div className="adm-list-end"><span className={`adm-badge ${t.status}`}>{t.status}</span><small>{when(t.createdAt)}</small></div>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="adm-card">
              <h2>Website</h2>
              <ul className="adm-list">
                <li><div><strong>Gallery</strong><span>{data.photos} photos</span></div><Link className="adm-link" to="/admin/gallery">Add photos <ArrowRight /></Link></li>
                <li><div><strong>Coaches</strong><span>{data.coaches} on the website</span></div><Link className="adm-link" to="/admin/coaches">Edit <ArrowRight /></Link></li>
                <li>
                  <div><strong>Announcement bar</strong><span>{data.announcement?.on && data.announcement.text ? `Showing: “${data.announcement.text}”` : 'Not showing'}</span></div>
                  <Link className="adm-link" to="/admin/settings">Change <ArrowRight /></Link>
                </li>
              </ul>
            </section>
          </div>
        </>
      )}
    </>
  );
}
