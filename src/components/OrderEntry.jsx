import React, { useState, useEffect } from 'react';
import { fmtJPY } from '../utils/formatters.js';
import { STOCK_MAP } from '../data/stocks.js';

const ORDER_TYPES = [
  { value: 'MKT', label: 'MKT' },
  { value: 'LMT', label: 'LMT' },
  { value: 'STP', label: 'STP' },
  { value: 'IOC', label: 'IOC' },
];

export function OrderEntry({ stocks, stockPrices, selectedSymbol, onOrder, cashBalance, onSymbolChange }) {
  const [symbol, setSymbol] = useState(selectedSymbol);
  const [quantity, setQuantity] = useState(100);
  const [orderType, setOrderType] = useState('LMT');
  const [limitPrice, setLimitPrice] = useState('');

  useEffect(() => {
    setSymbol(selectedSymbol);
    const p = stockPrices[selectedSymbol]?.price;
    if (p) setLimitPrice(p.toString());
  }, [selectedSymbol, stockPrices]);

  const cur = stockPrices[symbol]?.price || 0;
  const stock = STOCK_MAP[symbol];
  const exec = orderType === 'MKT' ? cur : (parseFloat(limitPrice) || cur);
  const cost = exec * quantity;

  // R:R preview based on 5% target / 3% stop
  const target = Math.round(exec * 1.05);
  const stop = Math.round(exec * 0.97);
  const profit = (target - exec) * quantity;
  const loss = (exec - stop) * quantity;
  const rr = (profit / Math.max(1, loss)).toFixed(2);

  const handleAISuggest = () => {
    // 2% of capital position sizing
    const targetSize = cashBalance * 0.02;
    const lotSize = stock?.lotSize || 100;
    const qty = Math.max(lotSize, Math.floor(targetSize / cur / lotSize) * lotSize);
    setQuantity(qty);
  };

  const handleBuy = () => {
    if (!symbol || quantity <= 0) return;
    onOrder({ symbol, side: 'BUY', quantity, price: exec, orderType });
  };
  const handleSell = () => {
    if (!symbol || quantity <= 0) return;
    onOrder({ symbol, side: 'SELL', quantity, price: exec, orderType });
  };

  const handleSymbol = (e) => {
    const s = e.target.value;
    setSymbol(s); onSymbolChange(s);
  };

  return (
    <div className="order-entry">
      <select className="oe-symbol" value={symbol} onChange={handleSymbol} style={{ width: 130 }}>
        {stocks.map(s => (
          <option key={s.symbol} value={s.symbol}>{s.symbol} · {s.nameEn}</option>
        ))}
      </select>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <span style={{ fontSize: 7, color: 'var(--text-dim)', letterSpacing: '0.05em' }}>QTY</span>
        <input className="oe-qty" type="number" value={quantity}
          onChange={e => setQuantity(Math.max(100, Math.round(parseInt(e.target.value || 100) / 100) * 100))}
          step={100} min={100} style={{ width: 70 }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <span style={{ fontSize: 7, color: 'var(--text-dim)', letterSpacing: '0.05em' }}>PRICE ¥</span>
        <input className="oe-price" type="number"
          value={orderType === 'MKT' ? cur : limitPrice}
          onChange={e => setLimitPrice(e.target.value)}
          disabled={orderType === 'MKT'} style={{ width: 80, opacity: orderType === 'MKT' ? 0.5 : 1 }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <span style={{ fontSize: 7, color: 'var(--text-dim)', letterSpacing: '0.05em' }}>TYPE</span>
        <select className="oe-type" value={orderType} onChange={e => setOrderType(e.target.value)} style={{ width: 70 }}>
          {ORDER_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </div>

      <button className="oe-suggest-btn" onClick={handleAISuggest} title="AI position sizing — 2% of capital">
        ⚡ AI SUGGEST
      </button>

      <div className="oe-divider" />

      <div style={{ fontSize: 8, color: 'var(--text-dim)', display: 'flex', flexDirection: 'column', gap: 1, alignSelf: 'center' }}>
        <span>EST COST</span>
        <span style={{ color: cost > cashBalance ? 'var(--red)' : 'var(--text-bright)', fontWeight: 700, fontSize: 10 }}>{fmtJPY(cost)}</span>
      </div>

      <div style={{ fontSize: 7, color: 'var(--text-dim)', display: 'flex', flexDirection: 'column', gap: 1, alignSelf: 'center' }}>
        <span style={{ color: 'var(--green)' }}>TGT +¥{Math.round(profit).toLocaleString()}</span>
        <span style={{ color: 'var(--red)' }}>STP -¥{Math.round(loss).toLocaleString()}</span>
        <span style={{ color: 'var(--cyan)' }}>R:R {rr}:1</span>
      </div>

      <button className="oe-buy-btn" onClick={handleBuy}>BUY</button>
      <button className="oe-sell-btn" onClick={handleSell}>SELL</button>

      <div className="oe-balance">
        <div className="oe-balance-item">
          <span className="oe-balance-label">Cash</span>
          <span className="oe-balance-val">{fmtJPY(cashBalance)}</span>
        </div>
        <div className="oe-balance-item">
          <span className="oe-balance-label">Margin</span>
          <span className="oe-balance-val" style={{ color: 'var(--amber)' }}>{fmtJPY(cashBalance * 3)}</span>
        </div>
      </div>
    </div>
  );
}
