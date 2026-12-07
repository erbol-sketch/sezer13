'use client';
import { BRANCHES } from '@/lib/data';
import { pick, useLang } from './LangProvider';

export default function Locations() {
  const { t, lang } = useLang();
  return (
    <section className="section" id="locations">
      <div className="wrap">
        <header className="section-head"><h2>{t.locations.title}</h2></header>
        <div className="branches">
          {BRANCHES.map((b) => {
            const q = encodeURIComponent(b.mapQuery);
            return (
              <article key={b.id} className="branch">
                <div className="branch-info">
                  <h3>{pick(b.name, lang)}</h3>
                  <p>{pick(b.address, lang)}</p>
                  <p className="muted">{t.locations.hours}: {b.hours}</p>
                  <a className="phone" href={`tel:${b.phone}`}>{b.phoneView}</a>
                  <div className="branch-actions">
                    <a className="btn btn-gold btn-sm" href={`tel:${b.phone}`}>{t.locations.call}</a>
                    <a className="btn btn-ghost btn-sm" href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer">{t.locations.map}</a>
                  </div>
                </div>
                <iframe
                  className="map"
                  title={`Map ${b.id}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${q}&output=embed`}
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
