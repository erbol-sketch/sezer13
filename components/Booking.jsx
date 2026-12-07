'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { BRANCHES, CONFIG, SERVICES, TEAM } from '@/lib/data';
import { LOCALES } from '@/lib/i18n';
import { fmt, pick, useLang } from './LangProvider';

const initial = { branch: 'tashkent', service: '', master: 'any', date: '', time: '', name: '', phone: '', comment: '', website: '' };

function buildSlots(dateIso) {
  const { start, end, step } = CONFIG.workHours;
  const slots = [];
  const now = new Date();
  const isToday = dateIso === toIso(now);
  for (let m = start * 60; m < end * 60; m += step) {
    if (isToday && m <= now.getHours() * 60 + now.getMinutes() + 30) continue;
    slots.push(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`);
  }
  return slots;
}

function toIso(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export default function Booking() {
  const { t, lang } = useLang();
  const [f, setF] = useState(initial);
  const [days, setDays] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | sending | ok | manual | error | invalid
  const [manualText, setManualText] = useState('');

  useEffect(() => {
    const list = [];
    const base = new Date();
    for (let i = 0; i < CONFIG.daysAhead; i++) {
      const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
      list.push({ iso: toIso(d), date: d });
    }
    setDays(list);
  }, []);

  useEffect(() => {
    const on = (e) => {
      const { service, master } = e.detail || {};
      setF((p) => ({ ...p, ...(service ? { service } : {}), ...(master ? { master } : {}) }));
      setStatus('idle');
    };
    window.addEventListener('sezer:book', on);
    return () => window.removeEventListener('sezer:book', on);
  }, []);

  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const slots = useMemo(() => (f.date ? buildSlots(f.date) : []), [f.date]);

  const service = SERVICES.find((s) => s.id === f.service);
  const branch = BRANCHES.find((b) => b.id === f.branch);
  const master = TEAM.find((m) => m.id === f.master);

  const dayLabel = useCallback((d, i) => {
    const loc = LOCALES[lang];
    return {
      top: i === 0 ? t.booking.today : d.toLocaleDateString(loc, { weekday: 'short' }),
      main: d.toLocaleDateString(loc, { day: 'numeric', month: 'short' }),
    };
  }, [lang, t]);

  async function submit(e) {
    e.preventDefault();
    if (!f.service || !f.date || !f.time || f.name.trim().length < 2 || f.phone.replace(/\D/g, '').length < 9) {
      setStatus('invalid');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'booking',
          branch: pick(branch.name, 'ru'),
          service: pick(service.name, 'ru'),
          price: service.price,
          master: master ? master.name : 'Любой свободный',
          date: f.date,
          time: f.time,
          name: f.name,
          phone: f.phone,
          comment: f.comment,
          website: f.website,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) { setStatus('error'); return; }
      if (data.delivered) { setStatus('ok'); return; }
      // Бот не настроен: копируем текст заявки и отправляем человека в группу
      setManualText(data.text || '');
      try { await navigator.clipboard.writeText(data.text || ''); } catch {}
      setStatus('manual');
    } catch {
      setStatus('error');
    }
  }

  const reset = () => { setF(initial); setStatus('idle'); };

  if (status === 'ok' || status === 'manual') {
    return (
      <section className="section" id="booking">
        <div className="wrap">
          <div className="panel done" role="status">
            <h2>{status === 'ok' ? t.booking.okTitle : t.booking.manualTitle}</h2>
            <p>{status === 'ok' ? t.booking.okText : t.booking.manualText}</p>
            {status === 'manual' && <pre className="manual">{manualText}</pre>}
            <div className="done-actions">
              {status === 'manual' && (
                <a className="btn btn-gold" href={CONFIG.tgGroup} target="_blank" rel="noopener noreferrer">{t.booking.manualCta}</a>
              )}
              <button type="button" className="btn btn-ghost" onClick={reset}>{t.booking.again}</button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section" id="booking">
      <div className="wrap">
        <header className="section-head">
          <h2>{t.booking.title}</h2>
          <p>{t.booking.sub}</p>
        </header>

        <form className="booking" onSubmit={submit} noValidate>
          <div className="booking-steps">
            <fieldset>
              <legend>{t.booking.branch}</legend>
              <div className="chips">
                {BRANCHES.map((b) => (
                  <button type="button" key={b.id} className={`chip ${f.branch === b.id ? 'is-active' : ''}`} onClick={() => set('branch', b.id)} aria-pressed={f.branch === b.id}>
                    {pick(b.name, lang)}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>{t.booking.service}</legend>
              <div className="choice-list">
                {SERVICES.map((s) => (
                  <button type="button" key={s.id} className={`choice ${f.service === s.id ? 'is-active' : ''}`} onClick={() => set('service', s.id)} aria-pressed={f.service === s.id}>
                    <span>{pick(s.name, lang)}</span>
                    <em>{s.price ? `${fmt(s.price)} ${t.services.sum}` : t.services.onRequest}</em>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>{t.booking.master}</legend>
              <div className="chips">
                <button type="button" className={`chip ${f.master === 'any' ? 'is-active' : ''}`} onClick={() => set('master', 'any')} aria-pressed={f.master === 'any'}>{t.booking.any}</button>
                {TEAM.map((m) => (
                  <button type="button" key={m.id} className={`chip ${f.master === m.id ? 'is-active' : ''}`} onClick={() => set('master', m.id)} aria-pressed={f.master === m.id}>{m.name}</button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>{t.booking.date}</legend>
              <div className="days">
                {days.map((d, i) => {
                  const l = dayLabel(d.date, i);
                  return (
                    <button type="button" key={d.iso} className={`day ${f.date === d.iso ? 'is-active' : ''}`} onClick={() => { set('date', d.iso); set('time', ''); }} aria-pressed={f.date === d.iso}>
                      <small>{l.top}</small>
                      <span>{l.main}</span>
                    </button>
                  );
                })}
              </div>
              {f.date && (
                <>
                  <p className="sub-legend">{t.booking.time}</p>
                  <div className="slots">
                    {slots.map((s) => (
                      <button type="button" key={s} className={`slot ${f.time === s ? 'is-active' : ''}`} onClick={() => set('time', s)} aria-pressed={f.time === s}>{s}</button>
                    ))}
                  </div>
                </>
              )}
            </fieldset>

            <fieldset className="contacts">
              <legend>{t.booking.contacts}</legend>
              <label>{t.booking.name}
                <input value={f.name} onChange={(e) => set('name', e.target.value)} maxLength={80} autoComplete="name" />
              </label>
              <label>{t.booking.phone}
                <input type="tel" inputMode="tel" value={f.phone} onChange={(e) => set('phone', e.target.value)} placeholder="+998" autoComplete="tel" />
              </label>
              <label className="wide">{t.booking.comment}
                <textarea rows={2} maxLength={300} value={f.comment} onChange={(e) => set('comment', e.target.value)} />
              </label>
              <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={(e) => set('website', e.target.value)} />
            </fieldset>
          </div>

          <aside className="summary panel">
            <h3>{t.booking.summary}</h3>
            <dl>
              <dt>{t.booking.branch}</dt><dd>{branch ? pick(branch.name, lang) : t.booking.empty}</dd>
              <dt>{t.booking.service}</dt><dd>{service ? pick(service.name, lang) : t.booking.empty}</dd>
              <dt>{t.booking.master}</dt><dd>{master ? master.name : t.booking.any}</dd>
              <dt>{t.booking.date}</dt><dd>{f.date ? `${f.date}${f.time ? ` · ${f.time}` : ''}` : t.booking.empty}</dd>
            </dl>
            {service?.price ? <p className="total">{fmt(service.price)} {t.services.sum}</p> : null}
            <button className="btn btn-gold" disabled={status === 'sending'}>
              {status === 'sending' ? t.booking.sending : t.booking.send}
            </button>
            {status === 'invalid' && <p className="note err" role="alert">{t.booking.errFill}</p>}
            {status === 'error' && <p className="note err" role="alert">{t.booking.errSend}</p>}
          </aside>
        </form>
      </div>
    </section>
  );
}
