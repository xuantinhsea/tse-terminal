import React from 'react';
import { timeAgoEn } from '../utils/formatters.js';

const SENT_COLORS = { pos: 'var(--green)', neg: 'var(--red)', neu: '#555' };

export function NewsFeed({ news, onHeadlineClick, onTickerClick, onToggleBookmark }) {
  return (
    <div className="panel news-panel">
      <div className="panel-header">
        <div className="blink-dot amber" />
        <span className="panel-title">News Feed</span>
        <span style={{ marginLeft: 'auto', fontSize: 7, color: 'var(--text-dim)' }}>
          Nikkei · Bloomberg · Reuters · NHK · WSJ · FT · CNBC
        </span>
      </div>
      <div className="news-scroll">
        {news.map(item => {
          const isBreaking = (Date.now() - item.timestamp) < 5 * 60 * 1000;
          const sentColor = SENT_COLORS[item.sentiment] || '#555';
          return (
            <div key={item.id} className="news-item" onClick={() => onHeadlineClick(item)}>
              <div className="news-item-header">
                <div className="news-sentiment-dot" style={{ background: sentColor }} />
                <span className="news-source">{item.source}</span>
                {isBreaking && <span className="breaking-badge">BREAKING</span>}
                <span className="news-time">{timeAgoEn(item.timestamp)}</span>
                {onToggleBookmark && (
                  <span
                    style={{ cursor: 'pointer', color: item.bookmarked ? 'var(--gold)' : 'var(--text-dim)', fontSize: 11 }}
                    onClick={(e) => { e.stopPropagation(); onToggleBookmark(item.id); }}
                  >★</span>
                )}
              </div>
              <div className="news-headline">{item.headline}</div>
              <div className="news-summary">{item.summary}</div>
              <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 3 }}>
                <span className="news-cat-tag">{item.category}</span>
                {item.tickers?.slice(0, 4).map(t => (
                  <span key={t} className="news-ticker-tag" onClick={(e) => {
                    e.stopPropagation();
                    onTickerClick && onTickerClick(t);
                  }}>{t}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
