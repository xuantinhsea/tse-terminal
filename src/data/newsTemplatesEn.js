// English-only news templates for the expanded News Tab and main news feed.
export const NEWS_TEMPLATES_EN = [
  {
    source: 'Nikkei', region: 'JAPAN', sentiment: 'pos',
    items: [
      { headline: 'BOJ signals openness to additional rate hike if wage data confirms inflation pass-through',
        summary: 'Governor Ueda told reporters the central bank is monitoring spring shunto wage talks. A March policy adjustment is no longer ruled out.',
        category: 'BOJ', tickers: ['8306', '9433'] },
      { headline: 'Toyota expands North American EV production capacity to 400K units annually',
        summary: 'New Kentucky line targets 2027 launch. Capex of ¥1.4T over three years signals commitment to EV transition.',
        category: 'AUTOMOTIVE', tickers: ['7203'] },
      { headline: 'Foreign investors net buy Japanese equities ¥2.3T over four-week stretch',
        summary: 'Pension fund rebalancing and AI-theme allocation cited as drivers. Foreign ownership of Topix nears multi-year highs.',
        category: 'MACRO', tickers: ['7203', '6758', '9984'] },
    ],
  },
  {
    source: 'Bloomberg', region: 'GLOBAL', sentiment: 'neg',
    items: [
      { headline: 'Yen carry trade unwind risk rises as BOJ-Fed policy gap narrows',
        summary: 'Hedge fund positioning data shows record long USD/JPY shorts. Volatility-adjusted carry premium has compressed sharply.',
        category: 'FX', tickers: ['7203', '7267'] },
      { headline: 'SoftBank Vision Fund faces another mark-to-market quarter on AI portfolio',
        summary: 'Pre-IPO AI holdings re-priced lower after secondary market data. SBG NAV discount remains key valuation overhang.',
        category: 'EARNINGS', tickers: ['9984'] },
      { headline: 'Semiconductor export controls broaden — Japanese equipment makers face guidance risk',
        summary: 'Tokyo Electron and Advantest may see fiscal-year revenue impacted. Industry coordination with US/NL ongoing.',
        category: 'TECH', tickers: ['8035'] },
    ],
  },
  {
    source: 'Reuters', region: 'GLOBAL', sentiment: 'neu',
    items: [
      { headline: 'Keyence guides FA sensor demand recovery into FY26 — operating margin sustained above 53%',
        summary: 'APAC orderbook strength and pricing discipline driving the result. Premium valuation defended by management commentary.',
        category: 'EARNINGS', tickers: ['6861'] },
      { headline: 'MUFG announces ¥400B share buyback amid capital efficiency push',
        summary: 'Largest Japanese bank by assets responding to investor pressure on RoE. 2027 ROE target reiterated at 9%.',
        category: 'EARNINGS', tickers: ['8306'] },
      { headline: 'Nintendo Switch 2 hardware allocation tightens — sell-out expected for launch quarter',
        summary: 'Tracking points to 6.5M unit forecast for FY26. Supply chain issues persist into mid-2026.',
        category: 'EARNINGS', tickers: ['7974'] },
    ],
  },
  {
    source: 'NHK', region: 'JAPAN', sentiment: 'neu',
    items: [
      { headline: 'Individual stock ownership in Japan hits record on new NISA inflows',
        summary: 'JPX figures show retail flow of ¥8.4T into equity products YTD. Online brokerages report account openings up 38% YoY.',
        category: 'MACRO', tickers: ['9984', '8306'] },
      { headline: 'Yen at 153 amid dialed-down intervention warnings from MOF',
        summary: 'Finance Ministry official says markets need to reflect fundamentals. Reserve currency dynamics stable.',
        category: 'FX', tickers: [] },
      { headline: 'JR East raises capex on station redevelopment — real estate revenue diversification continues',
        summary: 'New Shinjuku project announced with ¥240B budget. Targets opening by FY2031.',
        category: 'MACRO', tickers: ['9020'] },
    ],
  },
  {
    source: 'WSJ', region: 'GLOBAL', sentiment: 'neg',
    items: [
      { headline: 'Fed officials caution against cutting rates too aggressively in coming meetings',
        summary: 'Multiple FOMC voters cite resilient labor market. Treasury curve steepens on the commentary.',
        category: 'MACRO', tickers: [] },
      { headline: 'China Q4 GDP miss raises questions for Japanese capital goods exporters',
        summary: 'Construction and machinery sector exposure to China remains 18% of total exports.',
        category: 'MACRO', tickers: ['6301', '6326'] },
    ],
  },
  {
    source: 'FT', region: 'GLOBAL', sentiment: 'pos',
    items: [
      { headline: 'Japanese megabanks set to benefit most from BOJ normalization path — analyst note',
        summary: 'NIM expansion sensitivity highest among top-3 banks. Sector ROE compounding underway.',
        category: 'EARNINGS', tickers: ['8306', '8316'] },
      { headline: 'Asia hedge funds rotating into Japan small caps on yen-strength scenario',
        summary: 'Tokyo Stock Exchange Mothers index outperforms Topix YTD. Domestic-demand rotation thesis builds.',
        category: 'MACRO', tickers: [] },
    ],
  },
  {
    source: 'CNBC', region: 'GLOBAL', sentiment: 'neu',
    items: [
      { headline: 'AI capex theme shifting from training to inference — implications for Japan equipment makers',
        summary: 'TSMC and major hyperscalers reweighting capex toward inference silicon and HBM.',
        category: 'TECH', tickers: ['8035', '6981'] },
    ],
  },
];
