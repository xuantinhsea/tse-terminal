import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'tse_terminal_email_digest_v1';

const DEFAULT_CONFIG = {
  email: '',
  label: '',
  morning: {
    enabled: true,
    sections: {
      overnightRecap: true,
      asiaPreMarket: true,
      japanNews: true,
      bojPolicy: true,
      ipoCalendar: true,
      buyList: true,
      sellList: true,
      economicData: true,
      earningsToday: true,
    },
  },
  midday: {
    enabled: true,
    sections: {
      morningRecap: true,
      indexSnapshot: true,
      gainersLosers: true,
      breakingNews: true,
      sectorPerf: true,
      foreignFlow: true,
      aiSignalChanges: true,
      afternoonOutlook: true,
    },
  },
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { config: DEFAULT_CONFIG, history: [] };
    const parsed = JSON.parse(raw);
    return { config: { ...DEFAULT_CONFIG, ...parsed.config }, history: parsed.history || [] };
  } catch { return { config: DEFAULT_CONFIG, history: [] }; }
}

function save(config, history) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ config, history }));
  } catch {}
}

export function useEmailDigest() {
  const [{ config, history }, setState] = useState(() => load());

  useEffect(() => { save(config, history); }, [config, history]);

  const updateConfig = useCallback((updater) => {
    setState(s => ({ ...s, config: typeof updater === 'function' ? updater(s.config) : updater }));
  }, []);

  const sendTest = useCallback(() => {
    const entry = {
      id: Math.random().toString(36).slice(2),
      type: 'TEST',
      sentAt: Date.now(),
      to: config.email || '(no address set)',
      summary: `Test morning briefing dispatched to ${config.email || 'your address'} — preview generated with current simulated data`,
    };
    setState(s => ({ ...s, history: [entry, ...s.history].slice(0, 10) }));
    return entry;
  }, [config.email]);

  const logScheduled = useCallback((type) => {
    const entry = {
      id: Math.random().toString(36).slice(2),
      type,
      sentAt: Date.now(),
      to: config.email,
      summary: type === 'MORNING'
        ? 'Morning Briefing 07:00 JST — overnight recap, AI buy/sell lists, Japan macro'
        : 'Midday Update 12:00 JST — morning session recap, gainers/losers, foreign flow update',
    };
    setState(s => ({ ...s, history: [entry, ...s.history].slice(0, 10) }));
    return entry;
  }, [config.email]);

  const clearHistory = useCallback(() => {
    setState(s => ({ ...s, history: [] }));
  }, []);

  return { config, updateConfig, history, sendTest, logScheduled, clearHistory };
}
