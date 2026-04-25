import React, { useState, useMemo } from 'react';
import { timeAgoEn } from '../utils/formatters.js';
import { EconomicCalendar } from '../components/EconomicCalendar.jsx';
import { IPOCalendar } from '../components/IPOCalendar.jsx';
import { EarningsCalendarFull } from '../components/EarningsCalendar.jsx';

const FILTERS = ['ALL', 'JAPAN', 'GLOBAL', 'EARNINGS', 'M&A', 'IPO', 'BOJ', 'BREAKING'];
const CATEGORIES = ['ALL', 'BOJ', 'EARNINGS', 'M&A', 'IPO', 'MACRO', 'FX', 'TECH', 'AUTOMOTIVE', 'BANKS', 'COMMODITIES'];
const SOURCES = ['ALL', 'Nikkei', 'Bloomberg', 'Reuters', 'NHK', 'WSJ', 'FT', 'CNBC'];

const SENT_COLORS = { pos: 'var(--green)', neg: 'var(--red)', neu: '#888' };

function NewsCard({ item, onOpen, onTickerClick, onToggleBookmark }) {
  const isBreaking = (Date.now() - item.timestamp) < 5 * 60 * 1000;
  return (
    <div style={{
      background: 'var(--bg2)', border: '1px solid var(--border)',
      borderRadius: 4, padding: 14, marginBottom: 10, cursor: 'pointer',
      transition: 'all 0.2s', borderLeft: `3px solid ${SENT_COLORS[item.sentiment]}`,
    }} onClick={() => onOpen(item)} onMouseEnter={e => e.currentTarget.style.background = 'var(--bg3)'}
       onMouseLeave={e => e.currentTarget.style.background = 'var(--bg2)'}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontSize: 9 }}>
        <span style={{ fontWeight: 700, color: 'var(--cyan)', letterSpacing: '0.06em' }}>{item.source}</span>
        {isBreaking && <span className="breaking-badge">BREAKING</span>}
        <span style={{ color: 'var(--text-dim)' }}>{timeAgoEn(item.timestamp)}</span>
        <span
          style={{ marginLeft: 'auto', cursor: 'pointer', color: item.bookmarked ? 'var(--gold)' : 'var(--text-dim)', fontSize: 13 }}
          onClick={(e) => { e.stopPropagation(); onToggleBookmark(item.id); }}
        >★</span>
      </div>
      <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-bright)', lineHeight: 1.4, marginBottom: 6, fontFamily: 'var(--font-sans)' }}>
        {item.headline}
      </div>
      <div style={{ fontSize: 10, color: 'var(--text)', lineHeight: 1.5, marginBottom: 6, fontFamily: 'var(--font-sans)' }}>
        {item.summary}
      </div>
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
        <span className="news-cat-tag">{item.category}</span>
        {item.tickers?.map(t => (
          <span key={t} className="news-ticker-tag" onClick={(e) => { e.stopPropagation(); onTickerClick(t); }}>{t}</span>
        ))}
      </div>
    </div>
  );
}

export function NewsTab({ news, onOpen, onTickerClick, onToggleBookmark }) {
  const [filter, setFilter] = useState('ALL');
  const [category, setCategory] = useState('ALL');
  const [source, setSource] = useState('ALL');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);

  const filtered = useMemo(() => {
    return news.filter(n => {
      if (bookmarkedOnly && !n.bookmarked) return false;
      if (source !== 'ALL' && n.source !== source) return false;
      if (category !== 'ALL' && n.category !== category) return false;
      if (filter === 'BREAKING' && (Date.now() - n.timestamp) > 5 * 60 * 1000) return false;
      if (filter === 'JAPAN' && n.region !== 'JAPAN') return false;
      if (filter === 'GLOBAL' && n.region !== 'GLOBAL') return false;
      if (['EARNINGS', 'M&A', 'IPO', 'BOJ'].includes(filter) && n.category !== filter) return false;
      return true;
    });
  }, [news, filter, category, source, bookmarkedOnly]);

  const cols = [[], [], []];
  filtered.forEach((item, i) => cols[i % 3].push(item));

  return (
    <div className="scroll-page">
      <div className="scroll-section">
        <div className="scroll-section-header">
          <span className="scroll-section-icon">📰</span>
          <div>
            <div className="scroll-section-title">News Feed</div>
            <div className="scroll-section-sub">{filtered.length} of {news.length} stories · 3-column masonry · click headline to expand</div>
          </div>
        </div>

        {/* Filter bar */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: 8, color: 'var(--text-dim)', letterSpacing: '0.08em', marginRight: 4 }}>FILTER</span>
          {FILTERS.map(f => (
            <button key={f} className={`exchange-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 6, marginBottom: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: 8, color: 'var(--text-dim)', letterSpacing: '0.08em', marginRight: 4 }}>SOURCE</span>
          {SOURCES.map(s => (
            <button key={s} className={`exchange-tab ${source === s ? 'active' : ''}`} onClick={() => setSource(s)}>
              {s}
            </button>
          ))}
          <span style={{ fontSize: 8, color: 'var(--text-dim)', letterSpacing: '0.08em', marginLeft: 12, marginRight: 4 }}>CATEGORY</span>
          {CATEGORIES.map(c => (
            <button key={c} className={`exchange-tab ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
          <button
            className={`topnav-btn ${bookmarkedOnly ? 'active' : ''}`}
            onClick={() => setBookmarkedOnly(b => !b)}
            style={{ marginLeft: 'auto' }}
          >
            ★ BOOKMARKED ONLY
          </button>
        </div>

        {/* 3-column masonry */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {cols.map((col, i) => (
            <div key={i}>
              <div style={{ fontSize: 8, color: 'var(--cyan-dim)', letterSpacing: '0.1em', marginBottom: 8, paddingLeft: 4 }}>
                {['JAPAN BUSINESS', 'GLOBAL MARKETS', 'COMPANY-SPECIFIC'][i]}
              </div>
              {col.map(item => (
                <NewsCard
                  key={item.id} item={item}
                  onOpen={onOpen}
                  onTickerClick={onTickerClick}
                  onToggleBookmark={onToggleBookmark}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="scroll-section">
        <div className="scroll-section-header">
          <span className="scroll-section-icon">📅</span>
          <div>
            <div className="scroll-section-title">Economic Calendar</div>
            <div className="scroll-section-sub">14-day window · Japan, US, EU, China data releases</div>
          </div>
        </div>
        <EconomicCalendar />
      </div>

      <div className="scroll-section">
        <div className="scroll-section-header">
          <span className="scroll-section-icon">🚀</span>
          <div>
            <div className="scroll-section-title">IPO Calendar</div>
            <div className="scroll-section-sub">This week, next month, recently listed — click row for full description and AI assessment</div>
          </div>
        </div>
        <IPOCalendar />
      </div>

      <div className="scroll-section">
        <div className="scroll-section-header">
          <span className="scroll-section-icon">📈</span>
          <div>
            <div className="scroll-section-title">Earnings Calendar — Full View</div>
            <div className="scroll-section-sub">30-day window with consensus estimates, expected moves, AI preview</div>
          </div>
        </div>
        <EarningsCalendarFull onSelect={onTickerClick} />
      </div>
    </div>
  );
}
