import React, { useEffect, useRef, useState, useMemo } from 'react';
import { TABS } from '../hooks/useHashRoute.js';

export function CommandPalette({ open, onClose, navigate, stocks, onSelectSymbol }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) { setQ(''); setSel(0); setTimeout(() => inputRef.current?.focus(), 50); }
  }, [open]);

  const items = useMemo(() => {
    const tabItems = TABS.map(t => ({
      type: 'tab', key: 'tab-' + t.slug,
      icon: t.icon, label: `Go to ${t.label}`, sub: t.sub,
      action: () => { navigate(t.slug); onClose(); },
    }));
    const stockItems = stocks.map(s => ({
      type: 'stock', key: 'stock-' + s.symbol,
      icon: '◉', label: `${s.symbol} · ${s.nameEn}`, sub: s.sector?.split(' /')[0],
      action: () => { onSelectSymbol(s.symbol); navigate('/cockpit'); onClose(); },
    }));
    const all = [...tabItems, ...stockItems];
    if (!q) return all;
    const lower = q.toLowerCase();
    return all.filter(i => i.label.toLowerCase().includes(lower) || (i.sub && i.sub.toLowerCase().includes(lower)));
  }, [q, stocks, navigate, onClose, onSelectSymbol]);

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key === 'ArrowDown') { e.preventDefault(); setSel(s => Math.min(s + 1, items.length - 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setSel(s => Math.max(0, s - 1)); }
      else if (e.key === 'Enter') { e.preventDefault(); items[sel]?.action(); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, items, sel, onClose]);

  if (!open) return null;

  return (
    <div className="cmdk-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="cmdk-box">
        <input
          ref={inputRef}
          className="cmdk-input"
          placeholder="Search tabs, stocks, actions..."
          value={q}
          onChange={(e) => { setQ(e.target.value); setSel(0); }}
        />
        <div className="cmdk-results">
          {items.length === 0 ? (
            <div style={{ padding: 16, fontSize: 11, color: 'var(--text-dim)', textAlign: 'center' }}>
              No matches found
            </div>
          ) : (
            items.slice(0, 20).map((item, i) => (
              <div
                key={item.key}
                className={`cmdk-item ${i === sel ? 'selected' : ''}`}
                onClick={item.action}
                onMouseEnter={() => setSel(i)}
              >
                <span className="cmdk-item-icon">{item.icon}</span>
                <span className="cmdk-item-label">{item.label}</span>
                <span className="cmdk-item-sub">{item.sub}</span>
              </div>
            ))
          )}
        </div>
        <div style={{ borderTop: '1px solid var(--border)', padding: '6px 14px', fontSize: 8, color: 'var(--text-dim)', display: 'flex', gap: 14 }}>
          <span>↑↓ navigate</span><span>↵ select</span><span>esc close</span>
          <span style={{ marginLeft: 'auto' }}>{items.length} results</span>
        </div>
      </div>
    </div>
  );
}
