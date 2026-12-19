import { ArrowDown, ArrowUp, Plus } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { Field, Loading, PageHead, PhotoButton, useAdmin, useAdminApi, useLoad, useUpload } from './kit.jsx';

const blank = { name: '', role: '', licence: '', bio: '', image: '' };

export default function Coaches() {
  const { data, error, reload, setData } = useLoad('/admin/site');
  const call = useAdminApi();
  const upload = useUpload();
  const { toast } = useAdmin();
  const [list, setList] = useState(null);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => { if (data) setList(data.coaches); }, [data]);
  const changed = list && data && JSON.stringify(list) !== JSON.stringify(data.coaches);

  const edit = (i, patch) => setList((l) => l.map((c, n) => (n === i ? { ...c, ...patch } : c)));
  const move = (i, d) => setList((l) => { const n = [...l]; [n[i], n[i + d]] = [n[i + d], n[i]]; return n; });

  const save = async () => {
    const missing = list.findIndex((c) => !c.image || !c.name.trim());
    if (missing >= 0) {
      setErrors({ [missing]: !list[missing].name.trim() ? "Enter the coach's name." : 'Add a photo of the coach.' });
      return;
    }
    setSaving(true);
    setErrors({});
    try {
      const saved = await call('/admin/site', { method: 'PATCH', body: { coaches: list } });
      setData((d) => ({ ...d, coaches: saved.coaches }));
      toast('Coaches saved. The website updates within a minute.');
    } catch (e) {
      if (e.status !== 401) toast(e.message, 'bad');
    }
    setSaving(false);
  };

  const photo = async (i, [file]) => {
    try {
      edit(i, { image: await upload(file, 900) });
    } catch (e) {
      toast(e.message, 'bad');
    }
  };

  return (
    <>
      <PageHead title="Coaches" intro="The coaches shown on the home page, in this order.">
        <button className="adm-btn" onClick={() => setList((l) => [...l, blank])} disabled={!list}><Plus />Add a coach</button>
      </PageHead>
      {!list ? <Loading error={error} onRetry={reload} /> : (
        <>
          {list.length === 0 && <p className="adm-empty">No coaches on the website. Add one to show who runs the sessions.</p>}
          <div className="adm-coaches">
            {list.map((c, i) => (
              <section key={i} className="adm-card adm-coach">
                <div className="adm-coach-photo">
                  {c.image ? <img src={c.image} alt="" /> : <span>No photo</span>}
                  <PhotoButton onFiles={(f) => photo(i, f)} className="adm-btn small">{c.image ? 'Change photo' : 'Add photo'}</PhotoButton>
                </div>
                <div className="adm-coach-fields">
                  <Field id={`name-${i}`} label="Name"><input id={`name-${i}`} value={c.name} maxLength="60" onChange={(e) => edit(i, { name: e.target.value })} /></Field>
                  <div className="adm-row">
                    <Field id={`role-${i}`} label="Role"><input id={`role-${i}`} value={c.role} maxLength="60" placeholder="Head football coach" onChange={(e) => edit(i, { role: e.target.value })} /></Field>
                    <Field id={`lic-${i}`} label="Licence"><input id={`lic-${i}`} value={c.licence} maxLength="40" placeholder="C licence" onChange={(e) => edit(i, { licence: e.target.value })} /></Field>
                  </div>
                  <Field id={`bio-${i}`} label="Description"><textarea id={`bio-${i}`} rows="3" value={c.bio} maxLength="300" onChange={(e) => edit(i, { bio: e.target.value })} /></Field>
                  {errors[i] && <p className="adm-error" role="alert">{errors[i]}</p>}
                  <div className="adm-coach-actions">
                    <button className="adm-icon" aria-label={`Move ${c.name || 'coach'} up`} disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp /></button>
                    <button className="adm-icon" aria-label={`Move ${c.name || 'coach'} down`} disabled={i === list.length - 1} onClick={() => move(i, 1)}><ArrowDown /></button>
                    <button className="adm-link danger" onClick={() => confirm(`Remove ${c.name || 'this coach'} from the website?`) && setList((l) => l.filter((_, n) => n !== i))}>Remove</button>
                  </div>
                </div>
              </section>
            ))}
          </div>
          <div className={`adm-savebar${changed ? ' show' : ''}`}>
            <span>You have unsaved changes.</span>
            <button className="adm-btn" onClick={() => { setList(data.coaches); setErrors({}); }}>Undo changes</button>
            <button className="adm-btn primary" onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save coaches'}</button>
          </div>
        </>
      )}
    </>
  );
}
