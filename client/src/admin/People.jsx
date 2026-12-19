import { ArrowSquareOut } from '@phosphor-icons/react';
import { day, Loading, PageHead, useAdmin, useAdminApi, useLoad, when } from './kit.jsx';

function useRemove(reload) {
  const call = useAdminApi();
  const { toast } = useAdmin();
  return async (path, done) => {
    try { await call(path, { method: 'DELETE' }); toast(done); reload(); } catch (e) { if (e.status !== 401) toast(e.message, 'bad'); }
  };
}

export function Players() {
  const { data, error, reload } = useLoad('/admin/players');
  const remove = useRemove(reload);
  return (
    <>
      <PageHead title="30-day plan players" intro="Everyone who signed up for the 30-day training program, most recently active first." />
      {!data ? <Loading error={error} onRetry={reload} /> : data.length === 0 ? <p className="adm-empty">No one has signed up for the 30-day plan yet.</p> : (
        <div className="adm-card flush">
          <table className="adm-table">
            <thead><tr><th>Player</th><th>Contact</th><th>Progress</th><th>Last day completed</th><th><span className="sr">Actions</span></th></tr></thead>
            <tbody>
              {data.map((p) => (
                <tr key={p._id}>
                  <td><strong>{p.name}</strong><small>{p.city} · born {p.dob}</small></td>
                  <td><a href={`tel:${p.phone}`}>{p.phone}</a><small>Joined {day(p.createdAt)}</small></td>
                  <td>
                    <span className="adm-meter" role="img" aria-label={`${p.completedDays.length} of 28 days`}><i style={{ width: `${(p.completedDays.length / 28) * 100}%` }} /></span>
                    <small>{p.completedDays.length} of 28 days</small>
                  </td>
                  <td>{p.lastCompletedAt ? when(p.lastCompletedAt) : 'Not started'}</td>
                  <td className="adm-actions"><button className="adm-link danger" onClick={() => confirm(`Delete ${p.name}'s plan and progress? This can't be undone.`) && remove(`/admin/players/${p._id}`, 'Player removed')}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export function Reports() {
  const { data, error, reload } = useLoad('/admin/reports');
  const remove = useRemove(reload);
  return (
    <>
      <PageHead title="Player reports" intro="Reports saved from the player test report page." >
        <a className="adm-btn" href="/player-report" target="_blank" rel="noreferrer"><ArrowSquareOut />New report</a>
      </PageHead>
      {!data ? <Loading error={error} onRetry={reload} /> : data.length === 0 ? <p className="adm-empty">No reports saved yet. Use “Save to Academy” on the report page.</p> : (
        <div className="adm-card flush">
          <table className="adm-table">
            <thead><tr><th>Player</th><th>Test</th><th>Rating</th><th><span className="sr">Actions</span></th></tr></thead>
            <tbody>
              {data.map((r) => (
                <tr key={r._id}>
                  <td><strong>{r.player_name}</strong><small>{[r.age_group, r.position].filter(Boolean).join(' · ')}</small></td>
                  <td>{r.test_date ? day(r.test_date) : day(r.createdAt)}<small>{r.ground || 'Ground not given'}</small></td>
                  <td><strong className="adm-ovr">{r.scores?.ovr ?? '–'}</strong><small>{r.scores?.band}</small></td>
                  <td className="adm-actions">
                    <a className="adm-link" href={`/player-report?id=${r._id}`} target="_blank" rel="noreferrer">Open</a>
                    <button className="adm-link danger" onClick={() => confirm(`Delete the report for ${r.player_name}? Its link will stop working.`) && remove(`/admin/reports/${r._id}`, 'Report deleted')}>Delete</button>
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
