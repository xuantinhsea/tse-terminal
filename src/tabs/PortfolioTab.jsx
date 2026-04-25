import React, { useState, useEffect, useMemo } from 'react';
import { PositionsExpanded } from '../components/PositionsExpanded.jsx';
import { PortfolioRiskMetrics } from '../components/PortfolioRiskMetrics.jsx';
import { TradeHistory } from '../components/TradeHistory.jsx';
import { fmtJPY } from '../utils/formatters.js';

function PortfolioPLChart({ history, width = 800, height = 200 }) {
  if (history.length < 2) return null;
  const min = Math.min(...history.map(h => h.value), ...history.map(h => h.benchmark));
  const max = Math.max(...history.map(h => h.value), ...history.map(h => h.benchmark));
  const range = max - min || 1;
  const xOf = (i) => 30 + (i / Math.max(1, history.length - 1)) * (width - 50);
  const yOf = (v) => 16 + ((max - v) / range) * (height - 36);
  const portPath = history.map((h, i) => `${i === 0 ? 'M' : 'L'}${xOf(i)},${yOf(h.value)}`).join(' ');
  const benchPath = history.map((h, i) => `${i === 0 ? 'M' : 'L'}${xOf(i)},${yOf(h.benchmark)}`).join(' ');
  return (
    <svg width="100%" viewBox={`0 0 ${width} ${height}`}>
      <text x={20} y={16} fontSize={9} fill="var(--text-dim)" textAnchor="end">{(max).toFixed(0)}</text>
      <text x={20} y={height - 16} fontSize={9} fill="var(--text-dim)" textAnchor="end">{(min).toFixed(0)}</text>
      <path d={benchPath} fill="none" stroke="var(--text-dim)" strokeWidth={1.2} strokeDasharray="3,3" />
      <path d={portPath} fill="none" stroke="var(--green)" strokeWidth={1.8} />
      <text x={width - 12} y={20} fontSize={10} fill="var(--green)" textAnchor="end">Portfolio</text>
      <text x={width - 12} y={34} fontSize={10} fill="var(--text-dim)" textAnchor="end">— Nikkei 225</text>
    </svg>
  );
}

export function PortfolioTab({ sim, aiSignals }) {
  const [history, setHistory] = useState([]);

  const totalValue = useMemo(() => {
    return sim.positions.reduce((s, p) => s + (sim.stockPrices[p.symbol]?.price || p.avgPrice) * p.shares, 0);
  }, [sim.positions, sim.stockPrices]);

  // Track portfolio value vs benchmark over time
  useEffect(() => {
    if (totalValue === 0) return;
    setHistory(h => {
      const last = h[h.length - 1];
      const newEntry = {
        timestamp: Date.now(),
        value: totalValue,
        benchmark: (last?.benchmark || totalValue) * (1 + (Math.random() - 0.5) * 0.002),
      };
      return [...h.slice(-49), newEntry];
    });
  }, [totalValue]);

  return (
    <div className="scroll-page">
      <div className="scroll-section">
        <div className="scroll-section-header">
          <span className="scroll-section-icon">💼</span>
          <div>
            <div className="scroll-section-title">Open Positions — Full Detail</div>
            <div className="scroll-section-sub">All columns visible · CSV export available · click row to load in Cockpit</div>
          </div>
        </div>
        <PositionsExpanded
          positions={sim.positions}
          stockPrices={sim.stockPrices}
          aiSignals={aiSignals}
          onSelect={sim.selectSymbol}
        />
      </div>

      <div className="scroll-section">
        <div className="scroll-section-header">
          <span className="scroll-section-icon">📊</span>
          <div>
            <div className="scroll-section-title">Portfolio Analytics</div>
            <div className="scroll-section-sub">Risk metrics · Sector allocation · Performance vs Nikkei 225 benchmark</div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 14, marginBottom: 14 }}>
          <PortfolioRiskMetrics positions={sim.positions} stockPrices={sim.stockPrices} />
        </div>
        <div className="panel">
          <div className="panel-header">
            <div className="blink-dot green" />
            <span className="panel-title">PORTFOLIO VALUE vs NIKKEI 225 BENCHMARK</span>
            <span style={{ marginLeft: 'auto', fontSize: 8, color: 'var(--text-dim)' }}>
              Current value: <span style={{ color: 'var(--green)' }}>{fmtJPY(totalValue)}</span>
            </span>
          </div>
          <div style={{ padding: 10 }}>
            {history.length < 2 ? (
              <div style={{ padding: 30, textAlign: 'center', color: 'var(--text-dim)', fontSize: 10 }}>
                Collecting data points...
              </div>
            ) : (
              <PortfolioPLChart history={history} />
            )}
          </div>
        </div>
      </div>

      <div className="scroll-section">
        <div className="scroll-section-header">
          <span className="scroll-section-icon">📜</span>
          <div>
            <div className="scroll-section-title">Trade History</div>
            <div className="scroll-section-sub">Complete order ledger · {sim.trades.length} executed · filterable by ticker</div>
          </div>
        </div>
        <TradeHistory trades={sim.trades} />
      </div>
    </div>
  );
}
