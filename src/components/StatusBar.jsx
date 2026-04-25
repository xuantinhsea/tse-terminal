import React, { useState, useEffect } from 'react';
import { fmtUptime } from '../utils/formatters.js';

export function StatusBar({ latency, agentCount, ordersCount, sessionStart, marketState }) {
  const [uptime, setUptime] = useState('00:00:00');

  useEffect(() => {
    const iv = setInterval(() => setUptime(fmtUptime(sessionStart)), 1000);
    return () => clearInterval(iv);
  }, [sessionStart]);

  const latencyColor = latency < 15 ? 'good' : latency < 30 ? 'cyan' : 'warn';

  return (
    <div className="statusbar">
      <div className="statusbar-item">
        <span className="blink-dot green" />
        <span>CONNECTION</span>
        <span className={`val ${latencyColor}`}>{latency}ms</span>
      </div>

      <div className="statusbar-item">
        <span>AGENTS ACTIVE</span>
        <span className="val good">{agentCount?.toLocaleString()}</span>
      </div>

      <div className="statusbar-item">
        <span>ORDERS SENT</span>
        <span className="val">{ordersCount}</span>
      </div>

      <div className="statusbar-item">
        <span>SESSION UPTIME</span>
        <span className="val">{uptime}</span>
      </div>

      <div className="statusbar-item">
        <span>EXCHANGE</span>
        <span className="val">TSE PRIME / OSE / JASDAQ</span>
      </div>

      <div style={{ marginLeft: 'auto' }} className="statusbar-item">
        <span>SIM ENGINE</span>
        <span className="blink-dot cyan" style={{ marginLeft: 4 }} />
        <span className="val" style={{ color: 'var(--cyan)' }}>v2.4.1-DEV</span>
      </div>

      <div className="statusbar-item">
        <span>DATA</span>
        <span className="val" style={{ color: 'var(--amber)' }}>SIMULATED</span>
      </div>
    </div>
  );
}
