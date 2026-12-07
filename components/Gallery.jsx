'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { CONFIG, GALLERY } from '@/lib/data';
import { useLang } from './LangProvider';

const FILTERS = ['all', 'fade', 'classic', 'volume', 'curls'];

export default function Gallery() {
  const { t } = useLang();
  const [filter, setFilter] = useState('all');
  const [lightbox, setLightbox] = useState(null);

  const items = GALLERY.filter((g) => filter === 'all' || g.tags.includes(filter));

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => e.key === 'Escape' && setLightbox(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  return (
    <section className="section" id="styles">
      <div className="wrap">
        <header className="section-head">
          <h2>{t.styles.title}</h2>
          <p>{t.styles.sub}</p>
        </header>

        <div className="filters" role="group">
          {FILTERS.map((f) => (
            <button key={f} type="button" className={f === filter ? 'is-active' : ''} onClick={() => setFilter(f)} aria-pressed={f === filter}>
              {t.styles.filters[f]}
            </button>
          ))}
        </div>

        <div className="gallery">
          {items.map((g) => (
            <button key={g.src} type="button" className="shot" onClick={() => setLightbox(g)} aria-label={g.alt}>
              <Image src={g.src} alt={g.alt} width={g.w} height={g.h} sizes="(max-width: 700px) 50vw, 25vw" />
            </button>
          ))}
        </div>

        <p className="center">
          <a className="btn btn-ghost" href={CONFIG.instagram} target="_blank" rel="noopener noreferrer">{t.styles.ig}</a>
        </p>
      </div>

      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setLightbox(null)}>
          <Image src={lightbox.src} alt={lightbox.alt} width={lightbox.w} height={lightbox.h} sizes="90vw" priority />
          <button type="button" className="lightbox-close" aria-label="Close">×</button>
        </div>
      )}
    </section>
  );
}
