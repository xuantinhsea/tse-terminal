import React from 'react';
import { fmtJPY, fmtPct, getChangeColor } from '../utils/formatters.js';

export function Positions({ positions, stockPrices }) {
  const enriched = positions.map(p => {
    const cur = stockPrices[p.symbol]?.price || p.avgPrice;
    const pnl = (cur - p.avgPrice) * p.shares;
    const pnlPct = ((cur - p.avgPrice) / p.avgPrice) * 100;
    return { ...p, currentPrice: cur, pnl, pnlPct };
  });

  const totalPnl = enriched.reduce((s, p) => s + p.pnl, 0);
  const totalValue = enriched.reduce((s, p) => s + p.currentPrice * p.shares, 0);
  const totalPnlPct = totalValue > 0 ? (totalPnl / Math.max(1, totalValue - totalPnl)) * 100 : 0;
  const tColor = getChangeColor(totalPnl);

  return (
    <div className="panel positions-panel">
      <div className="panel-header">
        <div className="blink-dot green" />
        <span className="panel-title">Open Positions</span>
        <span className="panel-badge" style={{ background: 'rgba(0,255,136,0.06)', border: '1px solid var(--border2)', color: 'var(--text-dim)', marginLeft: 'auto' }}>
          {enriched.length} positions
        </span>
      </div>
      <div className="pos-header-row">
        <span>HOLDING</span>
        <span style={{ textAlign: 'right' }}>P&L (¥)</span>
        <span style={{ textAlign: 'right' }}>P&L %</span>
      </div>
      <div className="positions-scroll">
        {enriched.length === 0 && (
          <div style={{ padding: 12, fontSize: 9, color: 'var(--text-dim)', textAlign: 'center' }}>
            No open positions
          </div>
        )}
        {enriched.map(p => {
          const c = getChangeColor(p.pnl);
          return (
            <div key={p.id} className="pos-row">
              <div>
                <div className="pos-symbol">{p.symbol}</div>
                <div className="pos-name">{p.nameEn}</div>
                <div className="pos-shares">{p.shares.toLocaleString()} sh @ {fmtJPY(p.avgPrice)}</div>
              </div>
              <div className="pos-pl" style={{ color: c }}>{p.pnl >= 0 ? '+' : ''}{Math.round(p.pnl).toLocaleString('en-US')}</div>
              <div className="pos-pl-pct" style={{ color: c }}>{fmtPct(p.pnlPct, 1)}</div>
            </div>
          );
        })}
      </div>
      <div className="pos-total-row">
        <div>
          <div className="pos-total-label">DAY P&L</div>
          <div style={{ fontSize: 7, color: 'var(--text-dim)', marginTop: 1 }}>Value {fmtJPY(totalValue)}</div>
        </div>
        <div>
          <div className="pos-total-val" style={{ color: tColor }}>
            {totalPnl >= 0 ? '+' : ''}{Math.round(totalPnl).toLocaleString('en-US')} JPY
          </div>
          <div style={{ fontSize: 9, color: tColor, textAlign: 'right', fontWeight: 600 }}>{fmtPct(totalPnlPct, 2)}</div>
        </div>
      </div>
    </div>
  );
}
