import React, { useEffect } from 'react';
import { timeAgoEn } from '../utils/formatters.js';

const SENTIMENT = {
  pos: { label: 'BULLISH', color: 'var(--green)' },
  neg: { label: 'BEARISH', color: 'var(--red)' },
  neu: { label: 'NEUTRAL', color: '#888' },
};

export function NewsModal({ item, onClose }) {
  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);
  if (!item) return null;
  const s = SENTIMENT[item.sentiment] || SENTIMENT.neu;
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="modal-source">{item.source}</span>
            <span style={{ fontSize: 8, padding: '1px 6px', borderRadius: 2, border: `1px solid ${s.color}`, color: s.color, background: `${s.color}18` }}>{s.label}</span>
            <span style={{ fontSize: 8, padding: '1px 6px', borderRadius: 2, border: '1px solid var(--amber-dim)', color: 'var(--amber)', background: 'rgba(255,170,0,0.06)' }}>{item.category}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="modal-time">{timeAgoEn(item.timestamp)} · JST</span>
            <button className="modal-close" onClick={onClose}>✕</button>
          </div>
        </div>
        <div className="modal-body">
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-bright)', lineHeight: 1.5, marginBottom: 12, fontFamily: 'var(--font-sans)' }}>
            {item.headline}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text)', lineHeight: 1.7, fontFamily: 'var(--font-sans)' }}>
            {item.summary}
          </div>
          {item.tickers?.length > 0 && (
            <div style={{ marginTop: 14, padding: '10px 0', borderTop: '1px solid var(--border)' }}>
              <div style={{ fontSize: 8, color: 'var(--text-dim)', marginBottom: 6, letterSpacing: '0.1em' }}>RELATED TICKERS</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {item.tickers.map(t => <span key={t} className="news-ticker-tag" style={{ fontSize: 10, padding: '3px 8px' }}>{t}</span>)}
              </div>
            </div>
          )}
          <div style={{ marginTop: 12, padding: '8px 10px', background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 2, fontSize: 8, color: 'var(--text-dim)', lineHeight: 1.6 }}>
            <span style={{ color: 'var(--amber)', marginRight: 6 }}>⚠</span>
            Simulated data for research/demo purposes only. Not for actual investment decisions.
          </div>
        </div>
      </div>
    </div>
  );
}
