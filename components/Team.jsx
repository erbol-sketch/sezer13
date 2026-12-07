'use client';
import Image from 'next/image';
import { TEAM } from '@/lib/data';
import { pick, useLang } from './LangProvider';
import { bookWith } from './Services';

export default function Team() {
  const { t, lang } = useLang();
  return (
    <section className="section section-wine" id="team">
      <div className="wrap">
        <header className="section-head">
          <h2>{t.team.title}</h2>
          <p>{t.team.sub}</p>
        </header>
        <div className="team">
          {TEAM.map((m) => (
            <article key={m.id} className="barber">
              <div className="barber-photo">
                {m.photo ? (
                  <Image src={m.photo} alt={m.name} fill sizes="(max-width: 800px) 100vw, 420px" />
                ) : (
                  <span className="monogram">{m.initials}</span>
                )}
              </div>
              <div className="barber-body">
                <h3>{m.name}</h3>
                <p className="barber-role">{pick(m.role, lang)}</p>
                <p className="barber-spec">{pick(m.spec, lang)}</p>
                {m.exp && <p className="barber-exp"><strong>{m.exp}</strong> {t.team.exp}</p>}
                <button type="button" className="btn btn-gold btn-sm" onClick={() => bookWith({ master: m.id })}>
                  {t.team.book}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
