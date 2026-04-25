import { useState, useEffect } from 'react';
import { SECTORS, SECTOR_TOP_MOVERS } from '../data/sectors.js';

function genSectorChange(prev) {
  // bias around 0, range -3% to +3%, smoothed against previous
  const base = prev !== undefined ? prev * 0.6 : 0;
  const noise = (Math.random() - 0.5) * 1.6;
  return Math.max(-3.5, Math.min(3.5, base + noise));
}

function buildSectorState(prev = {}) {
  return SECTORS.map(s => {
    const prevChange = prev[s.id]?.change;
    const change = genSectorChange(prevChange);
    const movers = SECTOR_TOP_MOVERS[s.id] || [];
    return {
      ...s,
      change,
      movers,
    };
  });
}

export function useSectorData() {
  const [sectors, setSectors] = useState(() => buildSectorState());
  const [lastUpdate, setLastUpdate] = useState(Date.now());

  useEffect(() => {
    const iv = setInterval(() => {
      setSectors(prev => {
        const map = Object.fromEntries(prev.map(s => [s.id, s]));
        return buildSectorState(map);
      });
      setLastUpdate(Date.now());
    }, 30_000);
    return () => clearInterval(iv);
  }, []);

  return { sectors, lastUpdate };
}
