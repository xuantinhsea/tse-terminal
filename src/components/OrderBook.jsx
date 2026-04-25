import React from 'react';

function fmtLots(n) { return (n / 100).toLocaleString('en-US') + ' lots'; }

export function OrderBook({ orderBook, stock, currentPrice }) {
  if (!orderBook || !stock) return (
    <div className="panel orderbook-panel">
      <div className="panel-header"><span className="panel-title">ORDER BOOK</span></div>
    </div>
  );

  const { asks, bids } = orderBook;
  const spread = asks[0] && bids[0] ? asks[0].price - bids[0].price : 0;
  const midPrice = asks[0] && bids[0] ? (asks[0].price + bids[0].price) / 2 : currentPrice || 0;
  const maxSize = Math.max(...asks.map(a => a.size), ...bids.map(b => b.size), 1);
  const totalAskSize = asks.reduce((s, a) => s + a.size, 0);
  const totalBidSize = bids.reduce((s, b) => s + b.size, 0);
  const imbalancePct = totalAskSize + totalBidSize > 0
    ? Math.round((totalBidSize / (totalAskSize + totalBidSize)) * 100) : 50;

  return (
    <div className="panel orderbook-panel" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="panel-header">
        <div className="blink-dot amber" />
        <span className="panel-title">Order Book L2</span>
        <span style={{ marginLeft: 'auto', fontSize: 8, color: 'var(--text-dim)' }}>
          {stock.symbol} · {stock.lotSize}/lot
        </span>
      </div>

      <div className="ob-spread-bar">
        <span className="ob-spread-label">SPREAD</span>
        <span className="ob-spread-value">¥{spread.toLocaleString()}</span>
        <span style={{ color: 'var(--text-dim)', fontSize: 8 }}>·</span>
        <span className="ob-spread-label">MID</span>
        <span className="ob-mid-price">¥{Math.round(midPrice).toLocaleString('en-US')}</span>
      </div>

      <div className="ob-cols">
        <div className="ob-col-header ask">ASKS</div>
        <div className="ob-col-header bid">BIDS</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: '2px 6px', fontSize: 7, color: 'var(--text-dim)', textAlign: 'right' }}>
          <span>CUM</span><span>SIZE</span><span>PRICE</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: '2px 6px', fontSize: 7, color: 'var(--text-dim)' }}>
          <span>PRICE</span><span style={{ textAlign: 'right' }}>SIZE</span><span style={{ textAlign: 'right' }}>CUM</span>
        </div>
      </div>

      <div className="ob-rows" style={{ flex: 1, overflow: 'hidden' }}>
        {Array.from({ length: Math.max(asks.length, bids.length) }, (_, i) => {
          const ask = asks[i];
          const bid = bids[i];
          const askDepth = ask ? (ask.size / maxSize) * 100 : 0;
          const bidDepth = bid ? (bid.size / maxSize) * 100 : 0;
          const isBA = i === 0 && ask;
          const isBB = i === 0 && bid;
          return (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              <div className="ob-level ask-level" style={{
                display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
                borderBottom: '1px solid #0b140b',
                background: isBA ? 'rgba(255,68,102,0.08)' : 'transparent',
              }}>
                {ask ? (
                  <>
                    <div className="ob-depth-bar ask" style={{ width: `${askDepth}%` }} />
                    <span style={{ textAlign: 'right', fontSize: 8, color: 'var(--text-dim)', position: 'relative', zIndex: 1 }}>
                      {fmtLots(ask.cumTotal)}
                    </span>
                    <span style={{ textAlign: 'right', fontSize: 10, color: 'var(--text)', position: 'relative', zIndex: 1 }}>
                      {ask.size.toLocaleString()}
                    </span>
                    <span className="ob-price ask" style={{ textAlign: 'right' }}>
                      {isBA && <span style={{ fontSize: 7, marginRight: 2, color: 'rgba(255,68,102,0.6)' }}>▼</span>}
                      {ask.price.toLocaleString('en-US')}
                    </span>
                  </>
                ) : <><span /><span /><span /></>}
              </div>
              <div className="ob-level bid-level" style={{
                display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
                borderBottom: '1px solid #0b140b',
                background: isBB ? 'rgba(0,255,136,0.06)' : 'transparent',
              }}>
                {bid ? (
                  <>
                    <div className="ob-depth-bar bid" style={{ width: `${bidDepth}%` }} />
                    <span className="ob-price bid">
                      {isBB && <span style={{ fontSize: 7, marginRight: 2, color: 'rgba(0,255,136,0.6)' }}>▲</span>}
                      {bid.price.toLocaleString('en-US')}
                    </span>
                    <span style={{ textAlign: 'right', fontSize: 10, color: 'var(--text)', position: 'relative', zIndex: 1 }}>
                      {bid.size.toLocaleString()}
                    </span>
                    <span style={{ textAlign: 'right', fontSize: 8, color: 'var(--text-dim)', position: 'relative', zIndex: 1 }}>
                      {fmtLots(bid.cumTotal)}
                    </span>
                  </>
                ) : <><span /><span /><span /></>}
              </div>
            </div>
          );
        })}
      </div>

      <div className="ob-imbalance">
        <span>IMBALANCE</span>
        <div style={{ flex: 1, height: 6, background: 'var(--bg3)', borderRadius: 2, overflow: 'hidden', border: '1px solid var(--border)' }}>
          <div style={{
            height: '100%', width: `${imbalancePct}%`,
            background: imbalancePct > 50 ? 'var(--green)' : 'var(--red)',
            transition: 'width 0.5s ease',
          }} />
        </div>
        <span style={{ color: 'var(--green)', fontWeight: 700 }}>{imbalancePct}% BID</span>
        <span style={{ color: 'var(--text-dim)' }}>/</span>
        <span style={{ color: 'var(--red)', fontWeight: 700 }}>{100 - imbalancePct}% ASK</span>
      </div>
    </div>
  );
}
