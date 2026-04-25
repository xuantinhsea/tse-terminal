import React, { useState, useEffect } from 'react';
import { GLOBAL_MARKETS } from '../data/globalMarkets.js';

function tickValue(base, vol) {
  const drift = (Math.random() - 0.495) * base * vol;
  return base + drift;
}

function genState() {
  const state = {};
  Object.entries(GLOBAL_MARKETS).forEach(([region, items]) => {
    state[region] = items.map(idx => {
      const dayChg = (Math.random() - 0.5) * 2;
      const wkChg = (Math.random() - 0.45) * 4;
      const ytdChg = (Math.random() - 0.4) * 22;
      const value = idx.base * (1 + dayChg / 100);
      // sparkline 5-day trend
      const spark = Array.from({ length: 8 }, (_, i) => idx.base * (1 + (Math.random() - 0.5) * 0.025));
      spark[7] = value;
      return { ...idx, value, dayChg, wkChg, ytdChg, spark };
    });
  });
  return state;
}

function Sparkline({ data, color, width = 80, height = 22 }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const points = data.map((v, i) => `${(i / (data.length - 1)) * width},${height - ((v - min) / range) * height}`).join(' ');
  return <svg width={width} height={height}><polyline fill="none" stroke={color} strokeWidth={1.2} points={points} /></svg>;
}

function MarketRow({ idx }) {
  const c = idx.dayChg >= 0 ? 'var(--green)' : 'var(--red)';
  const c2 = idx.wkChg >= 0 ? 'var(--green)' : 'var(--red)';
  const c3 = idx.ytdChg >= 0 ? 'var(--green)' : 'var(--red)';
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1fr 80px',
      gap: 8, alignItems: 'center', padding: '6px 8px',
      borderBottom: '1px solid #0d150d',
    }}>
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-bright)' }}>{idx.name}</div>
        <div style={{ fontSize: 11, color: c }}>{idx.value.toFixed(2)}</div>
      </div>
      <div style={{ fontSize: 10, color: c, textAlign: 'right' }}>{idx.dayChg >= 0 ? '+' : ''}{idx.dayChg.toFixed(2)}%</div>
      <div style={{ fontSize: 10, color: c2, textAlign: 'right' }}>{idx.wkChg >= 0 ? '+' : ''}{idx.wkChg.toFixed(2)}%</div>
      <div style={{ fontSize: 10, color: c3, textAlign: 'right' }}>{idx.ytdChg >= 0 ? '+' : ''}{idx.ytdChg.toFixed(1)}%</div>
      <Sparkline data={idx.spark} color={c} />
    </div>
  );
}

export function GlobalMarketOverview() {
  const [state, setState] = useState(() => genState());

  useEffect(() => {
    const iv = setInterval(() => setState(genState()), 8000);
    return () => clearInterval(iv);
  }, []);

  const groupTitles = { americas: '🌎 Americas', europe: '🌍 Europe', asiapac: '🌏 Asia-Pacific' };

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="blink-dot cyan" />
        <span className="panel-title">GLOBAL MARKET OVERVIEW</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, background: 'var(--border)' }}>
        {['americas', 'europe', 'asiapac'].map(region => (
          <div key={region} style={{ background: 'var(--bg1)' }}>
            <div style={{
              padding: '6px 10px',
              fontSize: 10, fontWeight: 700, letterSpacing: '0.06em',
              color: 'var(--cyan-dim)', borderBottom: '1px solid var(--border)',
              background: 'var(--bg3)',
            }}>
              {groupTitles[region]}
            </div>
            <div style={{
              display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1fr 80px',
              padding: '4px 8px', fontSize: 7, color: 'var(--text-dim)', letterSpacing: '0.06em',
              borderBottom: '1px solid var(--border)',
            }}>
              <span>INDEX / VALUE</span>
              <span style={{ textAlign: 'right' }}>1D %</span>
              <span style={{ textAlign: 'right' }}>1W %</span>
              <span style={{ textAlign: 'right' }}>YTD %</span>
              <span style={{ textAlign: 'right' }}>5-DAY</span>
            </div>
            {state[region].map(idx => <MarketRow key={idx.id} idx={idx} />)}
          </div>
        ))}
      </div>
    </div>
  );
}
