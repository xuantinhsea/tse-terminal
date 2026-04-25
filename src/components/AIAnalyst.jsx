import React, { useState, useEffect } from 'react';
import { fmtJPY, fmtJSTTime } from '../utils/formatters.js';
import { AI_ANALYSIS_TEMPLATES } from '../data/market.js';

function MetricRow({ label, value, valueColor }) {
  return (
    <div className="ai-metric-row">
      <div className="ai-metric-label">{label}</div>
      <div className="ai-metric-value" style={valueColor ? { color: valueColor } : {}}>{value}</div>
    </div>
  );
}

export function AIAnalyst({ analysis, stock, stockPrice, onAction, onCompareClick }) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(Date.now());

  useEffect(() => {
    if (analysis?.timestamp && analysis.timestamp !== lastRefresh) {
      setIsRefreshing(true);
      setLastRefresh(analysis.timestamp);
      const t = setTimeout(() => setIsRefreshing(false), 1200);
      return () => clearTimeout(t);
    }
  }, [analysis?.timestamp]);

  if (!analysis || !stock) return (
    <div className="panel ai-panel"><div className="panel-header"><span className="panel-title">DEXTER-JP</span></div></div>
  );

  const tpl = AI_ANALYSIS_TEMPLATES[stock.symbol] || AI_ANALYSIS_TEMPLATES.DEFAULT;
  const consensusColor = analysis.consensus === 'BUY' ? 'var(--green)' :
    analysis.consensus === 'SELL' ? 'var(--red)' : 'var(--amber)';
  const perColor = analysis.per > 30 ? 'var(--amber)' : analysis.per > 20 ? 'var(--text-bright)' : 'var(--green)';

  const week52High = Math.round(stock.basePrice * 1.18);
  const week52Low = Math.round(stock.basePrice * 0.82);
  const cur = stockPrice?.price || stock.basePrice;
  const posPct = Math.round(((cur - week52Low) / (week52High - week52Low)) * 100);

  const ratings = { strongBuy: 8, buy: 5, hold: 3, sell: 1, strongSell: 1 };
  const totalRatings = Object.values(ratings).reduce((s, v) => s + v, 0);

  return (
    <div className="panel ai-panel" style={{ flex: 1 }}>
      <div className="panel-header">
        <div className="blink-dot" style={{ background: isRefreshing ? 'var(--cyan)' : 'var(--blue)', boxShadow: `0 0 4px ${isRefreshing ? 'var(--cyan)' : 'var(--blue)'}` }} />
        <span className="panel-title">DEXTER-JP</span>
        <span style={{ color: 'var(--cyan-dim)', fontSize: 9 }}>— FINANCIAL ANALYST</span>
        <button className="btn-icon" onClick={() => onCompareClick && onCompareClick()} style={{ marginLeft: 'auto' }}>COMPARE</button>
        <span style={{ fontSize: 7, color: 'var(--text-dim)', marginLeft: 4 }}>upd {fmtJSTTime(lastRefresh)}</span>
      </div>
      <div className="ai-scroll">
        <div className="ai-company-note">
          <span style={{ color: 'var(--cyan)', fontSize: 8, marginRight: 4 }}>▸</span>
          {tpl.companyNote}
        </div>

        <div className="ai-section-title">Revenue & Margin Analysis</div>
        <MetricRow label="Revenue Growth (YoY)" value={`${analysis.revenueGrowth > 0 ? '+' : ''}${analysis.revenueGrowth}%`} />
        <MetricRow label="Operating Margin" value={`${analysis.operatingMargin}%`} />
        <div style={{ fontSize: 8, color: 'var(--text-dim)', padding: '2px 0 4px', borderBottom: '1px solid var(--border)' }}>
          vs sector avg {tpl.benchmark.sectorMargin}% —
          <span style={{ marginLeft: 6, color: analysis.operatingMargin > tpl.benchmark.sectorMargin ? 'var(--green)' : 'var(--red)' }}>
            {analysis.operatingMargin > tpl.benchmark.sectorMargin ? '▲ Above avg' : '▼ Below avg'}
          </span>
        </div>

        <div className="ai-section-title">Valuation Multiples</div>
        <MetricRow label="P/E (PER)" value={`${analysis.per}x`} valueColor={perColor} />
        <MetricRow label="P/B (PBR)" value={`${analysis.pbr}x`} />
        <MetricRow label="P/S (PSR)" value={`${analysis.psr}x`} />
        <MetricRow label="EV/EBITDA" value={`${analysis.evEbitda}x`} />
        <MetricRow label="Dividend Yield" value={`${analysis.divYield}%`} valueColor="var(--amber)" />

        <div className="ai-section-title">DCF Fair Value Range</div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center', padding: '4px 0', borderBottom: '1px solid var(--border)' }}>
          <span style={{ color: 'var(--green)', fontWeight: 700 }}>{fmtJPY(analysis.dcfLow)}</span>
          <span style={{ color: 'var(--text-dim)' }}>—</span>
          <span style={{ color: 'var(--green)', fontWeight: 700 }}>{fmtJPY(analysis.dcfHigh)}</span>
        </div>

        <div className="ai-section-title">52-Week Range Position</div>
        <div style={{ padding: '4px 0', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, marginBottom: 4 }}>
            <span style={{ color: 'var(--red)' }}>{fmtJPY(week52Low)}</span>
            <span style={{ color: 'var(--text)' }}>{posPct}% from low</span>
            <span style={{ color: 'var(--green)' }}>{fmtJPY(week52High)}</span>
          </div>
          <div style={{ height: 5, background: 'var(--bg3)', borderRadius: 2, position: 'relative' }}>
            <div style={{
              position: 'absolute', left: `${posPct}%`, top: -2,
              width: 9, height: 9, background: 'var(--cyan)', borderRadius: '50%',
              boxShadow: '0 0 6px var(--cyan)', transform: 'translateX(-50%)',
            }} />
          </div>
        </div>

        <div className="ai-section-title">Analyst Consensus</div>
        <div className="ai-consensus">
          <div className={`ai-consensus-badge ${analysis.consensus}`}>{analysis.consensus}</div>
          <div style={{ fontSize: 9 }}>
            <div>Target: <span style={{ color: consensusColor, fontWeight: 700 }}>{fmtJPY(analysis.targetPrice)}</span></div>
            <div style={{ color: 'var(--text-dim)', fontSize: 8 }}>
              {stockPrice?.price ? `${((analysis.targetPrice / stockPrice.price - 1) * 100).toFixed(1)}% upside` : '—'}
            </div>
          </div>
        </div>
        <div style={{ fontSize: 9, color: 'var(--text-dim)', padding: '4px 0' }}>
          Ratings: <span style={{ color: 'var(--green)' }}>{ratings.strongBuy} Strong Buy</span> ·
          <span style={{ color: 'var(--green-dim)' }}> {ratings.buy} Buy</span> ·
          <span style={{ color: 'var(--amber)' }}> {ratings.hold} Hold</span> ·
          <span style={{ color: 'var(--red-dim)' }}> {ratings.sell} Sell</span> ·
          <span style={{ color: 'var(--red)' }}> {ratings.strongSell} Strong Sell</span>
          <span style={{ marginLeft: 6, color: 'var(--text-dim)' }}>(n={totalRatings})</span>
        </div>
      </div>
      <div className="ai-action-btns">
        <button className="ai-action-btn buy" onClick={() => onAction('BUY')}>BUY</button>
        <button className="ai-action-btn risk" onClick={() => onAction('SELL')}>RISK</button>
        <button className="ai-action-btn neutral">NEUTRAL</button>
      </div>
    </div>
  );
}
