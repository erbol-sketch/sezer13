'use client';
import { useEffect, useState } from 'react';
import { LANGS } from '@/lib/i18n';
import { CONFIG } from '@/lib/data';
import { useLang } from './LangProvider';

export default function Header() {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const links = [
    ['services', t.nav.services],
    ['team', t.nav.team],
    ['styles', t.nav.styles],
    ['academy', t.nav.academy],
    ['locations', t.nav.locations],
    ['media', t.nav.media],
  ];

  return (
    <header className={`header ${solid || open ? 'is-solid' : ''}`}>
      <div className="wrap header-row">
        <a href="#home" className="logo" aria-label="Sezer 13 Barbershop" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 32 24" width="26" height="20" aria-hidden="true">
            <path d="M2 20 L5 6 L11 13 L16 3 L21 13 L27 6 L30 20 Z" fill="currentColor" />
            <rect x="2" y="21" width="28" height="2.2" fill="currentColor" />
          </svg>
          <span>Sezer 13</span>
        </a>

        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>

        <div className="header-tools">
          <div className="lang" role="group" aria-label="Language">
            {LANGS.map((l) => (
              <button key={l} type="button" className={l === lang ? 'is-active' : ''} onClick={() => setLang(l)} aria-pressed={l === lang}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <a className="btn btn-gold btn-sm header-book" href="#booking" onClick={() => setOpen(false)}>{t.nav.book}</a>
          <a className="tg-link" href={CONFIG.tgGroup} target="_blank" rel="noopener noreferrer" aria-label="Telegram">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" /></svg>
          </a>
          <button type="button" className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
