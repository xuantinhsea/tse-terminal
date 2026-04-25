import React from 'react';
import { EARNINGS_CALENDAR } from '../data/earnings.js';

function daysUntil(dateStr) {
  const t = new Date(dateStr).getTime();
  const now = Date.now();
  return Math.ceil((t - now) / (24 * 3600 * 1000));
}

export function EarningsCalendarCompact({ onSelect }) {
  const items = EARNINGS_CALENDAR.filter(e => daysUntil(e.date) >= -7).slice(0, 8);

  return (
    <div className="panel" style={{ height: 280 }}>
      <div className="panel-header">
        <div className="blink-dot purple" />
        <span className="panel-title">EARNINGS CALENDAR</span>
        <span style={{ marginLeft: 'auto', fontSize: 7, color: 'var(--text-dim)' }}>14-day</span>
      </div>
      <div style={{ overflowY: 'auto', flex: 1 }}>
        <table className="calendar-table">
          <thead>
            <tr>
              <th>DAYS</th>
              <th>TICKER</th>
              <th>EXP MOVE</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {items.map((e, i) => {
              const days = daysUntil(e.date);
              const cls = days === 0 ? 'today' : days <= 7 ? 'thisweek' : '';
              const isReported = e.actualEPS !== null;
              const surprise = isReported ? ((e.actualEPS - e.consensusEPS) / e.consensusEPS) * 100 : 0;
              return (
                <tr key={i} className={cls} onClick={() => onSelect && onSelect(e.ticker)} style={{ cursor: 'pointer' }}>
                  <td>{days <= 0 ? (days === 0 ? 'TODAY' : `${-days}d ago`) : `${days}d`}</td>
                  <td style={{ color: 'var(--cyan)', fontWeight: 700 }}>{e.ticker}</td>
                  <td style={{ color: 'var(--amber)' }}>±{e.expectedMovePct}%</td>
                  <td>
                    {isReported ? (
                      <span style={{ color: surprise >= 0 ? 'var(--green)' : 'var(--red)' }}>
                        {surprise >= 0 ? `BEAT +${surprise.toFixed(1)}%` : `MISS ${surprise.toFixed(1)}%`}
                      </span>
                    ) : (
                      <span style={{ color: 'var(--text-dim)' }}>upcoming</span>
                    )}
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

export function EarningsCalendarFull({ onSelect }) {
  return (
    <div className="panel">
      <div className="panel-header">
        <div className="blink-dot purple" />
        <span className="panel-title">EARNINGS CALENDAR — FULL VIEW</span>
        <span style={{ marginLeft: 'auto', fontSize: 8, color: 'var(--text-dim)' }}>30-day window</span>
      </div>
      <div style={{ padding: 8 }}>
        <table className="calendar-table">
          <thead>
            <tr>
              <th>DATE</th>
              <th>TICKER</th>
              <th>COMPANY</th>
              <th>PERIOD</th>
              <th>CONSENSUS EPS</th>
              <th>ACTUAL</th>
              <th>EXP MOVE</th>
              <th>BEAT RATE</th>
              <th>AI PREVIEW</th>
            </tr>
          </thead>
          <tbody>
            {EARNINGS_CALENDAR.map((e, i) => {
              const days = daysUntil(e.date);
              const cls = days === 0 ? 'today' : days > 0 && days <= 7 ? 'thisweek' : '';
              const isReported = e.actualEPS !== null;
              const surprise = isReported ? ((e.actualEPS - e.consensusEPS) / e.consensusEPS) * 100 : 0;
              return (
                <tr key={i} className={cls} onClick={() => onSelect && onSelect(e.ticker)} style={{ cursor: 'pointer' }}>
                  <td>{e.date}</td>
                  <td style={{ color: 'var(--cyan)', fontWeight: 700 }}>{e.ticker}</td>
                  <td>{e.company}</td>
                  <td style={{ color: 'var(--text-dim)' }}>{e.period}</td>
                  <td>¥{e.consensusEPS}</td>
                  <td>
                    {isReported ? (
                      <span style={{ color: surprise >= 0 ? 'var(--green)' : 'var(--red)' }}>
                        ¥{e.actualEPS} ({surprise >= 0 ? '+' : ''}{surprise.toFixed(1)}%)
                      </span>
                    ) : <span style={{ color: 'var(--text-dim)' }}>—</span>}
                  </td>
                  <td style={{ color: 'var(--amber)' }}>±{e.expectedMovePct}%</td>
                  <td>{e.historicalBeatRate ? `${(e.historicalBeatRate * 100).toFixed(0)}%` : '—'}</td>
                  <td style={{ color: 'var(--text-dim)', maxWidth: 280 }}>{e.aiPreview}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
