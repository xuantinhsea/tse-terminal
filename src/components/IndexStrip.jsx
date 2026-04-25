import React from 'react';
import { fmtPct, getChangeColor } from '../utils/formatters.js';

function fmtVal(idx) {
  const v = idx.value;
  if (idx.decimals === 3) return v.toFixed(3);
  if (idx.decimals === 2) return v.toFixed(2);
  return v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtChg(idx) {
  const sign = idx.change >= 0 ? '+' : '';
  if (idx.decimals === 3) return sign + idx.change.toFixed(3);
  if (idx.decimals === 2) return sign + idx.change.toFixed(2);
  return sign + idx.change.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function IndexItem({ idx }) {
  const c = getChangeColor(idx.change);
  return (
    <div className="index-item">
      <div className="index-name">{idx.nameEn}</div>
      <div>
        <div className="index-value" style={{ color: c }}>{fmtVal(idx)}</div>
        <div className="index-chg" style={{ color: c }}>{fmtChg(idx)} ({fmtPct(idx.pct)})</div>
      </div>
    </div>
  );
}

export function IndexStrip({ indices }) {
  const doubled = [...indices, ...indices];
  return (
    <div className="index-strip">
      <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginRight: 8, flexShrink: 0 }}>
        <div className="live-dot" />
        <span style={{ fontSize: 8, color: 'var(--text-dim)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>LIVE</span>
      </div>
      <div className="index-strip-inner">
        {doubled.map((idx, i) => <IndexItem key={`${idx.id}-${i}`} idx={idx} />)}
      </div>
    </div>
  );
}
