const today = new Date();
const daysFromNow = (n) => {
  const d = new Date(today);
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};

export const EARNINGS_CALENDAR = [
  // Already reported (this season)
  {
    date: daysFromNow(-7), ticker: '6758', company: 'Sony Group',
    period: 'Q3 FY25', consensusEPS: 142.4, actualEPS: 158.9,
    expectedMovePct: 4.2, postReactionPct: 6.3, status: 'reported',
    aiPreview: 'Beat on gaming + IP segments; raised guidance on PS5 attach rate.',
  },
  {
    date: daysFromNow(-5), ticker: '7203', company: 'Toyota Motor',
    period: 'Q3 FY25', consensusEPS: 88.2, actualEPS: 84.1,
    expectedMovePct: 3.1, postReactionPct: -2.4, status: 'reported',
    aiPreview: 'In-line revenue, missed on op margin due to incentive spend in NA.',
  },
  {
    date: daysFromNow(-2), ticker: '6861', company: 'Keyence',
    period: 'Q3 FY25', consensusEPS: 412.6, actualEPS: 428.8,
    expectedMovePct: 2.8, postReactionPct: 3.6, status: 'reported',
    aiPreview: 'Strong FA sensor demand; APAC recovery; margins held above 53%.',
  },
  // Upcoming
  {
    date: daysFromNow(0), ticker: '8306', company: 'MUFG Financial',
    period: 'Q3 FY25', consensusEPS: 38.4, actualEPS: null,
    expectedMovePct: 2.4, status: 'today',
    historicalBeatRate: 0.71,
    aiPreview: 'Watch for net interest margin guidance under BOJ rate normalization.',
  },
  {
    date: daysFromNow(0), ticker: '9433', company: 'KDDI',
    period: 'Q3 FY25', consensusEPS: 168.0, actualEPS: null,
    expectedMovePct: 1.8, status: 'today',
    historicalBeatRate: 0.62,
    aiPreview: 'Enterprise 5G adoption pace and dividend policy in focus.',
  },
  {
    date: daysFromNow(2), ticker: '9984', company: 'SoftBank Group',
    period: 'Q3 FY25', consensusEPS: 92.2, actualEPS: null,
    expectedMovePct: 5.2, status: 'thisweek',
    historicalBeatRate: 0.48,
    aiPreview: 'Vision Fund mark-to-market crucial; AI portfolio NAV uncertain.',
  },
  {
    date: daysFromNow(3), ticker: '6098', company: 'Recruit Holdings',
    period: 'Q3 FY25', consensusEPS: 61.8, actualEPS: null,
    expectedMovePct: 4.0, status: 'thisweek',
    historicalBeatRate: 0.58,
    aiPreview: 'Indeed revenue trajectory key; SaaS HR seg growth.',
  },
  {
    date: daysFromNow(4), ticker: '7974', company: 'Nintendo',
    period: 'Q3 FY25', consensusEPS: 215.0, actualEPS: null,
    expectedMovePct: 6.8, status: 'thisweek',
    historicalBeatRate: 0.65,
    aiPreview: 'Switch 2 hardware allocation and software attach rate critical.',
  },
  {
    date: daysFromNow(7), ticker: '4063', company: 'Shin-Etsu Chemical',
    period: 'Q3 FY25', consensusEPS: 138.4, actualEPS: null,
    expectedMovePct: 3.2, status: 'nextweek',
    historicalBeatRate: 0.74,
    aiPreview: 'Silicon wafer pricing and PVC outlook drive call.',
  },
  {
    date: daysFromNow(9), ticker: '9983', company: 'Fast Retailing',
    period: 'Q3 FY25', consensusEPS: 798.0, actualEPS: null,
    expectedMovePct: 5.4, status: 'nextweek',
    historicalBeatRate: 0.69,
    aiPreview: 'China same-store-sales and global Uniqlo expansion in focus.',
  },
];
