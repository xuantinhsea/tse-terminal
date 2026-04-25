import React, { useState } from 'react';

function colorForChange(c) {
  if (c >= 2.5)  return { bg: 'rgba(0,255,136,0.85)', border: '#00ff88', text: '#000' };
  if (c >= 1.5)  return { bg: 'rgba(0,255,136,0.55)', border: '#00cc66', text: '#000' };
  if (c >= 0.5)  return { bg: 'rgba(0,255,136,0.30)', border: '#008844', text: '#cce' };
  if (c >= 0.0)  return { bg: 'rgba(0,255,136,0.10)', border: 'var(--border)', text: '#cce' };
  if (c >= -0.5) return { bg: 'rgba(255,68,102,0.10)', border: 'var(--border)', text: '#ecc' };
  if (c >= -1.5) return { bg: 'rgba(255,68,102,0.30)', border: '#aa3344', text: '#fee' };
  if (c >= -2.5) return { bg: 'rgba(255,68,102,0.55)', border: '#cc2233', text: '#fff' };
  return { bg: 'rgba(255,68,102,0.85)', border: '#ff4466', text: '#fff' };
}

export function SectorHeatmap({ sectors, onSectorClick, onCollapse, collapsed = false }) {
  const [hover, setHover] = useState(null);
  const [active, setActive] = useState(null);

  const handleClick = (sec) => {
    setActive(sec.id === active ? null : sec.id);
    onSectorClick && onSectorClick(sec);
  };

  return (
    <div className="panel" style={{ marginBottom: 14 }}>
      <div className="panel-header">
        <div className="blink-dot green" />
        <span className="panel-title">SECTOR ROTATION HEATMAP</span>
        <span style={{ marginLeft: 'auto', fontSize: 8, color: 'var(--text-dim)' }}>
          TSE 33 industry classification · {sectors.length} sectors
        </span>
        {onCollapse && (
          <button className="btn-icon" onClick={onCollapse} style={{ marginLeft: 8 }}>
            {collapsed ? '⊕ EXPAND' : '⊖ COLLAPSE'}
          </button>
        )}
      </div>
      {!collapsed && (
        <div style={{ padding: 8, position: 'relative' }}>
          <div className="sector-heatmap-grid">
            {sectors.map(sec => {
              const c = colorForChange(sec.change);
              const isActive = active === sec.id;
              const sign = sec.change >= 0 ? '+' : '';
              return (
                <div
                  key={sec.id}
                  className={`sector-tile ${isActive ? 'active' : ''}`}
                  style={{ background: c.bg, borderColor: c.border, color: c.text }}
                  onClick={() => handleClick(sec)}
                  onMouseEnter={(e) => setHover({ sec, x: e.clientX, y: e.clientY })}
                  onMouseLeave={() => setHover(null)}
                >
                  <div>
                    <div className="sector-tile-name">{sec.name}</div>
                    <div className="sector-tile-mover" style={{ color: c.text, opacity: 0.7 }}>
                      Cap weight {sec.capWeight}%
                    </div>
                  </div>
                  <div className="sector-tile-change">{sign}{sec.change.toFixed(2)}%</div>
                  {sec.movers && sec.movers[0] && (
                    <div className="sector-tile-mover" style={{ color: c.text }}>
                      Top: {sec.movers[0].ticker} {sec.movers[0].change >= 0 ? '+' : ''}{sec.movers[0].change.toFixed(1)}%
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {hover && hover.sec.movers && hover.sec.movers.length > 0 && (
            <div className="sector-tooltip" style={{
              left: Math.min(hover.x + 14, window.innerWidth - 200),
              top: hover.y + 14,
              position: 'fixed',
            }}>
              <div className="sector-tooltip-header">{hover.sec.name}</div>
              <div style={{ color: 'var(--text-dim)', fontSize: 8, marginBottom: 4 }}>Top movers</div>
              {hover.sec.movers.map(m => (
                <div key={m.ticker} style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 0' }}>
                  <span style={{ color: 'var(--cyan)' }}>{m.ticker} {m.name}</span>
                  <span style={{ color: m.change >= 0 ? 'var(--green)' : 'var(--red)' }}>
                    {m.change >= 0 ? '+' : ''}{m.change.toFixed(2)}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
