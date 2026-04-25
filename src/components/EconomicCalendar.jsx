import React from 'react';
import { ECONOMIC_EVENTS } from '../data/economicEvents.js';

function daysUntil(dateStr) {
  const t = new Date(dateStr).getTime();
  return Math.ceil((t - Date.now()) / (24 * 3600 * 1000));
}

const REGION_LABEL = { JP: 'Japan', US: 'United States', EU: 'Eurozone', CN: 'China' };

export function EconomicCalendar() {
  return (
    <div className="panel">
      <div className="panel-header">
        <div className="blink-dot amber" />
        <span className="panel-title">ECONOMIC CALENDAR</span>
        <span style={{ marginLeft: 'auto', fontSize: 8, color: 'var(--text-dim)' }}>
          14-day window · {ECONOMIC_EVENTS.length} events
        </span>
      </div>
      <div style={{ padding: 8 }}>
        <table className="calendar-table">
          <thead>
            <tr>
              <th>DATE</th>
              <th>TIME (JST)</th>
              <th>REGION</th>
              <th>EVENT</th>
              <th>PREVIOUS</th>
              <th>CONSENSUS</th>
              <th>ACTUAL</th>
              <th>IMPACT</th>
              <th>NOTE</th>
            </tr>
          </thead>
          <tbody>
            {ECONOMIC_EVENTS.map((e, i) => {
              const days = daysUntil(e.date);
              const cls = days === 0 ? 'today' : (days > 0 && days <= 7) ? 'thisweek' : '';
              return (
                <tr key={i} className={cls}>
                  <td>{e.date}</td>
                  <td style={{ color: 'var(--cyan)' }}>{e.time}</td>
                  <td style={{ color: 'var(--amber)', fontWeight: 700 }}>{e.region} · {REGION_LABEL[e.region]}</td>
                  <td style={{ fontWeight: 600 }}>{e.name}</td>
                  <td>{e.previous}</td>
                  <td style={{ color: 'var(--text-dim)' }}>{e.consensus}</td>
                  <td>{e.actual || <span style={{ color: 'var(--text-dim)' }}>—</span>}</td>
                  <td><span className={`impact-badge impact-${e.impact}`}>{e.impact}</span></td>
                  <td style={{ color: 'var(--text-dim)', maxWidth: 280 }}>{e.note}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
