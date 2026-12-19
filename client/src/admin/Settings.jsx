import { useEffect, useState } from 'react';
import { Field, Loading, PageHead, PhotoButton, useAdmin, useAdminApi, useLoad, useUpload } from './kit.jsx';

const SECTIONS = ['hero', 'announcement', 'contact'];

function Password() {
  const call = useAdminApi();
  const { toast } = useAdmin();
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const { current, next, confirm } = Object.fromEntries(new FormData(form));
    if (next !== confirm) return setErrors({ confirm: 'The two new passwords are different.' });
    setBusy(true);
    try {
      await call('/admin/password', { method: 'POST', body: { current, next } });
      form.reset();
      setErrors({});
      toast('Password changed. Other devices have been logged out.');
    } catch (err) {
      if (err.status !== 401) setErrors(err.fields || { form: err.message });
    }
    setBusy(false);
  };
  return (
    <form className="adm-card adm-form" onSubmit={submit}>
      <h2>Admin password</h2>
      <p className="adm-muted">Changing it logs out everyone else who is logged in.</p>
      <Field id="current" label="Current password" error={errors.current}><input id="current" name="current" type="password" autoComplete="current-password" required /></Field>
      <div className="adm-row">
        <Field id="next" label="New password" hint="At least 10 characters." error={errors.next}><input id="next" name="next" type="password" autoComplete="new-password" minLength="10" required /></Field>
        <Field id="confirm" label="New password again" error={errors.confirm}><input id="confirm" name="confirm" type="password" autoComplete="new-password" required /></Field>
      </div>
      {errors.form && <p className="adm-error" role="alert">{errors.form}</p>}
      <button className="adm-btn primary" disabled={busy}>{busy ? 'Changing…' : 'Change password'}</button>
    </form>
  );
}

export default function Settings() {
  const { data, error, reload, setData } = useLoad('/admin/site');
  const call = useAdminApi();
  const upload = useUpload();
  const { toast } = useAdmin();
  const [form, setForm] = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => { if (data) setForm(Object.fromEntries(SECTIONS.map((k) => [k, data[k]]))); }, [data]);
  const original = data && JSON.stringify(Object.fromEntries(SECTIONS.map((k) => [k, data[k]])));
  const changed = form && JSON.stringify(form) !== original;
  const set = (section, key, value) => setForm((f) => ({ ...f, [section]: { ...f[section], [key]: value } }));
  const input = (section, key, props = {}) => ({
    id: `${section}-${key}`, value: form[section][key] ?? '', 'aria-invalid': Boolean(errors[`${section}.${key}`]),
    onChange: (e) => set(section, key, e.target.value), ...props,
  });

  const save = async () => {
    setSaving(true);
    try {
      const saved = await call('/admin/site', { method: 'PATCH', body: form });
      setErrors({});
      setData((d) => ({ ...d, ...saved }));
      toast('Saved. The website updates within a minute.');
    } catch (e) {
      if (e.status !== 401) { setErrors(e.fields || {}); toast(e.message, 'bad'); }
    }
    setSaving(false);
  };

  const heroPhoto = async ([file]) => {
    try { set('hero', 'image', await upload(file, 2200)); } catch (e) { toast(e.message, 'bad'); }
  };

  return (
    <>
      <PageHead title="Website settings" intro="The main photo and headline, the announcement bar and your contact details." />
      {!form ? <Loading error={error} onRetry={reload} /> : (
        <div className="adm-stack">
          <section className="adm-card adm-form">
            <h2>Main photo and headline</h2>
            <div className="adm-hero-preview">
              <img src={form.hero.image} alt="" />
              <div><strong>{form.hero.title || 'Headline'}</strong>{form.hero.text && <span>{form.hero.text}</span>}</div>
            </div>
            <PhotoButton onFiles={heroPhoto}>Change main photo</PhotoButton>
            <p className="adm-hint">Use a wide photo with space at the bottom left for the headline.</p>
            <Field id="hero-title" label="Headline" error={errors['hero.title']}><input {...input('hero', 'title', { maxLength: 70 })} /></Field>
            <Field id="hero-text" label="Text under the headline" error={errors['hero.text']}><textarea rows="3" {...input('hero', 'text', { maxLength: 220 })} /></Field>
            <Field id="hero-imageAlt" label="Describe the photo" hint="For people using screen readers." error={errors['hero.imageAlt']}><input {...input('hero', 'imageAlt', { maxLength: 160 })} /></Field>
          </section>

          <section className="adm-card adm-form">
            <h2>Announcement bar</h2>
            <p className="adm-muted">A gold bar at the top of the home page, for news such as a summer camp or a holiday break.</p>
            <label className="adm-switch">
              <input type="checkbox" checked={Boolean(form.announcement.on)} onChange={(e) => set('announcement', 'on', e.target.checked)} />
              <span>Show the announcement bar</span>
            </label>
            <Field id="announcement-text" label="Announcement" error={errors['announcement.text']}>
              <input {...input('announcement', 'text', { maxLength: 140, placeholder: 'Summer camp registrations are open. Book a free trial.' })} />
            </Field>
            {form.announcement.on && form.announcement.text && <p className="adm-announce-preview">{form.announcement.text}</p>}
          </section>

          <section className="adm-card adm-form">
            <h2>Contact details</h2>
            <p className="adm-muted">Used for every call, WhatsApp and Instagram button on the website.</p>
            <div className="adm-row">
              <Field id="contact-phone" label="Phone number" error={errors['contact.phone']}><input type="tel" {...input('contact', 'phone')} /></Field>
              <Field id="contact-whatsapp" label="WhatsApp number" hint="Country code and digits only, for example 917622856323." error={errors['contact.whatsapp']}><input inputMode="numeric" {...input('contact', 'whatsapp')} /></Field>
            </div>
            <Field id="contact-instagram" label="Instagram link" error={errors['contact.instagram']}><input type="url" {...input('contact', 'instagram')} /></Field>
          </section>

          <Password />

          <div className={`adm-savebar${changed ? ' show' : ''}`}>
            <span>You have unsaved changes.</span>
            <button className="adm-btn" onClick={() => { setForm(JSON.parse(original)); setErrors({}); }}>Undo changes</button>
            <button className="adm-btn primary" onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save settings'}</button>
          </div>
        </div>
      )}
    </>
  );
}
