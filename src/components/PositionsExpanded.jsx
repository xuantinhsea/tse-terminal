import React from 'react';
import { fmtJPY, fmtPct, getChangeColor } from '../utils/formatters.js';

export function PositionsExpanded({ positions, stockPrices, aiSignals = {}, onSelect }) {
  const enriched = positions.map(p => {
    const cur = stockPrices[p.symbol]?.price || p.avgPrice;
    const sp = stockPrices[p.symbol];
    const pnl = (cur - p.avgPrice) * p.shares;
    const pnlPct = ((cur - p.avgPrice) / p.avgPrice) * 100;
    const dayChg = sp?.change ? sp.change * p.shares : 0;
    const dayChgPct = sp?.changePct ?? 0;
    const value = cur * p.shares;
    return { ...p, currentPrice: cur, pnl, pnlPct, dayChg, dayChgPct, value };
  });

  const totalValue = enriched.reduce((s, p) => s + p.value, 0);
  const totalPnl = enriched.reduce((s, p) => s + p.pnl, 0);
  const totalDay = enriched.reduce((s, p) => s + p.dayChg, 0);

  const exportCSV = () => {
    const rows = [['Ticker', 'Company', 'Sector', 'Entry', 'Current', 'Shares', 'Value', 'P&L', 'P&L%', 'Day Δ', 'Day %']];
    enriched.forEach(p => rows.push([p.symbol, p.nameEn, p.sector, p.avgPrice, p.currentPrice, p.shares, p.value.toFixed(0), p.pnl.toFixed(0), p.pnlPct.toFixed(2), p.dayChg.toFixed(0), p.dayChgPct.toFixed(2)]));
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `tse-portfolio-${Date.now()}.csv`;
    a.click(); URL.revokeObjectURL(url);
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="blink-dot green" />
        <span className="panel-title">POSITIONS — EXPANDED VIEW</span>
        <button className="btn-icon" onClick={exportCSV} style={{ marginLeft: 'auto' }}>EXPORT CSV</button>
      </div>
      <div style={{ padding: 8 }}>
        <table className="calendar-table">
          <thead>
            <tr>
              <th>TICKER</th>
              <th>COMPANY</th>
              <th>SECTOR</th>
              <th>ENTRY ¥</th>
              <th>CURRENT ¥</th>
              <th>SHARES</th>
              <th>VALUE</th>
              <th>UNRL P&L</th>
              <th>P&L %</th>
              <th>DAY Δ</th>
              <th>DAY %</th>
              <th>AI</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {enriched.map(p => {
              const c = getChangeColor(p.pnl);
              const dc = getChangeColor(p.dayChg);
              const sig = aiSignals[p.symbol];
              const sigText = sig?.side === 'BUY' ? `B${sig.rank}` : sig?.side === 'SELL' ? `S${sig.rank}` : '—';
              const sigColor = sig?.side === 'BUY' ? 'var(--green)' : sig?.side === 'SELL' ? 'var(--red)' : 'var(--text-dim)';
              const action = p.pnlPct > 8 ? 'TRIM' : p.pnlPct < -5 ? 'REVIEW' : 'HOLD';
              const actionColor = action === 'TRIM' ? 'var(--amber)' : action === 'REVIEW' ? 'var(--red)' : 'var(--text-dim)';
              return (
                <tr key={p.id} style={{ cursor: 'pointer' }} onClick={() => onSelect && onSelect(p.symbol)}>
                  <td style={{ color: 'var(--cyan)', fontWeight: 700 }}>{p.symbol}</td>
                  <td>{p.nameEn}</td>
                  <td style={{ color: 'var(--text-dim)' }}>{(p.sector || '').split(' /')[0]}</td>
                  <td>{fmtJPY(p.avgPrice)}</td>
                  <td>{fmtJPY(p.currentPrice)}</td>
                  <td>{p.shares.toLocaleString()}</td>
                  <td>{fmtJPY(p.value)}</td>
                  <td style={{ color: c, fontWeight: 700 }}>{p.pnl >= 0 ? '+' : ''}{Math.round(p.pnl).toLocaleString()}</td>
                  <td style={{ color: c }}>{fmtPct(p.pnlPct, 1)}</td>
                  <td style={{ color: dc }}>{p.dayChg >= 0 ? '+' : ''}{Math.round(p.dayChg).toLocaleString()}</td>
                  <td style={{ color: dc }}>{fmtPct(p.dayChgPct, 2)}</td>
                  <td style={{ color: sigColor, fontWeight: 700 }}>{sigText}</td>
                  <td style={{ color: actionColor, fontWeight: 700 }}>{action}</td>
                </tr>
              );
            })}
            {enriched.length === 0 && (
              <tr><td colSpan={13} style={{ textAlign: 'center', color: 'var(--text-dim)', padding: 20 }}>No open positions</td></tr>
            )}
          </tbody>
          <tfoot>
            <tr style={{ background: 'var(--bg3)', borderTop: '2px solid var(--border2)' }}>
              <td colSpan={6} style={{ textAlign: 'right', color: 'var(--text-dim)', fontSize: 8, letterSpacing: '0.1em' }}>TOTAL</td>
              <td style={{ fontWeight: 700, color: 'var(--text-bright)' }}>{fmtJPY(totalValue)}</td>
              <td style={{ fontWeight: 700, color: getChangeColor(totalPnl) }}>{totalPnl >= 0 ? '+' : ''}{Math.round(totalPnl).toLocaleString()}</td>
              <td colSpan={1} />
              <td style={{ fontWeight: 700, color: getChangeColor(totalDay) }}>{totalDay >= 0 ? '+' : ''}{Math.round(totalDay).toLocaleString()}</td>
              <td colSpan={3} />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
