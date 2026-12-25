import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { defaultProjects, mergeWithDefaults, localizeSettings, localizeProject } from '../defaultPortfolioData';
import { uiStrings } from '../arabicContent';

const CACHE_KEY = 'cosmos4tec_portfolio_cache_v1';

const LANG_KEY = 'cosmos4tec_lang';

const PortfolioContext = createContext(null);

// The visitor's own choice: ?lang= in the link first, then the last one they picked.
function loadChosenLang() {
  const isLang = (value) => value === 'ar' || value === 'en';
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (isLang(fromUrl)) return fromUrl;
  try {
    const stored = localStorage.getItem(LANG_KEY);
    return isLang(stored) ? stored : null;
  } catch {
    return null;
  }
}

function loadInitialCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.settings) {
      return {
        settings: mergeWithDefaults(parsed.settings),
        projects: Array.isArray(parsed.projects) ? parsed.projects : defaultProjects,
      };
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export function PortfolioProvider({ children }) {
  const cached = loadInitialCache();
  const [settings, setSettings] = useState(() => (cached ? cached.settings : mergeWithDefaults()));
  const [projects, setProjects] = useState(cached ? cached.projects : defaultProjects);
  const [loading, setLoading] = useState(!cached);
  const [chosenLang, setChosenLang] = useState(loadChosenLang);
  const lang = chosenLang || (settings.site.defaultLanguage === 'en' ? 'en' : 'ar');

  const setLang = useCallback((next) => {
    setChosenLang(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const refreshPortfolio = useCallback(async () => {
    try {
      const res = await fetch('/api/portfolio', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (data.settings) {
        const merged = mergeWithDefaults(data.settings);
        setSettings(merged);
        const projList = Array.isArray(data.projects) ? data.projects : [];
        setProjects(projList);
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ settings: merged, projects: projList }));
        } catch {
          // ignore quota errors
        }
      }
    } catch (err) {
      console.error('Failed to load portfolio from database:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshPortfolio();
  }, [refreshPortfolio]);

  useEffect(() => {
    const root = document.documentElement;
    const primary = settings?.site?.accentPrimary || '#00f0ff';
    const secondary = settings?.site?.accentSecondary || '#7000ff';
    root.style.setProperty('--accent-primary', primary);
    root.style.setProperty('--accent-secondary', secondary);
    root.style.setProperty('--accent-gradient', `linear-gradient(135deg, ${primary} 0%, ${secondary} 100%)`);
  }, [settings]);

  return (
    <PortfolioContext.Provider value={{ settings, projects, loading, refreshPortfolio, setSettings, setProjects, lang, setLang }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider');
  }
  return ctx;
}

// Same data in the visitor's language, plus the fixed interface labels.
export function useSiteContent() {
  const { settings, projects, lang, setLang } = usePortfolio();
  return useMemo(
    () => ({
      settings: localizeSettings(settings, lang),
      projects: projects.map((project) => localizeProject(project, lang)),
      lang,
      setLang,
      dir: lang === 'ar' ? 'rtl' : 'ltr',
      t: uiStrings[lang],
    }),
    [settings, projects, lang, setLang]
  );
}

