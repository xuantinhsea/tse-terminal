import { useState, useEffect, useRef } from 'react';

function genMarginData(symbol) {
  const buyBalance = Math.round((1 + Math.random() * 14) * 10) / 10; // millions of shares
  const sellBalance = Math.round((0.3 + Math.random() * 6) * 10) / 10;
  const ratio = +(buyBalance / Math.max(0.1, sellBalance)).toFixed(2);

  // 8-week ratio sparkline
  const sparkline = Array.from({ length: 8 }, () => +(0.5 + Math.random() * 8).toFixed(2));
  sparkline[7] = ratio;

  const wow = +(ratio - sparkline[6]).toFixed(2);

  return { buyBalance, sellBalance, ratio, sparkline, wow };
}

export function useMarginRatio(selectedSymbol) {
  const [data, setData] = useState(() => genMarginData(selectedSymbol));
  const symbolRef = useRef(selectedSymbol);
  symbolRef.current = selectedSymbol;

  useEffect(() => {
    setData(genMarginData(selectedSymbol));
  }, [selectedSymbol]);

  useEffect(() => {
    const iv = setInterval(() => {
      setData(genMarginData(symbolRef.current));
    }, 45_000);
    return () => clearInterval(iv);
  }, []);

  let level = 'NEUTRAL';
  let color = '#666666';
  if (data.ratio > 5) { level = 'HIGH SQUEEZE RISK'; color = 'var(--amber)'; }
  else if (data.ratio < 1) { level = 'SHORT HEAVY'; color = 'var(--cyan)'; }

  return { ...data, level, color };
}

export function useAllMarginRatios(symbols) {
  const [data, setData] = useState(() => {
    const m = {};
    symbols.forEach(s => { m[s] = genMarginData(s); });
    return m;
  });

  useEffect(() => {
    const iv = setInterval(() => {
      const m = {};
      symbols.forEach(s => { m[s] = genMarginData(s); });
      setData(m);
    }, 45_000);
    return () => clearInterval(iv);
  }, [symbols.join(',')]);

  return data;
}
