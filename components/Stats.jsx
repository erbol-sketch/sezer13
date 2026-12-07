'use client';
import { useEffect, useRef, useState } from 'react';
import { useLang } from './LangProvider';

function Counter({ to, suffix }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setVal(to); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1600;
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  return <span ref={ref}>{val}{suffix}</span>;
}

export default function Stats() {
  const { t } = useLang();
  const items = [
    { to: 10, suffix: '+', label: t.stats.years },
    { to: 1000, suffix: '+', label: t.stats.students },
    { to: 529, suffix: 'K+', label: t.stats.followers },
  ];
  return (
    <div className="wrap">
      <dl className="stats">
        {items.map((s) => (
          <div key={s.label} className="stat">
            <dt><Counter to={s.to} suffix={s.suffix} /></dt>
            <dd>{s.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
