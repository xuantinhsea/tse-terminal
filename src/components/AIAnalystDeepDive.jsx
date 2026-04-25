import React from 'react';
import { fmtJPY } from '../utils/formatters.js';
import { AI_ANALYSIS_TEMPLATES } from '../data/market.js';

export function AIAnalystDeepDive({ stocks, selectedSymbol, stockPrices, aiAnalysis, onSelect }) {
  const stock = stocks.find(s => s.symbol === selectedSymbol);
  if (!stock || !aiAnalysis) return null;

  const tpl = AI_ANALYSIS_TEMPLATES[selectedSymbol] || AI_ANALYSIS_TEMPLATES.DEFAULT;
  const cur = stockPrices[selectedSymbol]?.price || stock.basePrice;
  const week52H = Math.round(stock.basePrice * 1.18);
  const week52L = Math.round(stock.basePrice * 0.82);
  const posPct = Math.round(((cur - week52L) / (week52H - week52L)) * 100);

  const ratings = { strongBuy: 8, buy: 5, hold: 3, sell: 1, strongSell: 1 };
  const totalRatings = Object.values(ratings).reduce((s, v) => s + v, 0);

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="blink-dot blue" />
        <span className="panel-title">DEXTER-JP — DEEP-DIVE ANALYSIS</span>
        <select
          value={selectedSymbol}
          onChange={(e) => onSelect(e.target.value)}
          style={{
            marginLeft: 'auto',
            background: 'var(--bg3)', border: '1px solid var(--border2)',
            color: 'var(--text)', fontFamily: 'var(--font)', fontSize: 11,
            padding: '4px 8px', borderRadius: 2, cursor: 'pointer',
          }}
        >
          {stocks.map(s => <option key={s.symbol} value={s.symbol}>{s.symbol} · {s.nameEn}</option>)}
        </select>
      </div>
      <div style={{ padding: 16, fontFamily: 'var(--font-sans)' }}>
        {/* Company overview */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 18, marginBottom: 18 }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-bright)', marginBottom: 4 }}>
              {stock.symbol} · {stock.nameEn}
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-dim)', marginBottom: 10 }}>
              {stock.sector} · Market Cap ¥{stock.marketCapB?.toLocaleString()}B
            </div>
            <div style={{ fontSize: 11, color: 'var(--text)', lineHeight: 1.7 }}>
              {tpl.companyNote} The company benefits from durable competitive advantages within its core markets and continues to invest in next-generation capabilities. Recent strategic announcements suggest management is positioning for an extended growth cycle.
            </div>
          </div>
          <div style={{ background: 'var(--bg3)', padding: 14, borderRadius: 4, border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 9, color: 'var(--text-dim)', letterSpacing: '0.1em', marginBottom: 6 }}>CURRENT PRICE</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--cyan)', fontFamily: 'var(--font)' }}>
              ¥{cur.toLocaleString()}
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-dim)', marginTop: 8 }}>52-week range</div>
            <div style={{ fontSize: 12, fontFamily: 'var(--font)' }}>
              <span style={{ color: 'var(--red)' }}>¥{week52L.toLocaleString()}</span>
              <span style={{ color: 'var(--text-dim)' }}> — </span>
              <span style={{ color: 'var(--green)' }}>¥{week52H.toLocaleString()}</span>
            </div>
            <div style={{ marginTop: 6, fontSize: 9, color: 'var(--cyan)' }}>{posPct}% from low · {100 - posPct}% from high</div>
          </div>
        </div>

        {/* Financials table */}
        <div style={{ marginBottom: 14 }}>
          <SectionHeader>Financial Performance — Last 3 Fiscal Years</SectionHeader>
          <table style={{ width: '100%', fontSize: 11, borderCollapse: 'collapse', fontFamily: 'var(--font)' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: '6px 8px', color: 'var(--text-dim)', fontSize: 9 }}>METRIC</th>
                <th style={{ textAlign: 'right', padding: '6px 8px', color: 'var(--text-dim)', fontSize: 9 }}>FY23</th>
                <th style={{ textAlign: 'right', padding: '6px 8px', color: 'var(--text-dim)', fontSize: 9 }}>FY24</th>
                <th style={{ textAlign: 'right', padding: '6px 8px', color: 'var(--text-dim)', fontSize: 9 }}>FY25E</th>
              </tr>
            </thead>
            <tbody>
              <FinRow label="Revenue Growth" values={tpl.revenueGrowth} suffix="%" />
              <FinRow label="Operating Margin" values={tpl.operatingMargin} suffix="%" />
              <tr style={{ borderTop: '1px solid var(--border)' }}>
                <td style={{ padding: '6px 8px' }}>P/E (PER)</td>
                <td colSpan={2} style={{ padding: '6px 8px', color: 'var(--text-dim)', textAlign: 'right' }}>—</td>
                <td style={{ padding: '6px 8px', color: 'var(--cyan)', textAlign: 'right', fontWeight: 700 }}>{aiAnalysis.per}x</td>
              </tr>
              <tr><td style={{ padding: '6px 8px' }}>P/B (PBR)</td><td colSpan={2} style={{ padding: '6px 8px', color: 'var(--text-dim)', textAlign: 'right' }}>—</td><td style={{ padding: '6px 8px', color: 'var(--cyan)', textAlign: 'right', fontWeight: 700 }}>{aiAnalysis.pbr}x</td></tr>
              <tr><td style={{ padding: '6px 8px' }}>EV/EBITDA</td><td colSpan={2} style={{ padding: '6px 8px', color: 'var(--text-dim)', textAlign: 'right' }}>—</td><td style={{ padding: '6px 8px', color: 'var(--cyan)', textAlign: 'right', fontWeight: 700 }}>{aiAnalysis.evEbitda}x</td></tr>
              <tr><td style={{ padding: '6px 8px' }}>ROE est.</td><td colSpan={2} style={{ padding: '6px 8px', color: 'var(--text-dim)', textAlign: 'right' }}>—</td><td style={{ padding: '6px 8px', color: 'var(--green)', textAlign: 'right', fontWeight: 700 }}>{(aiAnalysis.operatingMargin * 0.7).toFixed(1)}%</td></tr>
              <tr><td style={{ padding: '6px 8px' }}>Dividend Yield</td><td colSpan={2} style={{ padding: '6px 8px', color: 'var(--text-dim)', textAlign: 'right' }}>—</td><td style={{ padding: '6px 8px', color: 'var(--amber)', textAlign: 'right', fontWeight: 700 }}>{aiAnalysis.divYield}%</td></tr>
            </tbody>
          </table>
        </div>

        {/* DCF / Bull-Bear */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14, marginBottom: 16 }}>
          <div style={{ background: 'rgba(0,255,136,0.06)', border: '1px solid var(--green)', padding: 14, borderRadius: 4 }}>
            <SectionHeader color="var(--green)">DCF Fair Value</SectionHeader>
            <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--green)', fontFamily: 'var(--font)', marginBottom: 4 }}>
              {fmtJPY(aiAnalysis.dcfLow)} — {fmtJPY(aiAnalysis.dcfHigh)}
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-dim)' }}>WACC 7.2%, terminal g 2.0%, 10-year forecast horizon</div>
          </div>
          <div style={{ background: 'rgba(0,212,255,0.06)', border: '1px solid var(--cyan)', padding: 14, borderRadius: 4 }}>
            <SectionHeader color="var(--cyan)">BULL CASE</SectionHeader>
            <div style={{ fontSize: 11, color: 'var(--text)', lineHeight: 1.6 }}>
              Margin expansion accelerates on operating leverage and AI-driven productivity. Sector tailwinds support multi-year revenue compounding above consensus. Capital returns — buybacks and dividends — drive double-digit EPS growth.
            </div>
          </div>
          <div style={{ background: 'rgba(255,68,102,0.06)', border: '1px solid var(--red)', padding: 14, borderRadius: 4 }}>
            <SectionHeader color="var(--red)">BEAR CASE</SectionHeader>
            <div style={{ fontSize: 11, color: 'var(--text)', lineHeight: 1.6 }}>
              Yen normalization compresses export-sensitive earnings. Competitive intensity from China and Korea presses share. Valuation re-rates lower if growth disappoints relative to elevated expectations.
            </div>
          </div>
        </div>

        {/* Consensus breakdown */}
        <div>
          <SectionHeader>Analyst Consensus Breakdown</SectionHeader>
          <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
            {Object.entries(ratings).map(([k, v]) => {
              const pct = (v / totalRatings) * 100;
              const color = k === 'strongBuy' ? 'var(--green)' : k === 'buy' ? 'var(--green-dim)' : k === 'hold' ? 'var(--amber)' : k === 'sell' ? 'var(--red-dim)' : 'var(--red)';
              return (
                <div key={k} style={{ flex: pct, height: 20, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000', fontWeight: 700, fontSize: 9, letterSpacing: '0.04em' }}>
                  {v}
                </div>
              );
            })}
          </div>
          <div style={{ display: 'flex', gap: 14, fontSize: 10, color: 'var(--text-dim)' }}>
            <span>{ratings.strongBuy} Strong Buy</span>
            <span>{ratings.buy} Buy</span>
            <span>{ratings.hold} Hold</span>
            <span>{ratings.sell} Sell</span>
            <span>{ratings.strongSell} Strong Sell</span>
            <span style={{ marginLeft: 'auto' }}>n = {totalRatings} analysts</span>
          </div>
          <div style={{ marginTop: 12, padding: 14, background: 'var(--bg3)', borderRadius: 4 }}>
            <div style={{ fontSize: 10, color: 'var(--text-dim)', marginBottom: 4 }}>CONSENSUS TARGET</div>
            <div style={{ fontSize: 18, color: 'var(--green)', fontWeight: 700, fontFamily: 'var(--font)' }}>
              {fmtJPY(aiAnalysis.targetPrice)} <span style={{ fontSize: 11, color: 'var(--text-dim)', fontWeight: 400 }}>
                · {((aiAnalysis.targetPrice / cur - 1) * 100).toFixed(1)}% upside
              </span>
            </div>
          </div>
        </div>

        {/* AI research note */}
        <div style={{ marginTop: 16, padding: 14, background: 'var(--bg3)', borderRadius: 4, fontSize: 11, lineHeight: 1.7 }}>
          <SectionHeader>AI-Generated Research Note</SectionHeader>
          <p style={{ marginBottom: 8 }}>
            Our quantitative model assigns <b style={{ color: 'var(--cyan)' }}>{aiAnalysis.consensus}</b> to {stock.symbol} after refreshing fundamental and technical inputs.
            The current operating-margin trajectory ({aiAnalysis.operatingMargin}%) is meaningfully above the sector benchmark of {tpl.benchmark.sectorMargin}%, supporting a premium valuation thesis.
          </p>
          <p style={{ marginBottom: 8 }}>
            Microstructure indicators flag heavier-than-average institutional accumulation in recent sessions. Foreign investor positioning has skewed bullish, consistent with broader Japan re-rating dynamics.
            Key risks include yen volatility, sector cyclicality, and competitive disruption from regional peers.
          </p>
          <p>
            We recommend monitoring DCF gap dynamics and the company's next earnings disclosure as primary near-term catalysts. Position sizing should reflect single-name concentration risk.
          </p>
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ children, color = 'var(--cyan-dim)' }) {
  return (
    <div style={{
      fontSize: 9, color, letterSpacing: '0.12em',
      textTransform: 'uppercase', borderBottom: '1px solid var(--border)',
      paddingBottom: 4, marginBottom: 8, fontFamily: 'var(--font)',
    }}>{children}</div>
  );
}

function FinRow({ label, values, suffix = '' }) {
  return (
    <tr style={{ borderBottom: '1px solid #0d150d' }}>
      <td style={{ padding: '6px 8px', color: 'var(--text)', fontFamily: 'var(--font-sans)' }}>{label}</td>
      {values.map((v, i) => (
        <td key={i} style={{ padding: '6px 8px', textAlign: 'right', color: v >= 0 ? 'var(--green)' : 'var(--red)', fontVariantNumeric: 'tabular-nums', fontWeight: 600 }}>
          {v >= 0 ? '+' : ''}{v}{suffix}
        </td>
      ))}
    </tr>
  );
}
