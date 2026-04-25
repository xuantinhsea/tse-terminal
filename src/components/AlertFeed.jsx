import React from 'react';
import { timeAgoEn } from '../utils/formatters.js';

const TYPE_LABEL = {
  ai: 'AI',
  tech: 'TECH',
  risk: 'RISK',
  earn: 'EARN',
  foreign: 'FLOW',
  ipo: 'IPO',
  circuit: 'CIRCUIT',
};

export function AlertFeed({ alerts, onAlertClick, circuitEvents = [] }) {
  // merge circuit-breaker events as priority alerts at the top
  const cbAlerts = circuitEvents.map(e => ({
    id: 'cb-' + e.id,
    type: 'circuit',
    symbol: e.symbol,
    priority: true,
    timestamp: e.timestamp,
    msg: e.direction === 'UP'
      ? `[${e.symbol}] HIT UPPER LIMIT — STOP HIGH`
      : e.direction === 'DOWN'
        ? `[${e.symbol}] HIT LOWER LIMIT — STOP LOW`
        : `[${e.symbol}] TRADING HALT — Circuit breaker triggered`,
  }));

  const merged = [...cbAlerts, ...alerts]
    .sort((a, b) => (b.priority ? 1 : 0) - (a.priority ? 1 : 0));

  return (
    <div className="panel alert-panel">
      <div className="panel-header">
        <div className="blink-dot blue" />
        <span className="panel-title">DEXTER Alerts</span>
        <span className="panel-badge" style={{ background: 'rgba(68,119,255,0.12)', border: '1px solid var(--blue-dim)', color: 'var(--blue)' }}>
          {merged.length}
        </span>
      </div>
      <div className="alert-scroll">
        {merged.map(a => (
          <div
            key={a.id}
            className={`alert-item ${a.priority ? 'priority' : ''}`}
            onClick={() => onAlertClick(a.symbol)}
          >
            <div className={`alert-dot ${a.type}`} />
            <div className="alert-content">
              <div className="alert-msg">{a.msg}</div>
              <div className="alert-time">
                <span style={{ color: 'var(--cyan-dim)', marginRight: 4 }}>{TYPE_LABEL[a.type] || a.type.toUpperCase()}</span>
                {timeAgoEn(a.timestamp)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
