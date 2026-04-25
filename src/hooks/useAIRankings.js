import { useState, useEffect, useCallback, useRef } from 'react';
import { EXTENDED_STOCKS } from '../data/extendedStocks.js';

const BUY_REASONS = ['MOMENTUM', 'UNDERVALUED', 'BREAKOUT', 'EARNINGS_BEAT', 'OVERSOLD_BOUNCE', 'FOREIGN_INFLOW', 'CATALYST'];
const SELL_REASONS = ['OVERBOUGHT', 'DETERIORATING_MARGINS', 'BREAKDOWN', 'EARNINGS_MISS', 'DISTRIBUTION', 'FOREIGN_OUTFLOW', 'CATALYST_FADE'];
const HORIZONS = ['SHORT', 'SWING', 'POSITION'];

const SHORT_BUY_THESES = [
  'Breaking above 25-day MA on rising volume',
  'Bullish flag pattern with multi-week base support',
  'Golden cross on daily timeframe with momentum',
  'Oversold bounce off rising 200MA',
  'Constructive accumulation in last 3 sessions',
];

const SHORT_SELL_THESES = [
  'Breaking key support on accelerating volume',
  'Lower-high formation under declining 25MA',
  'Distribution candle on heavy volume',
  'Failed test of major moving average resistance',
  'Bearish divergence on momentum oscillators',
];

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function randPct(min, max) { return min + Math.random() * (max - min); }

function makeOne(stock, stockPrices, side, rank) {
  const isBuy = side === 'BUY';
  const reasonPool = isBuy ? BUY_REASONS : SELL_REASONS;
  const thesisPool = isBuy ? SHORT_BUY_THESES : SHORT_SELL_THESES;
  const sp = stockPrices[stock.symbol];
  const currentPrice = sp?.price ?? stock.basePrice;
  const confidence = Math.round(50 + Math.random() * 45);
  const expectedMove = isBuy ? +randPct(2, 18).toFixed(1) : -randPct(2, 14).toFixed(1);
  const targetPrice = Math.round(currentPrice * (1 + expectedMove / 100));
  return {
    rank,
    symbol: stock.symbol,
    name: stock.nameEn || stock.nameDisplay,
    sector: stock.sector,
    price: currentPrice,
    targetPrice,
    stopLoss: Math.round(currentPrice * (isBuy ? 0.96 : 1.04)),
    confidence,
    reason: pick(reasonPool),
    horizon: pick(HORIZONS),
    expectedMove,
    thesis: pick(thesisPool),
    catalyst: isBuy ? `Q3 setup constructive · sector tailwind` : `Earnings risk · sector compression`,
    side,
  };
}

// Builds non-overlapping buy + sell lists from the universe.
function makeBothLists(stockPrices, count) {
  const shuffled = [...EXTENDED_STOCKS].sort(() => Math.random() - 0.5);
  const buyPool = shuffled.slice(0, count);
  const sellPool = shuffled.slice(count, count * 2);
  const buys = buyPool.map((s, i) => makeOne(s, stockPrices, 'BUY', i + 1)).sort((a, b) => b.confidence - a.confidence).map((r, i) => ({ ...r, rank: i + 1 }));
  const sells = sellPool.map((s, i) => makeOne(s, stockPrices, 'SELL', i + 1)).sort((a, b) => b.confidence - a.confidence).map((r, i) => ({ ...r, rank: i + 1 }));
  return { buys, sells };
}

export function useAIRankings(stockPrices) {
  const [buyList, setBuyList] = useState([]);
  const [sellList, setSellList] = useState([]);
  const [lastUpdate, setLastUpdate] = useState(Date.now());
  const stockPricesRef = useRef(stockPrices);
  stockPricesRef.current = stockPrices;

  const refresh = useCallback(() => {
    const { buys, sells } = makeBothLists(stockPricesRef.current, 50);
    setBuyList(buys);
    setSellList(sells);
    setLastUpdate(Date.now());
  }, []);

  useEffect(() => {
    refresh();
    const iv = setInterval(refresh, 90_000);
    return () => clearInterval(iv);
  }, [refresh]);

  return { buyList, sellList, lastUpdate, refresh };
}
