import React from 'react';
import { fmtJPY } from '../utils/formatters.js';

function Sparkline({ data, color, width = 120, height = 24 }) {
  if (!data || data.length === 0) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * height;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  return (
    <svg width={width} height={height} style={{ display: 'block' }}>
      <polyline fill="none" stroke={color} strokeWidth={1.2} points={points} />
    </svg>
  );
}

export function MarginTradingRatio({ symbol, data }) {
  return (
    <div className="panel margin-panel">
      <div className="panel-header">
        <div className="blink-dot amber" />
        <span className="panel-title">MARGIN TRADING RATIO</span>
        <span style={{ marginLeft: 'auto', fontSize: 8, color: 'var(--text-dim)' }}>{symbol}</span>
      </div>
      <div className="margin-grid">
        <div className="margin-grid-item">
          <span className="margin-grid-label">Margin Buy</span>
          <span className="margin-grid-val" style={{ color: 'var(--green)' }}>{data.buyBalance}M sh</span>
        </div>
        <div className="margin-grid-item">
          <span className="margin-grid-label">Margin Sell</span>
          <span className="margin-grid-val" style={{ color: 'var(--red)' }}>{data.sellBalance}M sh</span>
        </div>
        <div className="margin-grid-item">
          <span className="margin-grid-label">Ratio (B/S)</span>
          <span className="margin-grid-val" style={{ color: data.color }}>{data.ratio}x</span>
        </div>
        <div className="margin-grid-item">
          <span className="margin-grid-label">WoW Δ</span>
          <span className="margin-grid-val" style={{ color: data.wow >= 0 ? 'var(--green)' : 'var(--red)' }}>
            {data.wow >= 0 ? '+' : ''}{data.wow.toFixed(2)}
          </span>
        </div>
      </div>
      <div style={{ padding: '0 8px 8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
          <span style={{ fontSize: 8, color: 'var(--text-dim)', letterSpacing: '0.06em' }}>8-WEEK RATIO</span>
          <span className="margin-level-badge" style={{ color: data.color, borderColor: data.color, background: `${data.color}1a` }}>
            {data.level}
          </span>
        </div>
        <Sparkline data={data.sparkline} color={data.color} width={260} height={28} />
      </div>
      <div style={{ padding: '6px 8px', borderTop: '1px solid var(--border)', fontSize: 8, color: 'var(--text-dim)', lineHeight: 1.5 }}>
        Ratios above 5x indicate crowded longs — sharp drops can trigger forced liquidations.
      </div>
    </div>
  );
}
