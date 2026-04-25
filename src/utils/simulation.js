import { STOCKS } from '../data/stocks.js';

function getJSTDate() {
  // JST = UTC+9. getTimezoneOffset() returns minutes the LOCAL zone is behind UTC (positive for west).
  const offsetMs = (9 * 60 + new Date().getTimezoneOffset()) * 60 * 1000;
  return new Date(Date.now() + offsetMs);
}

export function getJSTHour() {
  const d = getJSTDate();
  return d.getUTCHours() + d.getUTCMinutes() / 60;
}

export function isWeekend() {
  const day = getJSTDate().getUTCDay(); // 0 = Sun, 6 = Sat
  return day === 0 || day === 6;
}

export function isMarketOpen() {
  if (isWeekend()) return false;
  const h = getJSTHour();
  return (h >= 9 && h < 11.5) || (h >= 12.5 && h < 15.5);
}

export function getMarketState() {
  if (isWeekend()) return 'WEEKEND';
  const h = getJSTHour();
  if (h >= 8.5 && h < 9) return 'PRE_OPEN';
  if (h >= 9 && h < 11.5) return 'OPEN_AM';
  if (h >= 11.5 && h < 12.5) return 'LUNCH';
  if (h >= 12.5 && h < 15.5) return 'OPEN_PM';
  if (h >= 15.5 && h < 16) return 'CLOSING_AUCTION';
  return 'CLOSED';
}

export function getTickSize(price) {
  if (price < 3000) return 1;
  if (price < 30000) return 5;
  if (price < 300000) return 50;
  return 100;
}

export function roundToTick(price) {
  const tick = getTickSize(price);
  return Math.round(price / tick) * tick;
}

export function tickPrice(price) {
  const isBigMove = Math.random() < 0.04;
  const volatility = isBigMove ? 0.015 : 0.004;
  const drift = (Math.random() - 0.49) * volatility;
  const newPrice = price * (1 + drift);
  return Math.max(1, roundToTick(newPrice));
}

export function generatePriceHistory(basePrice, count = 120) {
  const candles = [];
  let price = basePrice * (0.92 + Math.random() * 0.06);
  const now = Date.now();

  for (let i = count; i >= 0; i--) {
    const open = price;
    const close = price * (1 + (Math.random() - 0.48) * 0.008);
    const high = Math.max(open, close) * (1 + Math.random() * 0.004);
    const low = Math.min(open, close) * (1 - Math.random() * 0.004);
    const volume = Math.floor(Math.random() * 120000 + 20000);
    candles.push({
      time: now - i * 5 * 60 * 1000,
      open: roundToTick(open),
      high: roundToTick(high),
      low: roundToTick(low),
      close: roundToTick(close),
      volume,
    });
    price = close;
  }
  return candles;
}

export function generateOrderBook(midPrice) {
  const tick = getTickSize(midPrice);
  const asks = [];
  const bids = [];
  let askPrice = roundToTick(midPrice * 1.0002);
  let bidPrice = roundToTick(midPrice * 0.9998);

  for (let i = 0; i < 6; i++) {
    const baseSize = Math.floor(Math.random() * 8 + 1) * 100;
    const askSize = baseSize + Math.floor(Math.random() * 5) * 100;
    asks.push({ price: askPrice, size: askSize });
    askPrice = roundToTick(askPrice + tick * (Math.floor(Math.random() * 2) + 1));

    const bidSize = baseSize + Math.floor(Math.random() * 5) * 100;
    bids.push({ price: bidPrice, size: bidSize });
    bidPrice = roundToTick(bidPrice - tick * (Math.floor(Math.random() * 2) + 1));
  }

  let askTotal = 0, bidTotal = 0;
  asks.forEach(a => { askTotal += a.size; a.cumTotal = askTotal; });
  bids.forEach(b => { bidTotal += b.size; b.cumTotal = bidTotal; });

  return { asks, bids };
}

export function generateSwarmData(prevSwarm = null) {
  const agentCount = Math.floor(Math.random() * 5000 + 3000);
  const rallyBase = prevSwarm ? prevSwarm.rally + (Math.random() - 0.5) * 10 : 35 + Math.random() * 20;
  const dipBase = prevSwarm ? prevSwarm.dip + (Math.random() - 0.5) * 10 : 20 + Math.random() * 20;
  const rally = Math.min(80, Math.max(5, rallyBase));
  const dip = Math.min(80, Math.max(5, dipBase));
  const sideways = Math.max(5, 100 - rally - dip);
  const total = rally + sideways + dip;

  return {
    agentCount,
    rally: Math.round((rally / total) * 100),
    sideways: Math.round((sideways / total) * 100),
    dip: Math.round((dip / total) * 100),
    institutional: Math.floor(Math.random() * 40 + 20),
    retailBullish: Math.floor(Math.random() * 60 + 20),
    keiretsu: Math.floor(Math.random() * 30 + 10),
    foreign: Math.floor(Math.random() * 50 + 20),
    hft: Math.floor(Math.random() * 20 + 5),
    pension: Math.floor(Math.random() * 25 + 10),
  };
}

export function generateAIAnalysis(symbol) {
  const stock = STOCKS.find(s => s.symbol === symbol);
  if (!stock) return null;

  const priceMultiplier = 0.9 + Math.random() * 0.2;
  const per = stock.per * priceMultiplier;
  const pbr = stock.pbr * priceMultiplier;
  const psr = (0.8 + Math.random() * 1.4);
  const evEbitda = 8 + Math.random() * 12;
  const divYield = stock.dividendYield * (0.9 + Math.random() * 0.2);

  const basePrice = stock.basePrice;
  const dcfLow = roundToTick(basePrice * (0.85 + Math.random() * 0.1));
  const dcfHigh = roundToTick(basePrice * (1.1 + Math.random() * 0.2));
  const targetPrice = roundToTick(basePrice * (1.05 + Math.random() * 0.25));

  const consensusRoll = Math.random();
  const consensus = consensusRoll > 0.5 ? 'BUY' : consensusRoll > 0.2 ? 'HOLD' : 'SELL';

  return {
    per: per.toFixed(1),
    pbr: pbr.toFixed(2),
    psr: psr.toFixed(2),
    evEbitda: evEbitda.toFixed(1),
    divYield: divYield.toFixed(2),
    dcfLow,
    dcfHigh,
    targetPrice,
    consensus,
    revenueGrowth: (3 + Math.random() * 15 - 3).toFixed(1),
    operatingMargin: (8 + Math.random() * 20).toFixed(1),
    timestamp: Date.now(),
  };
}

export function generateNewsItem(templates) {
  const sourceGroup = templates[Math.floor(Math.random() * templates.length)];
  const template = sourceGroup.templates[Math.floor(Math.random() * sourceGroup.templates.length)];
  return {
    id: Math.random().toString(36).slice(2),
    source: sourceGroup.source,
    sourceEn: sourceGroup.sourceEn,
    color: sourceGroup.color,
    headlineJa: template.ja,
    headlineEn: template.en,
    timestamp: Date.now() - Math.floor(Math.random() * 300000),
    summary: template.en + ' — Analysts note that the development comes amid ongoing volatility in global markets, with TSE Prime Market participants adjusting their positioning accordingly.',
    summaryJa: template.ja + ' — アナリストは、世界市場のボラティリティが続く中、東証プライム市場の参加者がポジションを調整していると指摘している。',
  };
}

export function generateInitialNews(templates) {
  return Array.from({ length: 12 }, (_, i) => {
    const item = generateNewsItem(templates);
    item.timestamp = Date.now() - i * 240000;
    return item;
  });
}

export function generateAlert(alertTemplates) {
  const t = alertTemplates[Math.floor(Math.random() * alertTemplates.length)];
  return {
    id: Math.random().toString(36).slice(2),
    type: t.type,
    symbol: t.symbol,
    msg: t.msg,
    msgJa: t.msgJa,
    timestamp: Date.now(),
  };
}

export function generateInitialAlerts(alertTemplates) {
  return alertTemplates.slice(0, 8).map((t, i) => ({
    id: Math.random().toString(36).slice(2),
    type: t.type,
    symbol: t.symbol,
    msg: t.msg,
    msgJa: t.msgJa,
    timestamp: Date.now() - i * 45000,
  }));
}

export function initStockPrices() {
  const prices = {};
  STOCKS.forEach(s => {
    const price = roundToTick(s.basePrice * (0.97 + Math.random() * 0.06));
    const prevClose = roundToTick(s.basePrice * (0.975 + Math.random() * 0.05));
    prices[s.symbol] = {
      price,
      prevClose,
      change: price - prevClose,
      changePct: ((price - prevClose) / prevClose) * 100,
      flash: null,
    };
  });
  return prices;
}

export function generateInitialPositions(stockPrices) {
  const holdings = ['7203', '6758', '9984', '9983', '8306'];
  return holdings.map(symbol => {
    const stock = STOCKS.find(s => s.symbol === symbol);
    const sp = stockPrices[symbol];
    const avgPrice = roundToTick(sp.price * (0.92 + Math.random() * 0.1));
    const shares = (Math.floor(Math.random() * 5) + 1) * 100;
    return {
      id: Math.random().toString(36).slice(2),
      symbol,
      nameJa: stock.nameJa,
      nameEn: stock.nameEn,
      shares,
      avgPrice,
      lotSize: stock.lotSize,
    };
  });
}

export function calcMA(data, period) {
  return data.map((_, i) => {
    if (i < period - 1) return null;
    const slice = data.slice(i - period + 1, i + 1);
    return slice.reduce((sum, d) => sum + d.close, 0) / period;
  });
}

export function calcEMA(values, period) {
  const k = 2 / (period + 1);
  const ema = [];
  values.forEach((v, i) => {
    if (i === 0) ema.push(v);
    else ema.push(v * k + ema[i - 1] * (1 - k));
  });
  return ema;
}

export function calcBB(data, period = 20, mult = 2) {
  const ma = calcMA(data, period);
  return data.map((_, i) => {
    if (ma[i] === null) return null;
    const slice = data.slice(Math.max(0, i - period + 1), i + 1);
    const variance = slice.reduce((acc, d) => acc + Math.pow(d.close - ma[i], 2), 0) / slice.length;
    const std = Math.sqrt(variance);
    return { mid: ma[i], upper: ma[i] + mult * std, lower: ma[i] - mult * std };
  });
}

export function calcRSI(data, period = 14) {
  const rsi = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period) { rsi.push(null); continue; }
    let gains = 0, losses = 0;
    for (let j = i - period + 1; j <= i; j++) {
      const d = data[j].close - data[j - 1].close;
      if (d > 0) gains += d; else losses += -d;
    }
    const avgG = gains / period;
    const avgL = losses / period;
    rsi.push(avgL === 0 ? 100 : 100 - 100 / (1 + avgG / avgL));
  }
  return rsi;
}

export function calcMACD(data) {
  const closes = data.map(d => d.close);
  const ema12 = calcEMA(closes, 12);
  const ema26 = calcEMA(closes, 26);
  const macdLine = ema12.map((v, i) => v - ema26[i]);
  const signalLine = calcEMA(macdLine, 9);
  const hist = macdLine.map((v, i) => v - signalLine[i]);
  return { macdLine, signalLine, hist };
}
