import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { translations } from '@/i18n/translations';

type Language = 'en' | 'uz' | 'ru';

interface I18nContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string; // basic translation helper
}

const I18nContext = createContext<I18nContextProps | undefined>(undefined);


const SUPPORTED: Language[] = ['en', 'uz', 'ru'];

// A shared link (?lang=uz) first, then the saved choice, then the browser language, then English
const getInitialLanguage = (): Language => {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang') as Language | null;
    if (fromUrl && SUPPORTED.includes(fromUrl)) return fromUrl;
  } catch {
    // no window (tests / SSR)
  }
  try {
    const saved = localStorage.getItem('language') as Language | null;
    if (saved && SUPPORTED.includes(saved)) return saved;
  } catch {
    // storage blocked (private mode etc.)
  }
  const browser = (navigator.language || 'en').slice(0, 2).toLowerCase() as Language;
  return SUPPORTED.includes(browser) ? browser : 'en';
};

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    try {
      localStorage.setItem('language', language);
    } catch {
      // ignore
    }
    // Screen readers and browser translation rely on the page language
    document.documentElement.lang = language;
    // Keep a ?lang= link in step with the language picked on the page, so it stays shareable
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang') && url.searchParams.get('lang') !== language) {
      url.searchParams.set('lang', language);
      window.history.replaceState(window.history.state, '', url);
    }
  }, [language]);

  const t = (key: string) => {
    // @ts-ignore
    return translations[language][key] || key;
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used within an I18nProvider');
  return context;
};
