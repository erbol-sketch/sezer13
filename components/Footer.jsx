'use client';
import { BRANCHES, CONFIG } from '@/lib/data';
import { useLang } from './LangProvider';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div>
          <strong className="footer-logo">Sezer 13 Barbershop</strong>
          <p className="muted">© {new Date().getFullYear()} {t.footer.rights}</p>
        </div>
        <div className="footer-links">
          {BRANCHES.map((b) => <a key={b.id} href={`tel:${b.phone}`}>{b.phoneView}</a>)}
          <a href={CONFIG.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={CONFIG.tgGroup} target="_blank" rel="noopener noreferrer">{t.footer.tg}</a>
        </div>
      </div>
    </footer>
  );
}
