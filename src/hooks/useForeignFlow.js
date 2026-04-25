import { useState, useEffect } from 'react';

function genFlow() {
  // ¥B per day, range -800 to +1000, slightly biased positive
  return Math.round(((Math.random() * 1800) - 800) * 10) / 10;
}

function generateHistory(days = 20) {
  const arr = [];
  const today = Date.now();
  for (let i = days - 1; i >= 0; i--) {
    arr.push({
      date: today - i * 24 * 3600 * 1000,
      flow: genFlow(),
    });
  }
  return arr;
}

function tagSentiment(history) {
  const last5 = history.slice(-5).reduce((s, h) => s + h.flow, 0);
  if (last5 > 1500) return 'HEAVY ACCUMULATION';
  if (last5 > 400) return 'ACCUMULATION';
  if (last5 < -1500) return 'HEAVY DISTRIBUTION';
  if (last5 < -400) return 'DISTRIBUTION';
  return 'NEUTRAL';
}

function correlation(history) {
  // simulated correlation to Nikkei
  return Math.round((0.5 + Math.random() * 0.4) * 100) / 100;
}

export function useForeignFlow() {
  const [history, setHistory] = useState(() => generateHistory());
  const [lastUpdate, setLastUpdate] = useState(Date.now());

  useEffect(() => {
    const iv = setInterval(() => {
      setHistory(prev => {
        const next = [...prev];
        // update today's flow (last entry)
        next[next.length - 1] = { ...next[next.length - 1], flow: genFlow() };
        return next;
      });
      setLastUpdate(Date.now());
    }, 60_000);
    return () => clearInterval(iv);
  }, []);

  const today = history[history.length - 1]?.flow || 0;
  const week = history.slice(-5).reduce((s, h) => s + h.flow, 0);
  const month = history.slice(-20).reduce((s, h) => s + h.flow, 0);
  const sentiment = tagSentiment(history);
  const corr = correlation(history);

  return { history, today, week, month, sentiment, correlation: corr, lastUpdate };
}
