const today = new Date();
const daysFromNow = (n) => {
  const d = new Date(today);
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};

export const ECONOMIC_EVENTS = [
  // Today
  { date: daysFromNow(0), time: '08:50', region: 'JP', name: 'Trade Balance', previous: '+¥620B', consensus: '+¥780B', actual: null, impact: 'MEDIUM',
    note: 'Export momentum vs yen weakness — direct sensitivity for industrials/automakers.' },
  { date: daysFromNow(0), time: '14:00', region: 'JP', name: 'BOJ Minutes (Oct meeting)', previous: '—', consensus: '—', actual: null, impact: 'HIGH',
    note: 'Hawkish/dovish lean influences JGB curve and bank-sector rerating.' },
  // This week
  { date: daysFromNow(1), time: '08:30', region: 'JP', name: 'CPI Core YoY', previous: '+2.8%', consensus: '+2.6%', actual: null, impact: 'HIGH',
    note: 'Above-target print sustains BOJ normalization expectations.' },
  { date: daysFromNow(2), time: '21:30', region: 'US', name: 'Initial Jobless Claims', previous: '218K', consensus: '215K', actual: null, impact: 'MEDIUM',
    note: 'Drives USD/JPY direction and Fed-policy expectations.' },
  { date: daysFromNow(3), time: '03:00', region: 'US', name: 'FOMC Statement', previous: '5.50%', consensus: '5.25%', actual: null, impact: 'HIGH',
    note: 'Dovish cut path supports Japan equities via yen and Fed-pause narrative.' },
  { date: daysFromNow(4), time: '08:50', region: 'JP', name: 'GDP Q4 Preliminary', previous: '+1.2%', consensus: '+0.9%', actual: null, impact: 'HIGH',
    note: 'Soft print pressures BOJ to delay further hikes.' },
  // Next week
  { date: daysFromNow(7), time: '10:30', region: 'CN', name: 'PMI Manufacturing', previous: '50.4', consensus: '50.2', actual: null, impact: 'MEDIUM',
    note: 'China demand proxy for Japanese industrial exporters.' },
  { date: daysFromNow(8), time: '20:30', region: 'EU', name: 'ECB Rate Decision', previous: '3.50%', consensus: '3.25%', actual: null, impact: 'HIGH',
    note: 'Cross-currency yield differentials affect carry positioning.' },
  { date: daysFromNow(9), time: '08:50', region: 'JP', name: 'Tankan Survey', previous: '+12', consensus: '+10', actual: null, impact: 'HIGH',
    note: 'Large-manufacturer sentiment bellwether for capex cycle.' },
  { date: daysFromNow(11), time: '21:30', region: 'US', name: 'Non-Farm Payrolls', previous: '+254K', consensus: '+185K', actual: null, impact: 'HIGH',
    note: 'Largest single intraday driver of USD/JPY.' },
  // Beyond
  { date: daysFromNow(13), time: '14:00', region: 'JP', name: 'BOJ Policy Decision', previous: '+0.25%', consensus: '+0.50%', actual: null, impact: 'HIGH',
    note: 'Surprise hike could spark sharp yen carry-unwind.' },
];
