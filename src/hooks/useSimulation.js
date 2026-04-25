import { useState, useEffect, useCallback, useRef } from 'react';
import { STOCKS, STOCK_MAP } from '../data/stocks.js';
import { TSE_UNIVERSE, TSE_UNIVERSE_MAP } from '../data/tseUniverse.js';
import { INDICES } from '../data/market.js';
import { ALERTS_EN } from '../data/alertsEn.js';
import { NEWS_TEMPLATES_EN } from '../data/newsTemplatesEn.js';
import {
  tickPrice, generatePriceHistory, generateOrderBook, generateSwarmData,
  generateAIAnalysis, roundToTick, isMarketOpen, getMarketState,
  initStockPrices, generateInitialPositions,
} from '../utils/simulation.js';

// Universe-wide lookup that falls back to TSE universe.
function lookupStock(symbol) {
  return STOCK_MAP[symbol] || TSE_UNIVERSE_MAP[symbol] || null;
}

function initPriceFor(stock) {
  const price = roundToTick(stock.basePrice * (0.97 + Math.random() * 0.06));
  const prevClose = roundToTick(stock.basePrice * (0.975 + Math.random() * 0.05));
  return {
    price, prevClose,
    change: price - prevClose,
    changePct: ((price - prevClose) / prevClose) * 100,
    flash: null,
  };
}

function genNewsItem() {
  const group = NEWS_TEMPLATES_EN[Math.floor(Math.random() * NEWS_TEMPLATES_EN.length)];
  const item = group.items[Math.floor(Math.random() * group.items.length)];
  return {
    id: Math.random().toString(36).slice(2),
    source: group.source,
    region: group.region,
    sentiment: group.sentiment,
    headline: item.headline,
    summary: item.summary,
    category: item.category,
    tickers: item.tickers || [],
    timestamp: Date.now(),
    bookmarked: false,
  };
}

function genInitialNews() {
  return Array.from({ length: 14 }, (_, i) => {
    const item = genNewsItem();
    item.timestamp = Date.now() - i * 240_000;
    return item;
  });
}

function genAlert() {
  const t = ALERTS_EN[Math.floor(Math.random() * ALERTS_EN.length)];
  return {
    id: Math.random().toString(36).slice(2),
    type: t.type,
    symbol: t.symbol,
    msg: t.msg,
    priority: t.priority || false,
    timestamp: Date.now(),
  };
}

function genInitialAlerts() {
  return ALERTS_EN.slice(0, 9).map((t, i) => ({
    id: Math.random().toString(36).slice(2),
    type: t.type,
    symbol: t.symbol,
    msg: t.msg,
    priority: t.priority || false,
    timestamp: Date.now() - i * 45_000,
  }));
}

export function useSimulation() {
  const [stockPrices, setStockPrices] = useState(() => initStockPrices());
  const [indices, setIndices] = useState(() =>
    INDICES.map(idx => ({
      ...idx,
      value: idx.baseValue,
      change: idx.baseValue * (Math.random() * 0.02 - 0.01),
      pct: (Math.random() * 2 - 1),
    }))
  );
  const [selectedSymbol, setSelectedSymbol] = useState('7203');
  const [watchlist, setWatchlist] = useState(STOCKS.map(s => s.symbol));
  const [priceHistory, setPriceHistory] = useState(() => generatePriceHistory(3218));
  const [orderBook, setOrderBook] = useState(() => generateOrderBook(3218));
  const [swarm, setSwarm] = useState(() => generateSwarmData());
  const [shockActive, setShockActive] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState(() => generateAIAnalysis('7203'));
  const [newsItems, setNewsItems] = useState(() => genInitialNews());
  const [alerts, setAlerts] = useState(() => genInitialAlerts());
  const [positions, setPositions] = useState([]);
  const [trades, setTrades] = useState([]);
  const [cashBalance, setCashBalance] = useState(5_000_000);
  const [latency, setLatency] = useState(12);
  const [ordersCount, setOrdersCount] = useState(0);
  const [sessionStart] = useState(Date.now());
  const [newsModal, setNewsModal] = useState(null);
  const [activeExchange, setActiveExchange] = useState('TSE_PRIME');
  const [marketState, setMarketState] = useState(getMarketState());
  const [orderFlash, setOrderFlash] = useState(null);

  const stockPricesRef = useRef(stockPrices);
  stockPricesRef.current = stockPrices;

  useEffect(() => { setPositions(generateInitialPositions(stockPricesRef.current)); }, []);
  useEffect(() => { const iv = setInterval(() => setMarketState(getMarketState()), 30_000); return () => clearInterval(iv); }, []);

  // Price ticks every 2s — frozen when market is closed (weekend, lunch, after-hours)
  useEffect(() => {
    const iv = setInterval(() => {
      setLatency(Math.floor(Math.random() * 18 + 4));
      if (!isMarketOpen()) return; // freeze prices when closed
      setStockPrices(prev => {
        const next = {};
        Object.entries(prev).forEach(([sym, data]) => {
          const rounded = Math.max(1, roundToTick(tickPrice(data.price)));
          next[sym] = {
            ...data,
            price: rounded,
            change: rounded - data.prevClose,
            changePct: ((rounded - data.prevClose) / data.prevClose) * 100,
            flash: rounded > data.price ? 'up' : rounded < data.price ? 'down' : null,
          };
        });
        return next;
      });
    }, 2000);
    return () => clearInterval(iv);
  }, []);

  // Clear flash
  useEffect(() => {
    const iv = setInterval(() => {
      setStockPrices(prev => {
        const has = Object.values(prev).some(d => d.flash);
        if (!has) return prev;
        const next = {};
        Object.entries(prev).forEach(([sym, data]) => { next[sym] = data.flash ? { ...data, flash: null } : data; });
        return next;
      });
    }, 400);
    return () => clearInterval(iv);
  }, []);

  // Last candle update — frozen when market closed
  useEffect(() => {
    const iv = setInterval(() => {
      if (!isMarketOpen()) return;
      const cur = stockPricesRef.current[selectedSymbol]?.price;
      if (!cur) return;
      setPriceHistory(prev => {
        if (!prev.length) return prev;
        const updated = [...prev];
        const last = { ...updated[updated.length - 1] };
        last.close = cur;
        last.high = Math.max(last.high, cur);
        last.low = Math.min(last.low, cur);
        last.volume += Math.floor(Math.random() * 3000 + 500);
        updated[updated.length - 1] = last;
        return updated;
      });
    }, 2000);
    return () => clearInterval(iv);
  }, [selectedSymbol]);

  // New candle every 15s — only during trading hours
  useEffect(() => {
    const iv = setInterval(() => {
      if (!isMarketOpen()) return;
      const cur = stockPricesRef.current[selectedSymbol]?.price;
      if (!cur) return;
      setPriceHistory(prev => {
        if (!prev.length) return prev;
        const next = { time: Date.now(), open: cur, high: cur, low: cur, close: cur, volume: Math.floor(Math.random() * 40000 + 10000) };
        return [...prev.slice(-119), next];
      });
    }, 15000);
    return () => clearInterval(iv);
  }, [selectedSymbol]);

  // Order book — refresh during trading; show last snapshot when closed
  useEffect(() => {
    const iv = setInterval(() => {
      if (!isMarketOpen()) return;
      const p = stockPricesRef.current[selectedSymbol]?.price;
      if (p) setOrderBook(generateOrderBook(p));
    }, 2000);
    return () => clearInterval(iv);
  }, [selectedSymbol]);

  // Indices — frozen when closed (cash markets only — keep simple)
  useEffect(() => {
    const iv = setInterval(() => {
      if (!isMarketOpen()) return;
      setIndices(prev => prev.map(idx => {
        const drift = (Math.random() - 0.495) * idx.baseValue * idx.volatility;
        const newValue = Math.max(idx.baseValue * 0.7, idx.value + drift);
        const decimals = idx.decimals || 2;
        return {
          ...idx,
          value: parseFloat(newValue.toFixed(decimals)),
          change: parseFloat((newValue - idx.baseValue).toFixed(decimals)),
          pct: parseFloat(((newValue - idx.baseValue) / idx.baseValue * 100).toFixed(2)),
        };
      }));
    }, 3000);
    return () => clearInterval(iv);
  }, []);

  // Swarm — affected by shockActive
  useEffect(() => {
    const iv = setInterval(() => {
      setSwarm(prev => {
        if (shockActive) {
          // shock event — bias toward dip + high HFT activity
          return {
            agentCount: Math.floor(Math.random() * 5000 + 5000),
            rally: Math.max(5, 10 + Math.floor(Math.random() * 8)),
            sideways: Math.max(5, 18 + Math.floor(Math.random() * 8)),
            dip: Math.max(50, 65 + Math.floor(Math.random() * 10)),
            institutional: Math.floor(15 + Math.random() * 15),
            retailBullish: Math.floor(20 + Math.random() * 18),
            keiretsu: Math.floor(8 + Math.random() * 10),
            foreign: Math.floor(45 + Math.random() * 30),
            hft: Math.floor(20 + Math.random() * 20),
            pension: Math.floor(8 + Math.random() * 8),
          };
        }
        return generateSwarmData(prev);
      });
    }, 5000);
    return () => clearInterval(iv);
  }, [shockActive]);

  // AI analysis
  useEffect(() => {
    const iv = setInterval(() => setAiAnalysis(generateAIAnalysis(selectedSymbol)), 60_000);
    return () => clearInterval(iv);
  }, [selectedSymbol]);

  // News
  useEffect(() => {
    let timeout;
    const next = () => {
      const delay = Math.random() * 30_000 + 30_000;
      timeout = setTimeout(() => {
        setNewsItems(prev => [genNewsItem(), ...prev].slice(0, 30));
        next();
      }, delay);
    };
    next();
    return () => clearTimeout(timeout);
  }, []);

  // Alerts
  useEffect(() => {
    const iv = setInterval(() => {
      setAlerts(prev => [genAlert(), ...prev].slice(0, 25));
    }, 15_000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    setPositions(prev => prev.map(p => ({ ...p, currentPrice: stockPricesRef.current[p.symbol]?.price || p.avgPrice })));
  }, [stockPrices]);

  const selectSymbol = useCallback((symbol) => {
    const stock = lookupStock(symbol);
    if (!stock) return;
    // Lazy-init price for universe stocks not yet in stockPrices
    if (!stockPricesRef.current[symbol]) {
      setStockPrices(prev => ({ ...prev, [symbol]: initPriceFor(stock) }));
    }
    setSelectedSymbol(symbol);
    setPriceHistory(generatePriceHistory(stock.basePrice));
    const price = stockPricesRef.current[symbol]?.price || stock.basePrice;
    setOrderBook(generateOrderBook(price));
    setAiAnalysis(generateAIAnalysis(symbol));
  }, []);

  const placeOrder = useCallback((order) => {
    const { symbol, side, quantity, price, orderType } = order;
    const stock = lookupStock(symbol);
    if (!stock) return;
    const execPrice = orderType === 'MKT' ? stockPricesRef.current[symbol]?.price || price : price;
    const cost = execPrice * quantity;
    if (side === 'BUY') {
      if (cashBalance < cost) return;
      setCashBalance(prev => prev - cost);
      setPositions(prev => {
        const ex = prev.find(p => p.symbol === symbol);
        if (ex) return prev.map(p => p.symbol === symbol ? {
          ...p, shares: p.shares + quantity,
          avgPrice: roundToTick((p.avgPrice * p.shares + execPrice * quantity) / (p.shares + quantity)),
        } : p);
        return [...prev, {
          id: Math.random().toString(36).slice(2),
          symbol, nameEn: stock.nameEn, sector: stock.sector,
          shares: quantity, avgPrice: execPrice, currentPrice: execPrice, lotSize: stock.lotSize,
        }];
      });
    } else {
      const existing = (positions || []).find(p => p.symbol === symbol);
      if (!existing || existing.shares < quantity) return;
      setPositions(prev => {
        const ex = prev.find(p => p.symbol === symbol);
        if (!ex || ex.shares < quantity) return prev;
        const remaining = ex.shares - quantity;
        if (remaining === 0) return prev.filter(p => p.symbol !== symbol);
        return prev.map(p => p.symbol === symbol ? { ...p, shares: remaining } : p);
      });
      setCashBalance(prev => prev + cost);
    }
    setTrades(prev => [{
      id: Math.random().toString(36).slice(2),
      symbol, nameEn: stock.nameEn, side, quantity, price: execPrice,
      total: cost, status: 'FILLED', timestamp: Date.now(), orderType,
    }, ...prev].slice(0, 50));
    setOrdersCount(prev => prev + 1);
    setOrderFlash({ symbol, side, quantity, price: execPrice, ts: Date.now() });
    setTimeout(() => setOrderFlash(null), 1800);
  }, [cashBalance, positions]);

  const addToWatchlist = useCallback((symbol) => {
    const stock = lookupStock(symbol);
    if (!stock) return;
    // Lazy-init price for stocks not yet seeded
    if (!stockPricesRef.current[symbol]) {
      setStockPrices(prev => ({ ...prev, [symbol]: initPriceFor(stock) }));
    }
    setWatchlist(prev => prev.includes(symbol) ? prev : [...prev, symbol]);
  }, []);

  const removeFromWatchlist = useCallback((symbol) => {
    setWatchlist(prev => prev.filter(s => s !== symbol));
  }, []);

  const triggerShock = useCallback(() => {
    setShockActive(true);
    setTimeout(() => setShockActive(false), 12_000);
    // also push some big alerts
    const tickers = ['7203', '6758', '9984', '8306'];
    const newAlerts = tickers.map(sym => ({
      id: Math.random().toString(36).slice(2),
      type: 'risk',
      symbol: sym,
      msg: `MARKET SHOCK detected — heavy distribution flow on ${sym}`,
      priority: true,
      timestamp: Date.now(),
    }));
    setAlerts(prev => [...newAlerts, ...prev].slice(0, 25));
  }, []);

  const toggleBookmark = useCallback((id) => {
    setNewsItems(prev => prev.map(n => n.id === id ? { ...n, bookmarked: !n.bookmarked } : n));
  }, []);

  return {
    stocks: TSE_UNIVERSE, stockPrices, indices, selectedSymbol, watchlist, priceHistory, orderBook,
    swarm, shockActive, aiAnalysis, newsItems, alerts, positions, trades, cashBalance,
    latency, ordersCount, sessionStart, newsModal, activeExchange, marketState, orderFlash,
    selectSymbol, placeOrder, addToWatchlist, removeFromWatchlist,
    setNewsModal, setActiveExchange, triggerShock, toggleBookmark,
    highlightAlert: selectSymbol,
  };
}
