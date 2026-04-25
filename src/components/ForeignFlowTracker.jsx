import React from 'react';
import { fmtJPYBillions } from '../utils/formatters.js';

const SENTIMENT_COLORS = {
  'HEAVY ACCUMULATION': 'var(--green)',
  'ACCUMULATION': 'var(--green-dim)',
  'NEUTRAL': '#888',
  'DISTRIBUTION': 'var(--amber)',
  'HEAVY DISTRIBUTION': 'var(--red)',
};

export function ForeignFlowTracker({ history, today, week, month, sentiment, correlation, compact = false }) {
  const maxAbs = Math.max(...history.map(h => Math.abs(h.flow)), 1);

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="blink-dot teal" />
        <span className="panel-title">FOREIGN INVESTOR FLOW</span>
        <span style={{ marginLeft: 'auto', fontSize: 8, color: 'var(--text-dim)' }}>
          ~70% of TSE daily volume
        </span>
      </div>
      <div style={{ padding: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
          <span style={{ fontSize: 9, color: 'var(--text-dim)' }}>Today</span>
          <span style={{
            fontSize: 13, fontWeight: 700,
            color: today >= 0 ? 'var(--green)' : 'var(--red)',
          }}>
            {today >= 0 ? '+' : ''}¥{fmtJPYBillions(today)} {today >= 0 ? 'NET BUY' : 'NET SELL'}
          </span>
        </div>

        {/* Bar chart */}
        <div className="flow-bar-chart">
          {history.slice(-10).map((d, i) => {
            const isPos = d.flow >= 0;
            const heightPct = (Math.abs(d.flow) / maxAbs) * 100;
            return (
              <div key={i} className="flow-bar-item" title={`¥${fmtJPYBillions(d.flow)}`}>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column-reverse', alignItems: 'center', width: '100%' }}>
                  {isPos && (
                    <div className="flow-bar-fill" style={{
                      background: 'rgba(0,255,136,0.7)',
                      height: `${heightPct * 0.4}px`,
                    }} />
                  )}
                </div>
                <div style={{ width: '100%', height: 1, background: 'var(--border2)' }} />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
                  {!isPos && (
                    <div className="flow-bar-fill" style={{
                      background: 'rgba(255,68,102,0.7)',
                      height: `${heightPct * 0.4}px`,
                    }} />
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 7, color: 'var(--text-dim)', marginTop: 2 }}>
          <span>10d ago</span>
          <span>today</span>
        </div>

        <div className="flow-summary-grid">
          <div className="flow-summary-card">
            <div className="flow-summary-label">5-DAY</div>
            <div className="flow-summary-val" style={{ color: week >= 0 ? 'var(--green)' : 'var(--red)' }}>
              {week >= 0 ? '+' : ''}¥{fmtJPYBillions(week)}
            </div>
          </div>
          <div className="flow-summary-card">
            <div className="flow-summary-label">20-DAY</div>
            <div className="flow-summary-val" style={{ color: month >= 0 ? 'var(--green)' : 'var(--red)' }}>
              {month >= 0 ? '+' : ''}¥{fmtJPYBillions(month)}
            </div>
          </div>
          <div className="flow-summary-card">
            <div className="flow-summary-label">CORREL · N225</div>
            <div className="flow-summary-val" style={{ color: 'var(--cyan)' }}>{correlation.toFixed(2)}</div>
          </div>
        </div>

        <div style={{ marginTop: 10, padding: '8px 10px', background: 'var(--bg3)', borderRadius: 3, border: '1px solid var(--border)' }}>
          <div style={{ fontSize: 8, color: 'var(--text-dim)', marginBottom: 4 }}>5-DAY TREND</div>
          <div style={{ fontSize: 11, fontWeight: 700, color: SENTIMENT_COLORS[sentiment] || '#888', letterSpacing: '0.06em' }}>
            {sentiment}
          </div>
          <div style={{ fontSize: 8, color: 'var(--text-dim)', marginTop: 4 }}>
            Impact on Nikkei: {correlation > 0.7 ? 'HIGH' : correlation > 0.4 ? 'MEDIUM' : 'LOW'}
          </div>
        </div>
      </div>
    </div>
  );
}
