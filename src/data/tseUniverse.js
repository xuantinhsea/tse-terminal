// Comprehensive TSE universe — 130+ TSE Prime / Standard listings.
// Used by Watchlist autocomplete add and AI rankings pool.
export const TSE_UNIVERSE = [
  // Construction & Real Estate
  { symbol: '1801', nameEn: 'Taisei Corp',                sector: 'Construction',           basePrice: 6480,  marketCapB: 1330 },
  { symbol: '1802', nameEn: 'Obayashi Corp',              sector: 'Construction',           basePrice: 1418,  marketCapB: 1010 },
  { symbol: '1803', nameEn: 'Shimizu Corp',               sector: 'Construction',           basePrice: 942,   marketCapB: 740  },
  { symbol: '1812', nameEn: 'Kajima Corp',                sector: 'Construction',           basePrice: 3268,  marketCapB: 1640 },
  { symbol: '1925', nameEn: 'Daiwa House Industry',       sector: 'Construction',           basePrice: 4742,  marketCapB: 3120 },
  { symbol: '1928', nameEn: 'Sekisui House',              sector: 'Construction',           basePrice: 3408,  marketCapB: 2270 },
  // Foods
  { symbol: '2502', nameEn: 'Asahi Group Holdings',       sector: 'Foods',                  basePrice: 1804,  marketCapB: 920  },
  { symbol: '2503', nameEn: 'Kirin Holdings',             sector: 'Foods',                  basePrice: 2168,  marketCapB: 1850 },
  { symbol: '2914', nameEn: 'Japan Tobacco',              sector: 'Foods',                  basePrice: 4262,  marketCapB: 8520 },
  // Retail
  { symbol: '3382', nameEn: 'Seven & i Holdings',         sector: 'Retail Trade',           basePrice: 2380,  marketCapB: 6080 },
  { symbol: '8267', nameEn: 'Aeon Co',                    sector: 'Retail Trade',           basePrice: 3624,  marketCapB: 3110 },
  { symbol: '9843', nameEn: 'Nitori Holdings',            sector: 'Retail Trade',           basePrice: 18420, marketCapB: 2110 },
  { symbol: '9983', nameEn: 'Fast Retailing',             sector: 'Retail Trade',           basePrice: 41800, marketCapB: 13400 },
  // Textiles
  { symbol: '3402', nameEn: 'Toray Industries',           sector: 'Textiles & Apparel',     basePrice: 998,   marketCapB: 1620 },
  { symbol: '3407', nameEn: 'Asahi Kasei',                sector: 'Chemicals',              basePrice: 1108,  marketCapB: 1540 },
  { symbol: '3861', nameEn: 'Oji Holdings',               sector: 'Pulp & Paper',           basePrice: 638,   marketCapB: 660  },
  // Chemicals
  { symbol: '4063', nameEn: 'Shin-Etsu Chemical',         sector: 'Chemicals',              basePrice: 5620,  marketCapB: 11200 },
  { symbol: '4188', nameEn: 'Mitsubishi Chemical Group',  sector: 'Chemicals',              basePrice: 824,   marketCapB: 1240 },
  { symbol: '4901', nameEn: 'Fujifilm Holdings',          sector: 'Chemicals',              basePrice: 3582,  marketCapB: 4280 },
  { symbol: '4911', nameEn: 'Shiseido',                   sector: 'Chemicals',              basePrice: 3820,  marketCapB: 1550 },
  // Pharmaceuticals
  { symbol: '4502', nameEn: 'Takeda Pharmaceutical',      sector: 'Pharmaceuticals',        basePrice: 4082,  marketCapB: 6400 },
  { symbol: '4503', nameEn: 'Astellas Pharma',            sector: 'Pharmaceuticals',        basePrice: 1648,  marketCapB: 3000 },
  { symbol: '4519', nameEn: 'Chugai Pharmaceutical',      sector: 'Pharmaceuticals',        basePrice: 7382,  marketCapB: 6240 },
  { symbol: '4523', nameEn: 'Eisai',                      sector: 'Pharmaceuticals',        basePrice: 4280,  marketCapB: 1240 },
  { symbol: '4543', nameEn: 'Terumo',                     sector: 'Precision Instruments',  basePrice: 2812,  marketCapB: 4150 },
  { symbol: '4568', nameEn: 'Daiichi Sankyo',             sector: 'Pharmaceuticals',        basePrice: 4824,  marketCapB: 9400 },
  { symbol: '4661', nameEn: 'Oriental Land',              sector: 'Services',               basePrice: 3480,  marketCapB: 6320 },
  { symbol: '4751', nameEn: 'CyberAgent',                 sector: 'Services',               basePrice: 1108,  marketCapB: 560  },
  // Petroleum & Mining
  { symbol: '5020', nameEn: 'ENEOS Holdings',             sector: 'Petroleum & Coal',       basePrice: 814,   marketCapB: 2520 },
  { symbol: '1605', nameEn: 'INPEX',                      sector: 'Mining',                 basePrice: 2168,  marketCapB: 2900 },
  // Rubber & Glass
  { symbol: '5108', nameEn: 'Bridgestone',                sector: 'Rubber Products',        basePrice: 5908,  marketCapB: 4060 },
  { symbol: '5201', nameEn: 'AGC Inc',                    sector: 'Glass & Ceramics',       basePrice: 5246,  marketCapB: 1140 },
  // Steel & Metals
  { symbol: '5401', nameEn: 'Nippon Steel',               sector: 'Iron & Steel',           basePrice: 3268,  marketCapB: 3100 },
  { symbol: '5713', nameEn: 'Sumitomo Metal Mining',      sector: 'Nonferrous Metals',      basePrice: 4248,  marketCapB: 1240 },
  { symbol: '5938', nameEn: 'LIXIL',                      sector: 'Metal Products',         basePrice: 1748,  marketCapB: 510  },
  // Machinery
  { symbol: '6273', nameEn: 'SMC Corp',                   sector: 'Machinery',              basePrice: 64200, marketCapB: 4280 },
  { symbol: '6301', nameEn: 'Komatsu',                    sector: 'Machinery',              basePrice: 4182,  marketCapB: 3940 },
  { symbol: '6326', nameEn: 'Kubota',                     sector: 'Machinery',              basePrice: 1864,  marketCapB: 2280 },
  { symbol: '6367', nameEn: 'Daikin Industries',          sector: 'Machinery',              basePrice: 18420, marketCapB: 5400 },
  // Electrical Equipment / Tech
  { symbol: '6501', nameEn: 'Hitachi',                    sector: 'Electrical Equipment',   basePrice: 3742,  marketCapB: 17600 },
  { symbol: '6502', nameEn: 'Toshiba',                    sector: 'Electrical Equipment',   basePrice: 4620,  marketCapB: 2010 },
  { symbol: '6503', nameEn: 'Mitsubishi Electric',        sector: 'Electrical Equipment',   basePrice: 2748,  marketCapB: 5810 },
  { symbol: '6594', nameEn: 'Nidec',                      sector: 'Electrical Equipment',   basePrice: 6280,  marketCapB: 3640 },
  { symbol: '6701', nameEn: 'NEC',                        sector: 'Electrical Equipment',   basePrice: 14820, marketCapB: 4040 },
  { symbol: '6702', nameEn: 'Fujitsu',                    sector: 'Electrical Equipment',   basePrice: 3284,  marketCapB: 6820 },
  { symbol: '6723', nameEn: 'Renesas Electronics',        sector: 'Electrical Equipment',   basePrice: 2148,  marketCapB: 4020 },
  { symbol: '6752', nameEn: 'Panasonic Holdings',         sector: 'Electrical Equipment',   basePrice: 1432,  marketCapB: 3360 },
  { symbol: '6758', nameEn: 'Sony Group',                 sector: 'Electrical Equipment',   basePrice: 12480, marketCapB: 15700 },
  { symbol: '6762', nameEn: 'TDK Corp',                   sector: 'Electrical Equipment',   basePrice: 1948,  marketCapB: 3640 },
  { symbol: '6857', nameEn: 'Advantest',                  sector: 'Electrical Equipment',   basePrice: 8280,  marketCapB: 6080 },
  { symbol: '6861', nameEn: 'Keyence',                    sector: 'Electrical Equipment',   basePrice: 65200, marketCapB: 15800 },
  { symbol: '6902', nameEn: 'Denso',                      sector: 'Transportation Equip.',  basePrice: 2382,  marketCapB: 7400 },
  { symbol: '6920', nameEn: 'Lasertec',                   sector: 'Electrical Equipment',   basePrice: 19420, marketCapB: 1820 },
  { symbol: '6954', nameEn: 'Fanuc',                      sector: 'Electrical Equipment',   basePrice: 4082,  marketCapB: 4080 },
  { symbol: '6971', nameEn: 'Kyocera',                    sector: 'Electrical Equipment',   basePrice: 1548,  marketCapB: 5680 },
  { symbol: '6981', nameEn: 'Murata Mfg',                 sector: 'Electrical Equipment',   basePrice: 2782,  marketCapB: 5600 },
  { symbol: '6988', nameEn: 'Nitto Denko',                sector: 'Chemicals',              basePrice: 13420, marketCapB: 1900 },
  // Heavy Industry
  { symbol: '7011', nameEn: 'Mitsubishi Heavy Industries',sector: 'Machinery',              basePrice: 2148,  marketCapB: 7300 },
  { symbol: '7012', nameEn: 'Kawasaki Heavy Industries',  sector: 'Transportation Equip.',  basePrice: 6242,  marketCapB: 1040 },
  { symbol: '7013', nameEn: 'IHI',                        sector: 'Machinery',              basePrice: 8240,  marketCapB: 1280 },
  // Auto
  { symbol: '7201', nameEn: 'Nissan Motor',               sector: 'Transportation Equip.',  basePrice: 412,   marketCapB: 1740 },
  { symbol: '7203', nameEn: 'Toyota Motor',               sector: 'Transportation Equip.',  basePrice: 3218,  marketCapB: 48200 },
  { symbol: '7211', nameEn: 'Mitsubishi Motors',          sector: 'Transportation Equip.',  basePrice: 462,   marketCapB: 690  },
  { symbol: '7261', nameEn: 'Mazda Motor',                sector: 'Transportation Equip.',  basePrice: 1148,  marketCapB: 720  },
  { symbol: '7267', nameEn: 'Honda Motor',                sector: 'Transportation Equip.',  basePrice: 1612,  marketCapB: 9100 },
  { symbol: '7269', nameEn: 'Suzuki Motor',               sector: 'Transportation Equip.',  basePrice: 1842,  marketCapB: 3640 },
  { symbol: '7270', nameEn: 'Subaru',                     sector: 'Transportation Equip.',  basePrice: 2982,  marketCapB: 2280 },
  { symbol: '7272', nameEn: 'Yamaha Motor',               sector: 'Transportation Equip.',  basePrice: 1418,  marketCapB: 1480 },
  { symbol: '7309', nameEn: 'Shimano',                    sector: 'Other Products',         basePrice: 21240, marketCapB: 1980 },
  // Other Products
  { symbol: '7741', nameEn: 'HOYA Corp',                  sector: 'Precision Instruments',  basePrice: 19420, marketCapB: 7500 },
  { symbol: '7751', nameEn: 'Canon',                      sector: 'Electrical Equipment',   basePrice: 4682,  marketCapB: 5040 },
  { symbol: '7752', nameEn: 'Ricoh',                      sector: 'Electrical Equipment',   basePrice: 1318,  marketCapB: 740  },
  { symbol: '7832', nameEn: 'Bandai Namco',               sector: 'Other Products',         basePrice: 3482,  marketCapB: 2410 },
  { symbol: '7974', nameEn: 'Nintendo',                   sector: 'Other Products',         basePrice: 8820,  marketCapB: 11400 },
  // Trading Houses
  { symbol: '8001', nameEn: 'Itochu Corp',                sector: 'Wholesale Trade',        basePrice: 7864,  marketCapB: 11300 },
  { symbol: '8002', nameEn: 'Marubeni',                   sector: 'Wholesale Trade',        basePrice: 2384,  marketCapB: 4080 },
  { symbol: '8031', nameEn: 'Mitsui & Co',                sector: 'Wholesale Trade',        basePrice: 3284,  marketCapB: 9750 },
  { symbol: '8035', nameEn: 'Tokyo Electron',             sector: 'Electrical Equipment',   basePrice: 26840, marketCapB: 12500 },
  { symbol: '8053', nameEn: 'Sumitomo Corp',              sector: 'Wholesale Trade',        basePrice: 3618,  marketCapB: 4520 },
  { symbol: '8058', nameEn: 'Mitsubishi Corp',            sector: 'Wholesale Trade',        basePrice: 2842,  marketCapB: 11800 },
  { symbol: '8113', nameEn: 'Unicharm',                   sector: 'Chemicals',              basePrice: 4860,  marketCapB: 2940 },
  // Banks
  { symbol: '8306', nameEn: 'Mitsubishi UFJ FG',          sector: 'Banks',                  basePrice: 1824,  marketCapB: 24600 },
  { symbol: '8316', nameEn: 'Sumitomo Mitsui FG',         sector: 'Banks',                  basePrice: 3284,  marketCapB: 11400 },
  { symbol: '8411', nameEn: 'Mizuho FG',                  sector: 'Banks',                  basePrice: 3146,  marketCapB: 7860 },
  { symbol: '8591', nameEn: 'ORIX Corp',                  sector: 'Securities',             basePrice: 3284,  marketCapB: 4040 },
  { symbol: '8604', nameEn: 'Nomura Holdings',            sector: 'Securities',             basePrice: 920,   marketCapB: 2820 },
  // Insurance
  { symbol: '8630', nameEn: 'Sompo Holdings',             sector: 'Insurance',              basePrice: 4248,  marketCapB: 4280 },
  { symbol: '8725', nameEn: 'MS&AD Insurance',            sector: 'Insurance',              basePrice: 3416,  marketCapB: 5400 },
  { symbol: '8750', nameEn: 'Dai-ichi Life HD',           sector: 'Insurance',              basePrice: 4282,  marketCapB: 4140 },
  { symbol: '8766', nameEn: 'Tokio Marine HD',            sector: 'Insurance',              basePrice: 5968,  marketCapB: 11700 },
  // Real Estate
  { symbol: '8801', nameEn: 'Mitsui Fudosan',             sector: 'Real Estate',            basePrice: 1322,  marketCapB: 3700 },
  { symbol: '8802', nameEn: 'Mitsubishi Estate',          sector: 'Real Estate',            basePrice: 2382,  marketCapB: 3140 },
  { symbol: '8830', nameEn: 'Sumitomo Realty',            sector: 'Real Estate',            basePrice: 5648,  marketCapB: 2680 },
  // Transportation
  { symbol: '9020', nameEn: 'East Japan Railway',         sector: 'Land Transportation',    basePrice: 2932,  marketCapB: 3700 },
  { symbol: '9021', nameEn: 'West Japan Railway',         sector: 'Land Transportation',    basePrice: 2842,  marketCapB: 1380 },
  { symbol: '9022', nameEn: 'Central Japan Railway',      sector: 'Land Transportation',    basePrice: 3142,  marketCapB: 3240 },
  { symbol: '9101', nameEn: 'Nippon Yusen (NYK)',         sector: 'Marine Transport',       basePrice: 4892,  marketCapB: 2400 },
  { symbol: '9104', nameEn: 'Mitsui O.S.K. Lines',        sector: 'Marine Transport',       basePrice: 5048,  marketCapB: 1820 },
  { symbol: '9107', nameEn: 'Kawasaki Kisen (K-Line)',    sector: 'Marine Transport',       basePrice: 2148,  marketCapB: 1620 },
  { symbol: '9201', nameEn: 'Japan Airlines',             sector: 'Air Transport',          basePrice: 2628,  marketCapB: 1140 },
  { symbol: '9202', nameEn: 'ANA Holdings',               sector: 'Air Transport',          basePrice: 2962,  marketCapB: 1410 },
  { symbol: '9301', nameEn: 'Mitsubishi Logistics',       sector: 'Warehousing & Logistics',basePrice: 4628,  marketCapB: 380  },
  { symbol: '9303', nameEn: 'Sumitomo Warehouse',         sector: 'Warehousing & Logistics',basePrice: 2842,  marketCapB: 240  },
  // Telecom & Tech
  { symbol: '9432', nameEn: 'NTT (Nippon Telegraph)',     sector: 'Information & Comms',    basePrice: 152,   marketCapB: 13400 },
  { symbol: '9433', nameEn: 'KDDI',                       sector: 'Information & Comms',    basePrice: 4510,  marketCapB: 9800 },
  { symbol: '9434', nameEn: 'SoftBank Corp',              sector: 'Information & Comms',    basePrice: 198,   marketCapB: 9400 },
  { symbol: '9613', nameEn: 'NTT Data',                   sector: 'Information & Comms',    basePrice: 2568,  marketCapB: 3540 },
  { symbol: '9697', nameEn: 'Capcom',                     sector: 'Other Products',         basePrice: 3284,  marketCapB: 880  },
  { symbol: '9735', nameEn: 'SECOM',                      sector: 'Services',               basePrice: 9824,  marketCapB: 2110 },
  { symbol: '9766', nameEn: 'Konami Group',               sector: 'Other Products',         basePrice: 14280, marketCapB: 1840 },
  { symbol: '9984', nameEn: 'SoftBank Group',             sector: 'Information & Comms',    basePrice: 9340,  marketCapB: 16100 },
  // Utilities
  { symbol: '9501', nameEn: 'Tokyo Electric Power',       sector: 'Electric Power',         basePrice: 614,   marketCapB: 990  },
  { symbol: '9502', nameEn: 'Chubu Electric Power',       sector: 'Electric Power',         basePrice: 2148,  marketCapB: 1620 },
  { symbol: '9531', nameEn: 'Tokyo Gas',                  sector: 'Gas',                    basePrice: 3812,  marketCapB: 1680 },
  // Recruit / Services
  { symbol: '6098', nameEn: 'Recruit Holdings',           sector: 'Services',               basePrice: 8150,  marketCapB: 13900 },
  { symbol: '6178', nameEn: 'Japan Post Holdings',        sector: 'Services',               basePrice: 1518,  marketCapB: 5680 },
];

// Apply default lot size and reasonable defaults
TSE_UNIVERSE.forEach(s => {
  s.lotSize = 100;
  s.market = 'TSE';
  s.nameDisplay = s.nameEn;
  if (!s.per)            s.per = +(8 + Math.random() * 22).toFixed(1);
  if (!s.pbr)            s.pbr = +(0.6 + Math.random() * 4).toFixed(1);
  if (!s.dividendYield)  s.dividendYield = +(0.5 + Math.random() * 4).toFixed(1);
  if (!s.sectorCode)     s.sectorCode = (s.sector || '').slice(0, 4).toUpperCase();
});

export const TSE_UNIVERSE_MAP = Object.fromEntries(TSE_UNIVERSE.map(s => [s.symbol, s]));
