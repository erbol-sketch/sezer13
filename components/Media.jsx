'use client';
import { CONFIG } from '@/lib/data';
import { useLang } from './LangProvider';

export default function Media() {
  const { t } = useLang();
  return (
    <section className="section section-wine" id="media">
      <div className="wrap">
        <header className="section-head">
          <h2>{t.media.title}</h2>
          <p>{t.media.sub}</p>
        </header>
        <div className="tips">
          {t.media.items.map((it) => (
            <article key={it.t} className="tip">
              <h3>{it.t}</h3>
              <p>{it.d}</p>
            </article>
          ))}
        </div>
        <p className="center">
          <a className="btn btn-ghost" href={CONFIG.instagram} target="_blank" rel="noopener noreferrer">{t.media.ig}</a>
        </p>
      </div>
    </section>
  );
}
