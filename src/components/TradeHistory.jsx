import React, { useState } from 'react';
import { fmtJPY, fmtJSTTime, fmtJSTDate } from '../utils/formatters.js';

export function TradeHistory({ trades }) {
  const [filter, setFilter] = useState('');

  const filtered = filter ? trades.filter(t => t.symbol.includes(filter) || t.nameEn.toLowerCase().includes(filter.toLowerCase())) : trades;

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="blink-dot cyan" />
        <span className="panel-title">TRADE HISTORY</span>
        <input
          placeholder="Filter by ticker..."
          value={filter}
          onChange={e => setFilter(e.target.value)}
          style={{
            marginLeft: 'auto',
            background: 'var(--bg3)', border: '1px solid var(--border2)',
            color: 'var(--text)', fontFamily: 'var(--font)', fontSize: 9,
            padding: '3px 8px', borderRadius: 2, outline: 'none',
          }}
        />
      </div>
      <div style={{ padding: 8 }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 20, fontSize: 10, color: 'var(--text-dim)' }}>
            No trades yet — place an order from the Cockpit tab.
          </div>
        ) : (
          <table className="calendar-table">
            <thead>
              <tr>
                <th>DATE</th>
                <th>TIME (JST)</th>
                <th>TICKER</th>
                <th>COMPANY</th>
                <th>SIDE</th>
                <th>TYPE</th>
                <th>QTY</th>
                <th>PRICE</th>
                <th>TOTAL</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id}>
                  <td>{fmtJSTDate(t.timestamp)}</td>
                  <td>{fmtJSTTime(t.timestamp)}</td>
                  <td style={{ color: 'var(--cyan)', fontWeight: 700 }}>{t.symbol}</td>
                  <td>{t.nameEn}</td>
                  <td style={{ color: t.side === 'BUY' ? 'var(--green)' : 'var(--red)', fontWeight: 700 }}>{t.side}</td>
                  <td style={{ color: 'var(--text-dim)' }}>{t.orderType}</td>
                  <td>{t.quantity.toLocaleString()}</td>
                  <td>{fmtJPY(t.price)}</td>
                  <td style={{ fontWeight: 700 }}>{fmtJPY(t.total)}</td>
                  <td>
                    <span style={{
                      fontSize: 8, padding: '2px 6px',
                      background: 'rgba(0,255,136,0.12)', color: 'var(--green)',
                      borderRadius: 2, border: '1px solid var(--green)',
                    }}>{t.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
