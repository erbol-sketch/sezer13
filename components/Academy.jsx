'use client';
import { useState } from 'react';
import { COURSES } from '@/lib/data';
import { useLang } from './LangProvider';

export default function Academy() {
  const { t } = useLang();
  const [form, setForm] = useState({ name: '', phone: '', course: 'zero', website: '' });
  const [state, setState] = useState('idle'); // idle | sending | ok | error

  const courseName = (c) => (c === 'zero' ? t.academy.zeroT : t.academy.proT);

  async function submit(e) {
    e.preventDefault();
    setState('sending');
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'academy', ...form, course: courseName(form.course) }),
      });
      const data = await res.json();
      setState(res.ok && data.ok ? 'ok' : 'error');
    } catch {
      setState('error');
    }
  }

  return (
    <section className="section section-wine" id="academy">
      <div className="wrap academy">
        <div className="academy-copy">
          <h2>{t.academy.title}</h2>
          <p className="lead">{t.academy.text}</p>
          <ul className="courses">
            <li><h3>{t.academy.zeroT}</h3><p>{t.academy.zeroD}</p></li>
            <li><h3>{t.academy.proT}</h3><p>{t.academy.proD}</p></li>
          </ul>
        </div>

        <form className="panel form" onSubmit={submit}>
          <h3>{t.academy.formTitle}</h3>
          <label>{t.academy.name}
            <input required minLength={2} maxLength={80} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" />
          </label>
          <label>{t.academy.phone}
            <input required type="tel" inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} autoComplete="tel" placeholder="+998" />
          </label>
          <label>{t.academy.course}
            <select value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })}>
              {COURSES.map((c) => <option key={c} value={c}>{courseName(c)}</option>)}
            </select>
          </label>
          <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
          <button className="btn btn-gold" disabled={state === 'sending'}>{t.academy.send}</button>
          {state === 'ok' && <p className="note ok" role="status">{t.academy.ok}</p>}
          {state === 'error' && <p className="note err" role="alert">{t.booking.errSend}</p>}
        </form>
      </div>
    </section>
  );
}
