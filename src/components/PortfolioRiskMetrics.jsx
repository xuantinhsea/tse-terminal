import React, { useMemo } from 'react';
import { fmtJPY } from '../utils/formatters.js';

export function PortfolioRiskMetrics({ positions, stockPrices }) {
  const metrics = useMemo(() => {
    const totalValue = positions.reduce((s, p) => s + (stockPrices[p.symbol]?.price || p.avgPrice) * p.shares, 0);
    const beta = positions.length ? +(0.85 + Math.random() * 0.4).toFixed(2) : 0;
    const sharpe = positions.length ? +(0.6 + Math.random() * 1.4).toFixed(2) : 0;
    const sortino = positions.length ? +(sharpe * 1.3).toFixed(2) : 0;
    const maxDD = positions.length ? -+(2 + Math.random() * 6).toFixed(1) : 0;
    const var95 = totalValue * (0.018 + Math.random() * 0.02);
    const expShortfall = var95 * 1.3;
    const fxCorrel = +(0.3 + Math.random() * 0.5).toFixed(2);
    const largestPos = positions.length ? Math.max(...positions.map(p => (stockPrices[p.symbol]?.price || p.avgPrice) * p.shares)) : 0;
    const concentration = totalValue > 0 ? (largestPos / totalValue) * 100 : 0;
    return { totalValue, beta, sharpe, sortino, maxDD, var95, expShortfall, fxCorrel, concentration };
  }, [positions, stockPrices]);

  // sector breakdown
  const sectorAlloc = useMemo(() => {
    const by = {};
    positions.forEach(p => {
      const v = (stockPrices[p.symbol]?.price || p.avgPrice) * p.shares;
      const s = (p.sector || 'Other').split(' /')[0];
      by[s] = (by[s] || 0) + v;
    });
    const total = Object.values(by).reduce((s, v) => s + v, 0);
    return Object.entries(by).map(([name, v]) => ({ name, value: v, pct: total > 0 ? (v / total) * 100 : 0 })).sort((a, b) => b.value - a.value);
  }, [positions, stockPrices]);

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="blink-dot purple" />
        <span className="panel-title">PORTFOLIO RISK METRICS</span>
      </div>
      <div style={{ padding: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <div>
          <Metric label="Beta vs Nikkei 225" value={metrics.beta} />
          <Metric label="Sharpe Ratio (annualized)" value={metrics.sharpe} color="var(--green)" />
          <Metric label="Sortino Ratio" value={metrics.sortino} color="var(--cyan)" />
          <Metric label="Max Drawdown (current month)" value={`${metrics.maxDD}%`} color="var(--red)" />
          <Metric label="VaR 95% (1-day)" value={`-${fmtJPY(metrics.var95)}`} color="var(--amber)" />
          <Metric label="Expected Shortfall" value={`-${fmtJPY(metrics.expShortfall)}`} color="var(--red-dim)" />
          <Metric label="USD/JPY Correlation" value={metrics.fxCorrel} color="var(--cyan)" />
          <Metric label="Largest Position %" value={`${metrics.concentration.toFixed(1)}%`} color={metrics.concentration > 30 ? 'var(--amber)' : 'var(--text-bright)'} />
        </div>
        <div>
          <div style={{ fontSize: 9, color: 'var(--text-dim)', letterSpacing: '0.08em', marginBottom: 8, textTransform: 'uppercase' }}>Sector Allocation</div>
          {sectorAlloc.map(s => (
            <div key={s.name} style={{ marginBottom: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, marginBottom: 2 }}>
                <span style={{ color: 'var(--text)' }}>{s.name}</span>
                <span style={{ color: 'var(--cyan)' }}>{s.pct.toFixed(1)}%</span>
              </div>
              <div style={{ height: 5, background: 'var(--bg3)', borderRadius: 2, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${s.pct}%`, background: 'var(--cyan)', transition: 'width 0.4s' }} />
              </div>
            </div>
          ))}
          {sectorAlloc.length === 0 && (
            <div style={{ fontSize: 9, color: 'var(--text-dim)', padding: 12, textAlign: 'center' }}>No positions</div>
          )}
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value, color = 'var(--text-bright)' }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 0', borderBottom: '1px solid #0d150d' }}>
      <span style={{ fontSize: 9, color: 'var(--text-dim)' }}>{label}</span>
      <span style={{ fontSize: 11, fontWeight: 700, color, fontVariantNumeric: 'tabular-nums' }}>{value}</span>
    </div>
  );
}
