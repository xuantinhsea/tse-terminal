import React, { useState } from 'react';
import { IPO_CALENDAR } from '../data/ipos.js';

const STATUS_GROUP = {
  recent: 'RECENTLY LISTED (last 30 days)',
  thisweek: 'THIS WEEK IPOs',
  next: 'NEXT MONTH IPOs',
};

function IPORow({ ipo, expanded, onToggle }) {
  const totalRaise = ipo.raiseB.toFixed(1);
  return (
    <>
      <tr
        className={ipo.status === 'thisweek' ? 'thisweek' : ipo.status === 'recent' ? '' : ''}
        onClick={onToggle}
        style={{ cursor: 'pointer' }}
      >
        <td>{ipo.listingDate}</td>
        <td style={{ color: 'var(--cyan)', fontWeight: 700 }}>{ipo.ticker}</td>
        <td style={{ fontWeight: 600 }}>{ipo.company}</td>
        <td style={{ color: 'var(--text-dim)' }}>{ipo.sector}</td>
        <td>¥{ipo.offeringPrice.toLocaleString()}</td>
        <td style={{ color: 'var(--text-dim)' }}>¥{ipo.rangeLow.toLocaleString()}–¥{ipo.rangeHigh.toLocaleString()}</td>
        <td>{(ipo.sharesOffered / 1_000_000).toFixed(1)}M</td>
        <td>¥{totalRaise}B</td>
        <td>{ipo.underwriter}</td>
        <td>
          {ipo.status === 'recent' && ipo.postPerf !== undefined && (
            <div style={{ fontSize: 9, color: ipo.postPerf >= 0 ? 'var(--green)' : 'var(--red)' }}>
              {ipo.postPerf >= 0 ? '+' : ''}{ipo.postPerf.toFixed(1)}%
            </div>
          )}
          <span className={`outlook-badge outlook-${ipo.aiOutlook}`}>{ipo.aiOutlook}</span>
        </td>
      </tr>
      {expanded && (
        <tr>
          <td colSpan={10} style={{ background: 'var(--bg3)', padding: 12 }}>
            <div style={{ fontSize: 10, color: 'var(--text)', lineHeight: 1.6, marginBottom: 8 }}>{ipo.description}</div>
            <div style={{ display: 'flex', gap: 16, fontSize: 9, color: 'var(--text-dim)' }}>
              <span>AI Assessment: <span style={{ color: ipo.aiOutlook === 'PARTICIPATE' ? 'var(--green)' : ipo.aiOutlook === 'WATCH' ? 'var(--amber)' : 'var(--red)', fontWeight: 700 }}>{ipo.aiOutlook}</span></span>
              <span>Total raise: <span style={{ color: 'var(--text)' }}>¥{totalRaise}B</span></span>
              <span>Lead underwriter: <span style={{ color: 'var(--text)' }}>{ipo.underwriter}</span></span>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

export function IPOCalendar() {
  const [expanded, setExpanded] = useState(null);

  const groups = ['thisweek', 'next', 'recent'];

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="blink-dot gold" />
        <span className="panel-title">IPO CALENDAR</span>
        <span style={{ marginLeft: 'auto', fontSize: 8, color: 'var(--text-dim)' }}>
          {IPO_CALENDAR.length} listings · click row for details
        </span>
      </div>
      <div style={{ padding: 8 }}>
        {groups.map(g => {
          const items = IPO_CALENDAR.filter(i => i.status === g);
          if (items.length === 0) return null;
          return (
            <div key={g} style={{ marginBottom: 16 }}>
              <div style={{
                fontSize: 9,
                color: g === 'thisweek' ? 'var(--amber)' : 'var(--cyan)',
                letterSpacing: '0.1em', marginBottom: 6,
                padding: '4px 8px',
                background: g === 'thisweek' ? 'rgba(255,170,0,0.08)' : 'transparent',
                borderLeft: `3px solid ${g === 'thisweek' ? 'var(--amber)' : 'var(--cyan)'}`,
              }}>{STATUS_GROUP[g]}</div>
              <table className="calendar-table">
                <thead>
                  <tr>
                    <th>DATE</th>
                    <th>TICKER</th>
                    <th>COMPANY</th>
                    <th>SECTOR</th>
                    <th>OFFER ¥</th>
                    <th>RANGE</th>
                    <th>SHARES</th>
                    <th>RAISE</th>
                    <th>UNDERWRITER</th>
                    <th>OUTLOOK</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map(ipo => (
                    <IPORow
                      key={ipo.ticker}
                      ipo={ipo}
                      expanded={expanded === ipo.ticker}
                      onToggle={() => setExpanded(expanded === ipo.ticker ? null : ipo.ticker)}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </div>
    </div>
  );
}
