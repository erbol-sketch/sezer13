'use client';
import { SERVICES, CONFIG } from '@/lib/data';
import { fmt, pick, useLang } from './LangProvider';

export function bookWith(detail) {
  window.dispatchEvent(new CustomEvent('sezer:book', { detail }));
  document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Services() {
  const { t, lang } = useLang();
  const cats = ['cuts', 'complex', 'hair'];
  return (
    <section className="section" id="services">
      <div className="wrap">
        <header className="section-head">
          <h2>{t.services.title}</h2>
          <p>{t.services.sub}</p>
        </header>

        <div className="menu-cols">
          {cats.map((cat) => (
            <div key={cat} className="menu-col">
              <h3>{t.services.cats[cat]}</h3>
              <ul>
                {SERVICES.filter((s) => s.cat === cat).map((s) => (
                  <li key={s.id} className="menu-item">
                    <div className="menu-line">
                      <span className="menu-name">{pick(s.name, lang)}</span>
                      <span className="menu-dots" aria-hidden="true" />
                      <span className="menu-price">
                        {s.price ? `${fmt(s.price)} ${t.services.sum}` : t.services.onRequest}
                      </span>
                    </div>
                    <p className="menu-desc">{pick(s.desc, lang)}</p>
                    <button type="button" className="link-btn" onClick={() => bookWith({ service: s.id })}>
                      {t.services.book}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <aside className="gift">
          <div>
            <h3>{t.services.giftTitle}</h3>
            <p>{t.services.giftText}</p>
          </div>
          <a className="btn btn-ghost" href={CONFIG.tgGroup} target="_blank" rel="noopener noreferrer">
            {t.services.giftCta}
          </a>
        </aside>
      </div>
    </section>
  );
}
