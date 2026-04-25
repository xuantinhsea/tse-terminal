import { useState, useEffect, useCallback } from 'react';

// TSE daily price limits (yen) by current price band
const PRICE_LIMITS = [
  { max: 100,    limit: 30 },
  { max: 200,    limit: 50 },
  { max: 500,    limit: 80 },
  { max: 700,    limit: 100 },
  { max: 1000,   limit: 150 },
  { max: 1500,   limit: 300 },
  { max: 2000,   limit: 400 },
  { max: 3000,   limit: 500 },
  { max: 5000,   limit: 700 },
  { max: 7000,   limit: 1000 },
  { max: 10000,  limit: 1500 },
  { max: 15000,  limit: 2000 },
  { max: 20000,  limit: 3000 },
  { max: 30000,  limit: 4000 },
  { max: 50000,  limit: 5000 },
  { max: 70000,  limit: 7000 },
  { max: 100000, limit: 10000 },
];

export function getDailyLimit(price) {
  for (const band of PRICE_LIMITS) {
    if (price <= band.max) return band.limit;
  }
  return 15000;
}

let _id = 0;

export function useCircuitBreaker() {
  const [events, setEvents] = useState([]);

  const trigger = useCallback((symbol, direction, reason = '') => {
    const evt = {
      id: ++_id,
      symbol,
      direction, // 'UP' or 'DOWN' or 'HALT'
      reason,
      timestamp: Date.now(),
      resumeAt: Date.now() + 5 * 60 * 1000,
    };
    setEvents(prev => [evt, ...prev].slice(0, 8));
  }, []);

  // Random simulated circuit breaker events every ~90s
  useEffect(() => {
    const iv = setInterval(() => {
      if (Math.random() > 0.7) {
        const tickers = ['9433', '9501', '6981', '8801', '5108', '4188', '9101'];
        const sym = tickers[Math.floor(Math.random() * tickers.length)];
        const dir = Math.random() > 0.5 ? 'UP' : Math.random() > 0.6 ? 'HALT' : 'DOWN';
        const reason = dir === 'HALT'
          ? '5-min volatility halt — high spread, special quote regime'
          : dir === 'UP'
            ? 'Hit daily upper limit (STOP HIGH)'
            : 'Hit daily lower limit (STOP LOW)';
        trigger(sym, dir, reason);
      }
    }, 90_000);
    return () => clearInterval(iv);
  }, [trigger]);

  return { events, trigger };
}
