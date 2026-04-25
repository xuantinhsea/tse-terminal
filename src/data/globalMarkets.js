export const GLOBAL_MARKETS = {
  americas: [
    { id: 'dow',   name: 'Dow Jones',     base: 43185.6,  vol: 0.0008 },
    { id: 'spx',   name: 'S&P 500',       base: 5872.4,   vol: 0.0009 },
    { id: 'ndx',   name: 'Nasdaq Comp.',  base: 19260.5,  vol: 0.0014 },
    { id: 'tsx',   name: 'S&P/TSX',       base: 25140.8,  vol: 0.0007 },
    { id: 'bovespa', name: 'Bovespa',     base: 130145.0, vol: 0.0018 },
  ],
  europe: [
    { id: 'dax',   name: 'DAX',           base: 19412.6,  vol: 0.0010 },
    { id: 'ftse',  name: 'FTSE 100',      base: 8164.2,   vol: 0.0008 },
    { id: 'cac',   name: 'CAC 40',        base: 7398.5,   vol: 0.0009 },
    { id: 'ibex',  name: 'IBEX 35',       base: 11842.2,  vol: 0.0010 },
    { id: 'stoxx', name: 'STOXX 600',     base: 510.4,    vol: 0.0008 },
  ],
  asiapac: [
    { id: 'nikkei', name: 'Nikkei 225',   base: 39248.1,  vol: 0.0012 },
    { id: 'topix',  name: 'TOPIX',        base: 2748.9,   vol: 0.0008 },
    { id: 'hsi',    name: 'Hang Seng',    base: 19840.5,  vol: 0.0019 },
    { id: 'shcomp', name: 'Shanghai SE',  base: 3340.8,   vol: 0.0012 },
    { id: 'asx',    name: 'ASX 200',      base: 8412.3,   vol: 0.0009 },
    { id: 'kospi',  name: 'KOSPI',        base: 2655.2,   vol: 0.0014 },
  ],
};

export const FX_PAIRS = [
  { id: 'usdjpy', pair: 'USD/JPY', base: 153.42, vol: 0.0006 },
  { id: 'eurjpy', pair: 'EUR/JPY', base: 162.18, vol: 0.0006 },
  { id: 'gbpjpy', pair: 'GBP/JPY', base: 194.42, vol: 0.0008 },
  { id: 'audjpy', pair: 'AUD/JPY', base: 100.82, vol: 0.0009 },
  { id: 'cnyjpy', pair: 'CNY/JPY', base: 21.18,  vol: 0.0007 },
];

export const COMMODITIES = [
  { id: 'wti',    name: 'WTI Crude',  base: 71.20, unit: 'USD/bbl', vol: 0.0024 },
  { id: 'brent',  name: 'Brent',      base: 75.45, unit: 'USD/bbl', vol: 0.0023 },
  { id: 'gold',   name: 'Gold',       base: 2680.4, unit: 'USD/oz', vol: 0.0009 },
  { id: 'silver', name: 'Silver',     base: 31.42, unit: 'USD/oz',  vol: 0.0019 },
  { id: 'copper', name: 'Copper',     base: 4.18,  unit: 'USD/lb',  vol: 0.0015 },
  { id: 'lng',    name: 'LNG (JKM)',  base: 13.42, unit: 'USD/mmBtu', vol: 0.0028 },
];

export const JGB_YIELDS = [
  { tenor: '2Y',  yield: 0.78 },
  { tenor: '5Y',  yield: 1.02 },
  { tenor: '10Y', yield: 1.445 },
  { tenor: '20Y', yield: 1.92 },
  { tenor: '30Y', yield: 2.18 },
];
