import React, { useState, useEffect } from 'react';

const EXCHANGES = [
  { id: 'TSE_PRIME',    label: 'TSE PRIME' },
  { id: 'TSE_STANDARD', label: 'TSE STD' },
  { id: 'TSE_GROWTH',   label: 'TSE GROWTH' },
  { id: 'OSE',          label: 'OSE' },
  { id: 'CRYPTO',       label: 'CRYPTO' },
];

const STATE_LABELS = {
  OPEN_AM: { label: 'MARKET OPEN · AM', cls: 'open' },
  OPEN_PM: { label: 'MARKET OPEN · PM', cls: 'open' },
  LUNCH: { label: 'LUNCH BREAK', cls: 'lunch' },
  PRE_OPEN: { label: 'PRE-OPEN', cls: 'lunch' },
  CLOSING_AUCTION: { label: 'CLOSING AUCTION', cls: 'lunch' },
  WEEKEND: { label: 'WEEKEND · MARKET CLOSED', cls: 'closed' },
  CLOSED: { label: 'MARKET CLOSED', cls: 'closed' },
};

export function TopNav({
  activeExchange, onExchangeChange, marketState,
  onOpenEmail, onOpenCmdK, watchlistMode, onWatchlistModeChange,
  audioEnabled, onAudioToggle,
}) {
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const opt = { timeZone: 'Asia/Tokyo', hour12: false };
      setTime(now.toLocaleTimeString('en-GB', { ...opt, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setDate(now.toLocaleDateString('en-GB', { ...opt, year: 'numeric', month: 'short', day: '2-digit', weekday: 'short' }));
    };
    update();
    const iv = setInterval(update, 1000);
    return () => clearInterval(iv);
  }, []);

  const stateInfo = STATE_LABELS[marketState] || STATE_LABELS.CLOSED;

  return (
    <nav className="topnav">
      <div className="topnav-logo">
        TSE<span>.</span>TERMINAL
        <span style={{ fontSize: 9, marginLeft: 6, color: 'var(--text-dim)', fontWeight: 400, letterSpacing: '0.1em' }}>
          v2.0 / DEXTER-JP / MIROFISH
        </span>
      </div>

      <div className="topnav-divider" />

      <div className="exchange-tabs">
        {EXCHANGES.map(ex => (
          <button
            key={ex.id}
            className={`exchange-tab ${activeExchange === ex.id ? 'active' : ''}`}
            onClick={() => onExchangeChange(ex.id)}
          >
            {ex.label}
          </button>
        ))}
      </div>

      <div className="topnav-divider" />

      <select
        value={watchlistMode}
        onChange={(e) => onWatchlistModeChange(e.target.value)}
        style={{
          background: 'var(--bg3)', border: '1px solid var(--border3)',
          color: 'var(--text)', fontFamily: 'var(--font)', fontSize: 9,
          padding: '4px 8px', borderRadius: 2, cursor: 'pointer', letterSpacing: '0.06em',
        }}
        title="Watchlist filter mode"
      >
        <option value="ALL">ALL STOCKS</option>
        <option value="BUY">BUY SIGNALS ONLY</option>
        <option value="SELL">SELL SIGNALS ONLY</option>
      </select>

      <div className="topnav-actions">
        <button
          className="topnav-btn"
          onClick={onOpenCmdK}
          title="Command palette (Ctrl+K)"
        >
          ⌕ <span style={{ marginLeft: 2 }}>SEARCH</span>
          <span style={{ fontSize: 8, marginLeft: 4, color: 'var(--text-dim)' }}>⌘K</span>
        </button>

        <button
          className={`topnav-btn ${audioEnabled ? 'active' : ''}`}
          onClick={onAudioToggle}
          title="Toggle audio alerts"
        >
          {audioEnabled ? '🔊' : '🔇'}
        </button>

        <button
          className="topnav-btn"
          onClick={onOpenEmail}
          title="Email Digest Settings"
          style={{ color: 'var(--cyan)', borderColor: 'var(--cyan-dim)' }}
        >
          ✉ EMAIL DIGEST
        </button>

        <div className={`market-state-badge ${stateInfo.cls}`}>
          {stateInfo.label}
        </div>

        <div style={{ textAlign: 'right' }}>
          <div className="topnav-time">{time}</div>
          <div style={{ fontSize: 8, color: 'var(--text-dim)', marginTop: 1 }}>{date} JST</div>
        </div>
      </div>
    </nav>
  );
}
