import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { defaultSettings, defaultProjects, mergeWithDefaults } from '../defaultPortfolioData';

const CACHE_KEY = 'cosmos4tec_portfolio_cache_v1';

const PortfolioContext = createContext(null);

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
  const [settings, setSettings] = useState(cached ? cached.settings : defaultSettings);
  const [projects, setProjects] = useState(cached ? cached.projects : defaultProjects);
  const [loading, setLoading] = useState(!cached);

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
    const title = settings?.site?.pageTitle || 'cosmos4tec';
    document.title = title;

    const root = document.documentElement;
    const primary = settings?.site?.accentPrimary || '#00f0ff';
    const secondary = settings?.site?.accentSecondary || '#7000ff';
    root.style.setProperty('--accent-primary', primary);
    root.style.setProperty('--accent-secondary', secondary);
    root.style.setProperty('--accent-gradient', `linear-gradient(135deg, ${primary} 0%, ${secondary} 100%)`);
  }, [settings]);

  return (
    <PortfolioContext.Provider value={{ settings, projects, loading, refreshPortfolio, setSettings, setProjects }}>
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
