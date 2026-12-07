'use client';
import dynamic from 'next/dynamic';
import { useLang } from './LangProvider';
import Stats from './Stats';

const Chair3D = dynamic(() => import('./Chair3D'), {
  ssr: false,
  loading: () => <div className="chair-loading" aria-hidden="true" />,
});

export default function Hero() {
  const { t } = useLang();
  return (
    <section className="hero" id="home">
      <div className="hero-bricks" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-slogan">{t.hero.slogan}</p>
          <h1 className="hero-title">
            Sezer 13
            <span>Barbershop</span>
          </h1>
          <p className="hero-lead">{t.hero.lead}</p>
          <div className="hero-actions">
            <a className="btn btn-gold" href="#booking">{t.hero.cta1}</a>
            <a className="btn btn-ghost" href="#services">{t.hero.cta2}</a>
          </div>
        </div>
        <div className="hero-stage">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-canvas" role="img" aria-label="3D barber chair">
            <Chair3D />
          </div>
          <p className="hero-hint">{t.hero.hint}</p>
        </div>
      </div>
      <Stats />
    </section>
  );
}
