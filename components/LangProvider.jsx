'use client';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DICT } from '@/lib/i18n';

const Ctx = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLangState] = useState('ru');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('sezer-lang');
      if (saved && DICT[saved]) setLangState(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l) => {
    setLangState(l);
    try { localStorage.setItem('sezer-lang', l); } catch {}
  }, []);

  return <Ctx.Provider value={{ lang, setLang, t: DICT[lang] }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
export const pick = (obj, lang) => (obj ? obj[lang] ?? obj.ru : '');
export const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
