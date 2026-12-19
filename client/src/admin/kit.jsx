import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { api } from '../api.js';

// Shared pieces for the admin pages.
export const AdminContext = createContext({ loggedOut: () => {}, toast: () => {} });
export const useAdmin = () => useContext(AdminContext);

// Calls the API and sends the person back to the log-in screen if their session ended.
export function useAdminApi() {
  const { loggedOut } = useAdmin();
  return useCallback(async (path, options) => {
    try {
      return await api(path, options);
    } catch (e) {
      if (e.status === 401) loggedOut();
      throw e;
    }
  }, [loggedOut]);
}

export function useLoad(path) {
  const call = useAdminApi();
  const [state, setState] = useState({ data: null, error: '' });
  const reload = useCallback(() => {
    call(path).then((data) => setState({ data, error: '' }), (e) => setState((s) => ({ ...s, error: e.message })));
  }, [call, path]);
  useEffect(reload, [reload]);
  return { ...state, reload, setData: (data) => setState((s) => ({ ...s, data: typeof data === 'function' ? data(s.data) : data })) };
}

export function PageHead({ title, intro, children }) {
  useEffect(() => { document.title = `${title} | Hindustan United admin`; }, [title]);
  return (
    <header className="adm-head">
      <div><h1>{title}</h1>{intro && <p>{intro}</p>}</div>
      {children && <div className="adm-head-actions">{children}</div>}
    </header>
  );
}

export function Loading({ error, onRetry }) {
  if (error) return <p className="adm-empty" role="alert">{error} {onRetry && <button className="adm-link" onClick={onRetry}>Try again</button>}</p>;
  return <p className="adm-empty">Loading…</p>;
}

export function Field({ label, error, hint, children, id }) {
  return (
    <div className="adm-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && !error && <p className="adm-hint">{hint}</p>}
      {error && <p className="adm-error" id={`${id}-error`}>{error}</p>}
    </div>
  );
}

export const when = (d) => new Date(d).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
export const day = (d) => new Date(d).toLocaleDateString('en-IN', { dateStyle: 'medium' });

// Photos are shrunk in the browser before upload, so phone photos upload fast and stay small.
async function shrink(file, maxSide) {
  let bitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    throw new Error(`“${file.name}” can't be opened. Choose a JPG, PNG or WebP photo.`);
  }
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const encode = (type, quality) => new Promise((resolve) => canvas.toBlob(resolve, type, quality));
  const webp = await encode('image/webp', 0.82);
  return webp?.type === 'image/webp' ? webp : encode('image/jpeg', 0.85);
}

export function useUpload() {
  const { loggedOut } = useAdmin();
  return useCallback(async (file, maxSide = 1800) => {
    const blob = await shrink(file, maxSide);
    let res;
    try {
      res = await fetch('/api/admin/photos', { method: 'POST', headers: { 'Content-Type': blob.type }, body: blob });
    } catch {
      throw new Error('No connection. Check your internet and try again.');
    }
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) loggedOut();
    if (!res.ok) throw new Error(data.error || 'The photo could not be uploaded. Try again.');
    return data.src;
  }, [loggedOut]);
}

// A button that opens the file picker.
export function PhotoButton({ onFiles, multiple, children, className = 'adm-btn' }) {
  const input = useRef(null);
  return (
    <>
      <button type="button" className={className} onClick={() => input.current.click()}>{children}</button>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" multiple={multiple} hidden
        onChange={(e) => { const files = [...e.target.files]; e.target.value = ''; if (files.length) onFiles(files); }} />
    </>
  );
}
