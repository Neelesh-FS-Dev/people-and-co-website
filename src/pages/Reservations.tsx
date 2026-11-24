import { useState, type FormEvent } from 'react';
import { img, site } from '../content';
import { usePageMeta } from '../lib/usePageMeta';

interface Form {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  occasion: string;
  message: string;
  consent: boolean;
}

type Errors = Partial<Record<keyof Form, string>>;

const empty: Form = { name: '', phone: '', date: '', time: '', guests: '2', occasion: '', message: '', consent: false };
const occasions = ['', 'Dinner', 'Date night', 'Celebration', 'Group gathering', 'Other'];

/** Today's date as YYYY-MM-DD in local time, so date comparisons ignore timezone shifts. */
function todayISO(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function validate(f: Form, today = todayISO()): Errors {
  const e: Errors = {};
  const name = f.name.trim();
  if (name.length < 2 || name.length > 80) e.name = 'Enter the name for the booking (2 to 80 characters).';
  const phone = f.phone.replace(/[\s-]/g, '');
  if (!/^(\+91)?[6-9]\d{9}$/.test(phone)) e.phone = 'Enter a 10-digit Indian mobile number, with or without +91.';
  if (!f.date) e.date = 'Choose a date.';
  else if (f.date < today) e.date = 'Choose today or a later date.';
  const guests = Number(f.guests);
  if (!Number.isInteger(guests) || guests < 1 || guests > 20) e.guests = 'Guests must be between 1 and 20. For larger groups, call us.';
  if (f.message.length > 500) e.message = 'Keep the message under 500 characters.';
  if (!f.consent) e.consent = 'Please confirm that we may contact you about this enquiry.';
  return e;
}

type Status = { kind: 'idle' } | { kind: 'demo' } | { kind: 'sent' } | { kind: 'error'; text: string };

export default function Reservations() {
  usePageMeta('Reservations', 'Request a table at People & Co, Kalyani Nagar, Pune. Call +91 95270 21339 to reserve.');

  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [busy, setBusy] = useState(false);

  const set = <K extends keyof Form>(key: K, value: Form[K]) => setForm((prev) => ({ ...prev, [key]: value }));

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const firstKey = Object.keys(found)[0] as keyof Form;
      document.getElementById(`f-${firstKey}`)?.focus();
      return;
    }

    // Without a verified endpoint nothing is sent, and no confirmation is shown.
    if (!site.reservationEndpoint) {
      setStatus({ kind: 'demo' });
      return;
    }

    setBusy(true);
    try {
      const res = await fetch(site.reservationEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      setStatus({ kind: 'sent' });
      setForm(empty);
    } catch {
      setStatus({ kind: 'error', text: `We could not send your enquiry. Please call ${site.phoneDisplay}.` });
    } finally {
      setBusy(false);
    }
  };

  const fieldError = (key: keyof Form) =>
    errors[key] ? <span className="field__error" id={`e-${key}`}>{errors[key]}</span> : null;

  return (
    <main id="main">
      <section className="page-hero page-hero--short">
        <div className="container">
          <p className="eyebrow">Reservations</p>
          <h1 className="display display--hero">Your evening starts here.</h1>
          <p className="lede">Make plans. Bring your people. Leave the rest to the evening.</p>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="container reserve-layout">
          <div>
            <div className="notice" role="note">
              <strong>Demonstration form.</strong> This site is an independent concept. Nothing is sent
              and no table is held. To reserve, call <a href={site.phoneHref}>{site.phoneDisplay}</a>.
            </div>

            <form className="form" onSubmit={onSubmit} noValidate aria-describedby="form-help">
              <p id="form-help" className="form__help">Fields marked * are required.</p>

              <div className="form__grid">
                <div className="field">
                  <label htmlFor="f-name">Guest name *</label>
                  <input
                    id="f-name" name="name" autoComplete="name" value={form.name}
                    aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined}
                    onChange={(e) => set('name', e.target.value)}
                  />
                  {fieldError('name')}
                </div>
                <div className="field">
                  <label htmlFor="f-phone">Phone number *</label>
                  <input
                    id="f-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone}
                    aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'e-phone' : undefined}
                    onChange={(e) => set('phone', e.target.value)}
                  />
                  {fieldError('phone')}
                </div>
                <div className="field">
                  <label htmlFor="f-date">Preferred date *</label>
                  <input
                    id="f-date" name="date" type="date" min={todayISO()} value={form.date}
                    aria-invalid={!!errors.date} aria-describedby={errors.date ? 'e-date' : undefined}
                    onChange={(e) => set('date', e.target.value)}
                  />
                  {fieldError('date')}
                </div>
                <div className="field">
                  <label htmlFor="f-time">Preferred time</label>
                  <input id="f-time" name="time" type="time" value={form.time} onChange={(e) => set('time', e.target.value)} />
                  <span className="field__hint">A request only. Times are confirmed by the venue.</span>
                </div>
                <div className="field">
                  <label htmlFor="f-guests">Number of guests *</label>
                  <input
                    id="f-guests" name="guests" type="number" min={1} max={20} inputMode="numeric" value={form.guests}
                    aria-invalid={!!errors.guests} aria-describedby={errors.guests ? 'e-guests' : undefined}
                    onChange={(e) => set('guests', e.target.value)}
                  />
                  {fieldError('guests')}
                </div>
                <div className="field">
                  <label htmlFor="f-occasion">Occasion</label>
                  <select id="f-occasion" name="occasion" value={form.occasion} onChange={(e) => set('occasion', e.target.value)}>
                    {occasions.map((o) => (
                      <option key={o} value={o}>{o || 'Select (optional)'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="f-message">Additional message</label>
                <textarea
                  id="f-message" name="message" rows={4} maxLength={600} value={form.message}
                  aria-invalid={!!errors.message} aria-describedby={errors.message ? 'e-message' : undefined}
                  onChange={(e) => set('message', e.target.value)}
                />
                {fieldError('message')}
              </div>

              <div className="field field--check">
                <input
                  id="f-consent" name="consent" type="checkbox" checked={form.consent}
                  aria-invalid={!!errors.consent} aria-describedby={errors.consent ? 'e-consent' : undefined}
                  onChange={(e) => set('consent', e.target.checked)}
                />
                <label htmlFor="f-consent">
                  I agree that People &amp; Co may contact me about this enquiry. *
                </label>
                {fieldError('consent')}
              </div>

              <div className="cta-row">
                <button type="submit" className="btn btn--primary" disabled={busy}>
                  {busy ? 'Sending…' : 'Reserve Your Table'}
                </button>
                <a href={site.phoneHref} className="btn btn--ghost-dark">Call Us</a>
              </div>

              <div role="status" aria-live="polite" className="form__status">
                {status.kind === 'demo' && (
                  <p>
                    Demonstration only: your details were checked but not sent. Please call{' '}
                    <a href={site.phoneHref}>{site.phoneDisplay}</a> to request a table.
                  </p>
                )}
                {status.kind === 'sent' && <p>Thank you. We have received your enquiry and will be in touch.</p>}
                {status.kind === 'error' && <p className="field__error">{status.text}</p>}
              </div>
            </form>
          </div>

          <aside className="visit" aria-labelledby="visit-title">
            <img {...img('signboard', '(min-width: 960px) 30vw, 90vw')} alt="" loading="lazy" className="visit__img" />
            <h2 id="visit-title" className="display display--md">Visit us</h2>
            <dl className="visit__list">
              <dt>Location</dt>
              <dd>People &amp; Co, Kalyani Nagar, Pune, Maharashtra</dd>
              <dt>Telephone</dt>
              <dd><a href={site.phoneHref}>{site.phoneDisplay}</a></dd>
              <dt>Instagram</dt>
              <dd><a href={site.instagram} target="_blank" rel="noopener noreferrer">@peopleandco__</a></dd>
              <dt>Opening hours</dt>
              <dd>To be confirmed with the venue.</dd>
              <dt>Full address and directions</dt>
              <dd>To be confirmed with the venue.</dd>
            </dl>
          </aside>
        </div>
      </section>
    </main>
  );
}
