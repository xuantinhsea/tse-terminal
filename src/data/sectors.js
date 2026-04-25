// TSE 33 industry classification sectors with realistic market cap weighting
export const SECTORS = [
  { id: 'fishery',       name: 'Fishery & Agriculture',  capWeight: 0.5,  symbols: ['1332'] },
  { id: 'mining',        name: 'Mining',                 capWeight: 0.3,  symbols: ['1605'] },
  { id: 'construction',  name: 'Construction',           capWeight: 2.4,  symbols: ['1801', '1802'] },
  { id: 'foods',         name: 'Foods',                  capWeight: 4.1,  symbols: ['2502', '2503'] },
  { id: 'textiles',      name: 'Textiles & Apparel',     capWeight: 1.2,  symbols: ['3402'] },
  { id: 'pulp',          name: 'Pulp & Paper',           capWeight: 0.6,  symbols: ['3861'] },
  { id: 'chemicals',     name: 'Chemicals',              capWeight: 6.8,  symbols: ['4063', '4188'] },
  { id: 'pharma',        name: 'Pharmaceuticals',        capWeight: 5.5,  symbols: ['4502', '4503'] },
  { id: 'petroleum',     name: 'Petroleum & Coal',       capWeight: 1.4,  symbols: ['5020'] },
  { id: 'rubber',        name: 'Rubber Products',        capWeight: 1.1,  symbols: ['5108'] },
  { id: 'glass',         name: 'Glass & Ceramics',       capWeight: 1.6,  symbols: ['5201'] },
  { id: 'steel',         name: 'Iron & Steel',           capWeight: 2.2,  symbols: ['5401'] },
  { id: 'nonferrous',    name: 'Nonferrous Metals',      capWeight: 1.9,  symbols: ['5713'] },
  { id: 'metalprods',    name: 'Metal Products',         capWeight: 1.0,  symbols: ['5938'] },
  { id: 'machinery',     name: 'Machinery',              capWeight: 5.4,  symbols: ['6301', '6326'] },
  { id: 'electric',      name: 'Electrical Equipment',   capWeight: 14.8, symbols: ['6758', '6861', '6981'] },
  { id: 'transport_eq',  name: 'Transportation Equip.',  capWeight: 11.2, symbols: ['7203', '7267'] },
  { id: 'precision',     name: 'Precision Instruments',  capWeight: 2.6,  symbols: ['7741'] },
  { id: 'otherprods',    name: 'Other Products',         capWeight: 3.4,  symbols: ['7974'] },
  { id: 'electric_pwr',  name: 'Electric Power',         capWeight: 1.8,  symbols: ['9501'] },
  { id: 'gas',           name: 'Gas',                    capWeight: 0.7,  symbols: ['9531'] },
  { id: 'land_trans',    name: 'Land Transportation',    capWeight: 3.1,  symbols: ['9020'] },
  { id: 'sea_trans',     name: 'Marine Transport',       capWeight: 1.0,  symbols: ['9101'] },
  { id: 'air_trans',     name: 'Air Transport',          capWeight: 0.7,  symbols: ['9201'] },
  { id: 'warehousing',   name: 'Warehousing & Logistics',capWeight: 0.6,  symbols: ['9303'] },
  { id: 'info_comm',     name: 'Information & Comms',    capWeight: 12.4, symbols: ['9984', '9433', '6098'] },
  { id: 'wholesale',     name: 'Wholesale Trade',        capWeight: 4.2,  symbols: ['8001'] },
  { id: 'retail',        name: 'Retail Trade',           capWeight: 4.6,  symbols: ['9983', '3382'] },
  { id: 'banks',         name: 'Banks',                  capWeight: 7.8,  symbols: ['8306'] },
  { id: 'securities',    name: 'Securities',             capWeight: 1.2,  symbols: ['8604'] },
  { id: 'insurance',     name: 'Insurance',              capWeight: 2.1,  symbols: ['8725'] },
  { id: 'realestate',    name: 'Real Estate',            capWeight: 1.7,  symbols: ['8801'] },
  { id: 'services',      name: 'Services',               capWeight: 3.0,  symbols: ['4751'] },
];

export const SECTOR_TOP_MOVERS = {
  electric: [
    { ticker: '6758', name: 'Sony Group', change: 2.4 },
    { ticker: '6861', name: 'Keyence', change: 1.8 },
    { ticker: '6981', name: 'Murata Mfg', change: -0.6 },
  ],
  transport_eq: [
    { ticker: '7203', name: 'Toyota Motor', change: 0.84 },
    { ticker: '7267', name: 'Honda Motor', change: -0.4 },
  ],
  info_comm: [
    { ticker: '9984', name: 'SoftBank Group', change: -1.2 },
    { ticker: '9433', name: 'KDDI', change: 0.6 },
    { ticker: '6098', name: 'Recruit Holdings', change: 1.4 },
  ],
  banks: [
    { ticker: '8306', name: 'MUFG', change: 1.1 },
  ],
  retail: [
    { ticker: '9983', name: 'Fast Retailing', change: 0.7 },
  ],
  pharma: [
    { ticker: '4502', name: 'Takeda Pharma', change: -0.3 },
    { ticker: '4503', name: 'Astellas Pharma', change: 0.2 },
  ],
};
