import React, { useState } from 'react';
import { useAllMarginRatios } from '../hooks/useMarginRatio.js';

export function MarginTradingTable({ stocks }) {
  const symbols = stocks.map(s => s.symbol);
  const data = useAllMarginRatios(symbols);
  const [sortBy, setSortBy] = useState('ratio');
  const [sortDir, setSortDir] = useState('desc');

  const rows = stocks.map(s => ({
    ...s,
    ...(data[s.symbol] || { buyBalance: 0, sellBalance: 0, ratio: 0, wow: 0, sparkline: [] }),
  }));

  rows.sort((a, b) => {
    const av = a[sortBy] ?? 0; const bv = b[sortBy] ?? 0;
    return sortDir === 'desc' ? bv - av : av - bv;
  });

  const setSort = (col) => {
    if (sortBy === col) setSortDir(d => d === 'desc' ? 'asc' : 'desc');
    else { setSortBy(col); setSortDir('desc'); }
  };

  const headerCell = (label, col) => (
    <th onClick={() => setSort(col)} style={{ cursor: 'pointer', userSelect: 'none' }}>
      {label} {sortBy === col && (sortDir === 'desc' ? '▼' : '▲')}
    </th>
  );

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="blink-dot amber" />
        <span className="panel-title">MARGIN TRADING RATIOS — ALL WATCHLIST</span>
        <span style={{ marginLeft: 'auto', fontSize: 8, color: 'var(--text-dim)' }}>
          Click column to sort · Highlights show squeeze risk
        </span>
      </div>
      <div style={{ padding: 8 }}>
        <table className="calendar-table">
          <thead>
            <tr>
              {headerCell('TICKER', 'symbol')}
              <th>COMPANY</th>
              {headerCell('MARGIN BUY (M)', 'buyBalance')}
              {headerCell('MARGIN SELL (M)', 'sellBalance')}
              {headerCell('RATIO B/S', 'ratio')}
              {headerCell('WoW Δ', 'wow')}
              <th>RISK LEVEL</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => {
              const level = r.ratio > 5 ? 'HIGH SQUEEZE' : r.ratio < 1 ? 'SHORT HEAVY' : 'NEUTRAL';
              const color = r.ratio > 5 ? 'var(--amber)' : r.ratio < 1 ? 'var(--cyan)' : '#666';
              const rowCls = r.ratio > 5 ? 'priority' : '';
              return (
                <tr key={r.symbol} className={rowCls}>
                  <td style={{ color: 'var(--cyan)', fontWeight: 700 }}>{r.symbol}</td>
                  <td>{r.nameEn}</td>
                  <td style={{ color: 'var(--green)' }}>{r.buyBalance}M sh</td>
                  <td style={{ color: 'var(--red)' }}>{r.sellBalance}M sh</td>
                  <td style={{ color, fontWeight: 700 }}>{r.ratio}x</td>
                  <td style={{ color: r.wow >= 0 ? 'var(--green)' : 'var(--red)' }}>
                    {r.wow >= 0 ? '+' : ''}{r.wow.toFixed(2)}
                  </td>
                  <td>
                    <span className="margin-level-badge" style={{ color, borderColor: color, background: `${color}1a` }}>
                      {level}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
