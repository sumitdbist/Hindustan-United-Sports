import { ArrowLeft, ArrowRight, Plus, Trash } from '@phosphor-icons/react';
import { useState } from 'react';
import { Loading, PageHead, PhotoButton, useAdmin, useAdminApi, useLoad, useUpload } from './kit.jsx';

export default function Gallery() {
  const { data, error, reload, setData } = useLoad('/admin/site');
  const call = useAdminApi();
  const upload = useUpload();
  const { toast } = useAdmin();
  const [progress, setProgress] = useState('');

  const save = async (gallery, done) => {
    const before = data.gallery;
    setData((d) => ({ ...d, gallery }));
    try {
      await call('/admin/site', { method: 'PATCH', body: { gallery } });
      if (done) toast(done);
    } catch (e) {
      setData((d) => ({ ...d, gallery: before }));
      if (e.status !== 401) toast(e.message, 'bad');
    }
  };

  const add = async (files) => {
    const added = [];
    for (const [i, file] of files.entries()) {
      setProgress(`Uploading ${i + 1} of ${files.length}…`);
      try {
        added.push({ src: await upload(file), alt: '' });
      } catch (e) {
        toast(e.message, 'bad');
      }
    }
    setProgress('');
    if (added.length) await save([...added, ...data.gallery], `${added.length} ${added.length === 1 ? 'photo' : 'photos'} added. Add a short description for each.`);
  };

  const move = (i, d) => {
    const next = [...data.gallery];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    save(next);
  };

  return (
    <>
      <PageHead title="Gallery" intro="Photos in the scrolling gallery on the home page, in this order. New photos go first.">
        <PhotoButton multiple onFiles={add} className="adm-btn primary"><Plus />Add photos</PhotoButton>
      </PageHead>
      {progress && <p className="adm-progress" role="status">{progress}</p>}
      {!data ? <Loading error={error} onRetry={reload} /> : data.gallery.length === 0 ? (
        <p className="adm-empty">No photos in the gallery. Add some to show the academy in action.</p>
      ) : (
        <>
          <p className="adm-muted">{data.gallery.length} photos. A short description helps people using screen readers and helps Google find your photos.</p>
          <ul className="adm-photos">
            {data.gallery.map((p, i) => (
              <li key={p.src}>
                <img src={p.src} alt="" loading="lazy" />
                <label className="sr" htmlFor={`alt-${i}`}>Description of photo {i + 1}</label>
                <input id={`alt-${i}`} defaultValue={p.alt} placeholder="Describe the photo" maxLength="160"
                  onBlur={(e) => e.target.value.trim() !== (p.alt || '') && save(data.gallery.map((x, n) => (n === i ? { ...x, alt: e.target.value.trim() } : x)), 'Description saved')} />
                <div className="adm-photo-actions">
                  <button aria-label={`Move photo ${i + 1} earlier`} disabled={i === 0} onClick={() => move(i, -1)}><ArrowLeft /></button>
                  <button aria-label={`Move photo ${i + 1} later`} disabled={i === data.gallery.length - 1} onClick={() => move(i, 1)}><ArrowRight /></button>
                  <button aria-label={`Remove photo ${i + 1}`} className="danger"
                    onClick={() => confirm('Remove this photo from the gallery?') && save(data.gallery.filter((_, n) => n !== i), 'Photo removed')}><Trash /></button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
