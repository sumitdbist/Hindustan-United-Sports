import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from './api.js';
import { drillCategories } from './content.js';
import { Footer, Nav } from './ui.jsx';

const names = Object.fromEntries(drillCategories);

function DrillList({ q, category, onClearSearch }) {
  const [page, setPage] = useState(1);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let live = true;
    setError('');
    api(`/drills?${new URLSearchParams({ q, category, page })}`)
      .then((data) => live && setResult((old) => ({ ...data, drills: page > 1 ? [...old.drills, ...data.drills] : data.drills })))
      .catch((e) => live && setError(e.message));
    return () => { live = false; };
  }, [q, category, page, attempt]);

  return (
    <>
      {!result && !error && <p className="notice">Loading drills…</p>}
      {result && (
        <>
          <p className="count" role="status">
            {result.total} {result.total === 1 ? 'drill' : 'drills'}
            {q && <> for “{q}” <button className="text-btn" onClick={onClearSearch}>Clear search</button></>}
          </p>
          {result.total === 0 && <p className="notice">No drills match. Try a shorter word, such as “pass”, or choose All.</p>}
          <div className="drill-grid">
            {result.drills.map((d) => (
              <details key={d.slug} className="drill">
                <summary>
                  <span className="drill-meta">
                    <span>{names[d.category]}</span><span>{d.minutes.toLowerCase()}</span>
                    <span className={`level ${d.level.toLowerCase()}`}>{d.level}</span>
                  </span>
                  <strong>{d.title}</strong>
                  <span className="drill-desc">{d.desc}</span>
                </summary>
                <ol>{d.steps.map((s) => <li key={s}>{s}</li>)}</ol>
              </details>
            ))}
          </div>
          {!error && page < result.pages && <button className="solid-btn more" onClick={() => setPage(page + 1)}>Show more drills</button>}
        </>
      )}
      {error && <p className="notice" role="alert">{error} <button className="text-btn" onClick={() => setAttempt(attempt + 1)}>Try again</button></p>}
    </>
  );
}

export default function Drills() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const category = params.get('category') || '';
  const update = (next) => setParams(Object.fromEntries(Object.entries({ q, category, ...next }).filter(([, v]) => v)));

  useEffect(() => {
    document.title = 'Football drills | Hindustan United Sports';
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Nav solid />
      <main className="drills wrap">
        <h1>Football drills</h1>
        <p className="lead">254 free football drills from Hindustan United Sports, each with step-by-step instructions. Choose a skill, open a drill and follow the steps.</p>
        <div className="tabs" role="group" aria-label="Skill">
          <button className="chip" aria-pressed={!category} onClick={() => update({ category: '' })}>All</button>
          {drillCategories.map(([id, label]) => (
            <button key={id} className="chip" aria-pressed={category === id} onClick={() => update({ category: id })}>{label}</button>
          ))}
        </div>
        {/* A new key restarts the list at page 1 whenever the search or skill changes. */}
        <DrillList key={`${q}|${category}`} q={q} category={category} onClearSearch={() => update({ q: '' })} />
      </main>
      <Footer />
    </>
  );
}
