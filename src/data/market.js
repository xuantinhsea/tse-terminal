export const INDICES = [
  { id: 'nikkei', nameEn: 'Nikkei 225',     baseValue: 39248.12, volatility: 0.0008 },
  { id: 'topix',  nameEn: 'TOPIX',          baseValue: 2748.92,  volatility: 0.0006 },
  { id: 'jpx400', nameEn: 'JPX-Nikkei 400', baseValue: 24812.44, volatility: 0.0007 },
  { id: 'reit',   nameEn: 'TSE REIT',       baseValue: 1892.45,  volatility: 0.0005 },
  { id: 'usdjpy', nameEn: 'USD/JPY',        baseValue: 153.42,   volatility: 0.0003, decimals: 2 },
  { id: 'jgb10y', nameEn: 'JGB 10Y',        baseValue: 1.445,    volatility: 0.002,  decimals: 3 },
  { id: 'wti',    nameEn: 'Crude Oil',      baseValue: 71.20,    volatility: 0.0024, decimals: 2 },
  { id: 'gold',   nameEn: 'Gold',           baseValue: 2680.40,  volatility: 0.0009, decimals: 2 },
];

export const NEWS_TEMPLATES = [
  {
    source: '日経',
    sourceEn: 'Nikkei',
    color: 'pos',
    templates: [
      { ja: '日銀、追加利上げを検討か — 金融政策決定会合に注目', en: 'BOJ considering additional rate hike — focus on monetary policy meeting' },
      { ja: 'トヨタ、北米向けEV生産を拡大 — 年間40万台体制へ', en: 'Toyota expands EV production for North America — targets 400K units annually' },
      { ja: '半導体輸出規制、日本企業の対応策が焦点に', en: 'Semiconductor export restrictions — Japanese firms\' countermeasures in focus' },
      { ja: '外国人投資家の日本株買い越し、2兆円超え — 円安追い風', en: 'Foreign investors net buy Japanese equities over ¥2T — yen weakness tailwind' },
    ],
  },
  {
    source: 'Bloomberg JP',
    sourceEn: 'Bloomberg JP',
    color: 'neg',
    templates: [
      { ja: '円キャリー取引、巻き戻しリスク高まる — 日銀政策転換に備え', en: 'Yen carry trade unwinding risk rises — positioning for BOJ policy shift' },
      { ja: 'ソフトバンクG、AI投資で評価損拡大の可能性', en: 'SoftBank Group may report wider AI investment impairment losses' },
      { ja: '米国債利回り上昇、日本株の割高感を意識', en: 'Rising US Treasury yields raise valuation concerns for Japanese equities' },
      { ja: '決算シーズン開始 — 主要企業の業績予想を下方修正', en: 'Earnings season begins — major firms revise guidance lower' },
    ],
  },
  {
    source: 'Reuters JP',
    sourceEn: 'Reuters JP',
    color: 'neu',
    templates: [
      { ja: 'キーエンス、FA需要回復で増収増益を予想', en: 'Keyence sees revenue and profit growth on FA demand recovery' },
      { ja: 'MUFG、自己株取得を発表 — 資本効率改善へ', en: 'MUFG announces share buyback — targets capital efficiency improvement' },
      { ja: '任天堂、新型ゲーム機「Switch 2」の販売動向が注目', en: 'Nintendo Switch 2 sales trajectory draws investor attention' },
      { ja: '信越化学、シリコンウエーハ増産計画を発表', en: 'Shin-Etsu Chemical announces silicon wafer capacity expansion' },
    ],
  },
  {
    source: 'NHK 経済',
    sourceEn: 'NHK Business',
    color: 'neu',
    templates: [
      { ja: '日銀総裁、「データ次第で政策変更」と述べる', en: 'BOJ governor says "policy change is data-dependent"' },
      { ja: '個人投資家の株式保有、過去最高水準に — 新NISA効果', en: 'Individual stock ownership hits record high — new NISA impact' },
      { ja: '円相場、153円台で推移 — 介入警戒感も根強い', en: 'Yen hovering around 153 — intervention concern remains' },
    ],
  },
  {
    source: '東洋経済',
    sourceEn: 'Toyo Keizai',
    color: 'pos',
    templates: [
      { ja: 'リクルートHD、Indeed好調で海外収益が過去最高', en: 'Recruit Holdings: Indeed driving record overseas earnings' },
      { ja: '日本株「割安」論争 — 機関投資家のポジション変化に注目', en: 'Japan equity "undervaluation" debate — watch institutional positioning shift' },
      { ja: 'KDDI、法人5G展開加速 — 2025年度目標を上方修正', en: 'KDDI accelerates enterprise 5G rollout — upgrades FY2025 targets' },
    ],
  },
];

export const ALERT_TEMPLATES = [
  { type: 'ai', symbol: '6758', msg: 'EPS surprise detected — 6758 Sony +12.4% beat', msgJa: 'EPS上振れ検出 — 6758 ソニー +12.4% 上回る' },
  { type: 'tech', symbol: '9984', msg: 'Golden Cross signal — 9984 SoftBank 25MA > 75MA', msgJa: 'ゴールデンクロス — 9984 ソフトバンク 25MA>75MA' },
  { type: 'risk', symbol: '7203', msg: 'Overbought RSI 78.4 — 7203 Toyota approaching resistance', msgJa: '買われすぎ RSI 78.4 — 7203 トヨタ 抵抗線接近' },
  { type: 'tech', symbol: '6861', msg: 'Unusual volume spike ×3.2 — 6861 Keyence', msgJa: '出来高急増 ×3.2 — 6861 キーエンス' },
  { type: 'ai', symbol: '8306', msg: 'BOJ catalyst detected — 8306 MUFG rate sensitivity HIGH', msgJa: '日銀触媒検出 — 8306 MUFG 金利感応度 高' },
  { type: 'tech', symbol: '9433', msg: 'Support level test — 9433 KDDI ¥4,480 pivotal zone', msgJa: 'サポートライン試験 — 9433 KDDI ¥4,480 重要水準' },
  { type: 'ai', symbol: '7974', msg: 'Foreign buying surge detected — 7974 Nintendo +¥8.2B flow', msgJa: '外国人買い急増 — 7974 任天堂 +82億円フロー' },
  { type: 'risk', symbol: '9983', msg: 'Death Cross forming — 9983 Fast Retailing bearish signal', msgJa: 'デッドクロス形成中 — 9983 ファストリ 弱気シグナル' },
  { type: 'ai', symbol: '4063', msg: 'DCF fair value gap +18% — 4063 Shin-Etsu undervalued', msgJa: 'DCF乖離 +18% — 4063 信越化学 割安示唆' },
  { type: 'tech', symbol: '6098', msg: 'Breakout detected above ¥8,200 — 6098 Recruit', msgJa: 'ブレイクアウト検出 ¥8,200超え — 6098 リクルート' },
  { type: 'risk', symbol: '7203', msg: 'Yen carry unwind risk — Toyota export sensitivity elevated', msgJa: '円キャリー巻き戻しリスク — トヨタ 輸出感応度上昇' },
  { type: 'ai', symbol: '9984', msg: 'AI sector rotation signal — SoftBank beneficiary profile', msgJa: 'AIセクター循環シグナル — ソフトバンク 受益者プロファイル' },
];

export const AI_ANALYSIS_TEMPLATES = {
  '7203': { companyNote: 'Toyota Motor Corp — Global automotive leader with strong EV transition strategy and deep keiretsu supply chain integration.', revenueGrowth: [4.2, 8.7, 12.1], operatingMargin: [8.8, 9.4, 10.1], benchmark: { sectorMargin: 7.2, label: 'Transportation Equip. avg' } },
  '6758': { companyNote: 'Sony Group Corp — Diversified electronics/entertainment conglomerate. PlayStation + music IP driving recurring revenue.', revenueGrowth: [2.1, 5.8, 7.4], operatingMargin: [10.2, 11.8, 12.4], benchmark: { sectorMargin: 8.1, label: 'Electrical Equip. avg' } },
  '9984': { companyNote: 'SoftBank Group Corp — Vision Fund AI investment vehicle. NAV discount to portfolio remains key valuation driver.', revenueGrowth: [-8.4, 12.3, 18.7], operatingMargin: [14.2, 18.9, 22.1], benchmark: { sectorMargin: 11.4, label: 'Info & Comms avg' } },
  '7974': { companyNote: 'Nintendo Co — Fortress balance sheet with net cash ¥1.2T. Switch 2 cycle expected to drive earnings recovery.', revenueGrowth: [-12.1, 8.4, 24.7], operatingMargin: [24.8, 27.2, 31.4], benchmark: { sectorMargin: 14.3, label: 'Other Products avg' } },
  '6861': { companyNote: 'Keyence Corp — FA sensor/automation monopoly with 50%+ operating margins. Premium valuation justified by technology moat.', revenueGrowth: [-4.8, 7.2, 14.8], operatingMargin: [51.2, 52.8, 54.1], benchmark: { sectorMargin: 12.8, label: 'Electrical Equip. avg' } },
  DEFAULT: { companyNote: 'Comprehensive analysis running — cross-referencing fundamental data with market microstructure signals.', revenueGrowth: [3.1, 6.8, 9.4], operatingMargin: [12.4, 14.2, 15.8], benchmark: { sectorMargin: 11.2, label: 'Sector avg' } },
};
