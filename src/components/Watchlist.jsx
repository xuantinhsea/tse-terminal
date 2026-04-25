import React, { useState, useMemo, useRef, useEffect } from 'react';
import { fmtPct, getChangeColor } from '../utils/formatters.js';

export function Watchlist({ stocks, stockPrices, selectedSymbol, watchlist, onSelect, onAdd, onRemove, aiSignals = {}, watchlistMode = 'ALL' }) {
  const [input, setInput] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(0);
  const containerRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const onClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowResults(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  // Search universe — match by symbol prefix or name substring
  const searchResults = useMemo(() => {
    const q = input.trim().toLowerCase();
    if (!q) return [];
    return stocks
      .filter(s =>
        !watchlist.includes(s.symbol) &&
        (s.symbol.startsWith(q.toUpperCase()) ||
         s.symbol.startsWith(q) ||
         s.nameEn.toLowerCase().includes(q) ||
         s.sector.toLowerCase().includes(q))
      )
      .slice(0, 12);
  }, [input, stocks, watchlist]);

  const handleAdd = (sym) => {
    onAdd(sym);
    setInput('');
    setShowResults(false);
    setHighlightIdx(0);
  };

  const handleKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setHighlightIdx(i => Math.min(i + 1, searchResults.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHighlightIdx(i => Math.max(0, i - 1)); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      if (searchResults[highlightIdx]) handleAdd(searchResults[highlightIdx].symbol);
      else if (input.trim()) handleAdd(input.trim().toUpperCase());
    }
    else if (e.key === 'Escape') setShowResults(false);
  };

  let visible = stocks.filter(s => watchlist.includes(s.symbol));
  if (watchlistMode === 'BUY') visible = visible.filter(s => aiSignals[s.symbol]?.side === 'BUY');
  else if (watchlistMode === 'SELL') visible = visible.filter(s => aiSignals[s.symbol]?.side === 'SELL');

  return (
    <div className="panel watchlist-panel" ref={containerRef}>
      <div className="panel-header">
        <div className="blink-dot green" />
        <span className="panel-title">Watchlist</span>
        <span className="panel-badge" style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid var(--cyan-dim)', color: 'var(--cyan)' }}>
          {visible.length} {watchlistMode !== 'ALL' && `· ${watchlistMode}`}
        </span>
      </div>

      <div className="watchlist-add" style={{ position: 'relative' }}>
        <input
          value={input}
          onChange={e => { setInput(e.target.value); setShowResults(true); setHighlightIdx(0); }}
          onFocus={() => setShowResults(true)}
          onKeyDown={handleKey}
          placeholder={`Search ${stocks.length} TSE stocks (ticker / name / sector)...`}
        />
        <button onClick={() => searchResults[0] && handleAdd(searchResults[0].symbol)}>ADD</button>

        {/* Autocomplete dropdown */}
        {showResults && input.trim() && (
          <div style={{
            position: 'absolute', top: 'calc(100% + 2px)', left: 6, right: 6,
            background: 'var(--bg2)', border: '1px solid var(--green-dim)',
            borderRadius: 3, zIndex: 100, maxHeight: 280, overflowY: 'auto',
            boxShadow: '0 4px 18px rgba(0,255,136,0.18)',
          }}>
            {searchResults.length === 0 ? (
              <div style={{ padding: 10, fontSize: 9, color: 'var(--text-dim)', textAlign: 'center' }}>
                No matches. Press Enter to try adding "{input.trim().toUpperCase()}" anyway.
              </div>
            ) : (
              searchResults.map((s, i) => (
                <div
                  key={s.symbol}
                  onClick={() => handleAdd(s.symbol)}
                  onMouseEnter={() => setHighlightIdx(i)}
                  style={{
                    display: 'grid', gridTemplateColumns: '50px 1fr 80px',
                    gap: 6, padding: '6px 8px', cursor: 'pointer',
                    background: i === highlightIdx ? 'rgba(0,255,136,0.08)' : 'transparent',
                    borderBottom: '1px solid #0e180e',
                    fontSize: 10,
                  }}
                >
                  <span style={{ color: 'var(--cyan)', fontWeight: 700 }}>{s.symbol}</span>
                  <span style={{ color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {s.nameEn}
                  </span>
                  <span style={{ color: 'var(--text-dim)', fontSize: 8, textAlign: 'right' }}>{s.sector?.split(' /')[0]}</span>
                </div>
              ))
            )}
            <div style={{ padding: '5px 8px', fontSize: 8, color: 'var(--text-dim)', borderTop: '1px solid var(--border)', background: 'var(--bg3)' }}>
              ↑↓ navigate · ↵ add · esc close · {searchResults.length} of {stocks.length}
            </div>
          </div>
        )}
      </div>

      <div className="watchlist-cols">
        <span>CODE</span>
        <span>NAME</span>
        <span style={{ textAlign: 'right' }}>PRICE</span>
        <span style={{ textAlign: 'right' }}>CHG%</span>
        <span style={{ textAlign: 'center' }}>AI</span>
      </div>

      <div className="watchlist-scroll">
        {visible.map(stock => {
          const sp = stockPrices[stock.symbol];
          if (!sp) return null;
          const color = getChangeColor(sp.changePct);
          const isSel = selectedSymbol === stock.symbol;
          const flash = sp.flash === 'up' ? 'flash-up' : sp.flash === 'down' ? 'flash-down' : '';
          const sig = aiSignals[stock.symbol];
          const sigText = sig?.side === 'BUY' ? `B${sig.rank}` : sig?.side === 'SELL' ? `S${sig.rank}` : '—';
          const sigCls = sig?.side === 'BUY' ? 'signal-buy' : sig?.side === 'SELL' ? 'signal-sell' : 'signal-neut';
          return (
            <div
              key={stock.symbol}
              className={`watchlist-row ${isSel ? 'selected' : ''} ${flash}`}
              onClick={() => onSelect(stock.symbol)}
              title={`Right-click to remove`}
              onContextMenu={(e) => {
                e.preventDefault();
                if (window.confirm(`Remove ${stock.symbol} (${stock.nameEn}) from watchlist?`)) onRemove(stock.symbol);
              }}
            >
              <div className="ws-symbol">{stock.symbol}</div>
              <div className="ws-name">
                <div className="ws-name-en">{stock.nameEn}</div>
                <div className="ws-name-sec">{stock.sector?.split(' /')[0]}</div>
              </div>
              <div className="ws-price" style={{ color }}>{sp.price.toLocaleString('en-US')}</div>
              <div className="ws-chg" style={{ color }}>{fmtPct(sp.changePct, 1)}</div>
              <div className={`ws-signal ${sigCls}`}>{sigText}</div>
            </div>
          );
        })}
        {visible.length === 0 && (
          <div style={{ padding: 16, textAlign: 'center', fontSize: 9, color: 'var(--text-dim)' }}>
            {watchlistMode === 'ALL'
              ? 'Empty watchlist. Search above to add stocks.'
              : `No stocks with ${watchlistMode} signal. Switch mode in top nav.`}
          </div>
        )}
      </div>
    </div>
  );
}
