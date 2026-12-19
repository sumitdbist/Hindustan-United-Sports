import { useState } from 'react';
import { api } from './api.js';
import { grounds, programs } from './content.js';
import { useContact } from './site.jsx';
import { Go } from './ui.jsx';

function Field({ name, label, error, as: Tag = 'input', children, ...rest }) {
  return (
    <div className={`field field-${name}`}>
      <label htmlFor={name}>{label}</label>
      <Tag id={name} name={name} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} {...rest}>{children}</Tag>
      {error && <p className="field-error" id={`${name}-error`}>{error}</p>}
    </div>
  );
}

export default function TrialForm({ program, onProgram }) {
  const [state, setState] = useState({ status: 'idle' });
  const { whatsapp } = useContact();
  const fields = state.fields || {};

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    setState({ status: 'sending' });
    try {
      await api('/trials', { method: 'POST', body });
      setState({ status: 'done', name: body.playerName });
    } catch (err) {
      setState({ status: 'error', error: err.message, fields: err.fields });
      const first = err.fields && Object.keys(err.fields)[0];
      if (first) form.elements[first]?.focus();
    }
  };

  if (state.status === 'done') {
    return (
      <div className="form-done" role="status">
        <h3>Trial requested for {state.name}</h3>
        <p>We'll call or message you to fix a day and ground. Want a faster answer? Message us now.</p>
        <div className="row">
          <Go to={whatsapp(`Hi, I just requested a trial for ${state.name}`)} className="solid-btn">Message on WhatsApp</Go>
          <button type="button" className="text-btn" onClick={() => setState({ status: 'idle' })}>Book another player</button>
        </div>
      </div>
    );
  }

  return (
    <form className="trial-form" onSubmit={submit}>
      <Field name="playerName" label="Player's name" autoComplete="name" required maxLength="80" error={fields.playerName} />
      <Field name="age" label="Age" type="number" inputMode="numeric" min="4" max="70" required error={fields.age} />
      <Field name="phone" label="Phone or WhatsApp number" type="tel" autoComplete="tel" required error={fields.phone} />
      <Field name="program" label="Program" as="select" required value={program} onChange={(e) => onProgram(e.target.value)} error={fields.program}>
        {programs.map((p) => <option key={p.name} value={p.name}>{p.name} ({p.tab.toLowerCase()})</option>)}
      </Field>
      <Field name="ground" label="Nearest ground (optional)" as="select" error={fields.ground}>
        <option value="">Not sure yet</option>
        {grounds.map((g) => <option key={g.name}>{g.name}</option>)}
      </Field>
      <Field name="message" label="Anything we should know? (optional)" as="textarea" rows="3" maxLength="600" error={fields.message} />
      {state.status === 'error' && !state.fields && <p className="form-error" role="alert">{state.error}</p>}
      <button className="solid-btn" disabled={state.status === 'sending'}>{state.status === 'sending' ? 'Sending…' : 'Book a trial'}</button>
    </form>
  );
}
