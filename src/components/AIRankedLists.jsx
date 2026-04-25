import React from 'react';
import { fmtJPY } from '../utils/formatters.js';

const REASON_COLORS = {
  MOMENTUM: 'var(--cyan)',
  UNDERVALUED: 'var(--green)',
  BREAKOUT: 'var(--green)',
  EARNINGS_BEAT: 'var(--purple)',
  OVERSOLD_BOUNCE: 'var(--cyan)',
  FOREIGN_INFLOW: 'var(--teal)',
  CATALYST: 'var(--gold)',
  OVERBOUGHT: 'var(--amber)',
  DETERIORATING_MARGINS: 'var(--red)',
  BREAKDOWN: 'var(--red)',
  EARNINGS_MISS: 'var(--purple)',
  DISTRIBUTION: 'var(--red)',
  FOREIGN_OUTFLOW: 'var(--teal)',
  CATALYST_FADE: 'var(--amber)',
};

function RankRow({ entry, side, onClick }) {
  const color = side === 'BUY' ? 'var(--green)' : 'var(--red)';
  const moveStr = entry.expectedMove >= 0 ? `+${entry.expectedMove}%` : `${entry.expectedMove}%`;
  const reasonColor = REASON_COLORS[entry.reason] || 'var(--text-dim)';
  return (
    <div className={`airank-row ${side === 'BUY' ? 'buy' : 'sell'}`} onClick={() => onClick(entry.symbol)}>
      <span className="airank-rank">#{entry.rank}</span>
      <span className="airank-ticker">{entry.symbol}</span>
      <div className="airank-name">
        {entry.name}
        <span className="sec">{entry.sector?.split(' /')[0]}</span>
      </div>
      <span style={{ fontSize: 11, fontWeight: 700, textAlign: 'right' }}>¥{entry.price.toLocaleString()}</span>
      <div>
        <div className="airank-conf-bar">
          <div className="airank-conf-fill" style={{ width: `${entry.confidence}%`, background: color }} />
        </div>
        <div className="airank-conf-text">{entry.confidence}% confidence</div>
      </div>
      <span className="airank-reason" style={{ color: reasonColor, borderColor: reasonColor }}>{entry.reason}</span>
      <span className="airank-horizon">{entry.horizon}</span>
      <span className="airank-move" style={{ color }}>{moveStr}</span>
    </div>
  );
}

export function AIRankedLists({ buyList, sellList, lastUpdate, onRefresh, onSelect, limit = 50 }) {
  const buyVisible = (buyList || []).slice(0, limit);
  const sellVisible = (sellList || []).slice(0, limit);
  const scrollStyle = limit > 12 ? { maxHeight: '70vh', overflowY: 'auto' } : { overflowY: 'auto' };
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {/* BUY LIST */}
      <div className="panel">
        <div className="panel-header">
          <div className="blink-dot green" />
          <span className="panel-title">AI BUY SIGNALS — TOP {limit}</span>
          <span style={{ marginLeft: 'auto', fontSize: 7, color: 'var(--text-dim)' }}>
            ↑ Bullish · {buyVisible.length} candidates
          </span>
        </div>
        <div style={scrollStyle}>
          {buyVisible.map((e) => (
            <RankRow key={e.symbol} entry={e} side="BUY" onClick={onSelect} />
          ))}
        </div>
      </div>
      {/* SELL LIST */}
      <div className="panel">
        <div className="panel-header">
          <div className="blink-dot red" />
          <span className="panel-title">AI SELL SIGNALS — TOP {limit}</span>
          <span style={{ marginLeft: 'auto', fontSize: 7, color: 'var(--text-dim)' }}>
            ↓ Bearish · {sellVisible.length} candidates
          </span>
        </div>
        <div style={scrollStyle}>
          {sellVisible.map((e) => (
            <RankRow key={e.symbol} entry={e} side="SELL" onClick={onSelect} />
          ))}
        </div>
      </div>
      <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderTop: '1px solid var(--border)' }}>
        <span style={{ fontSize: 9, color: 'var(--text-dim)' }}>
          Auto-refresh every 90s · Last update: {new Date(lastUpdate).toLocaleTimeString('en-GB', { timeZone: 'Asia/Tokyo' })} JST
        </span>
        <button className="btn-icon" onClick={onRefresh} style={{ padding: '6px 14px', fontSize: 10 }}>
          ⟳ REFRESH LISTS
        </button>
      </div>
    </div>
  );
}
