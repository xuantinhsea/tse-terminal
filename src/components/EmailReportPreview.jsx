import React from 'react';

export function EmailReportPreview({ type, indices, swarm, buyList, sellList }) {
  const today = new Date().toLocaleDateString('en-US', { timeZone: 'Asia/Tokyo', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const isMorning = type === 'MORNING';

  return (
    <div className="email-preview">
      <div className="email-preview-header">
        <div style={{ fontSize: 18, color: '#00ff88' }}>TSE INTELLIGENCE</div>
        <div style={{ fontSize: 12, marginTop: 6, color: '#88ddaa' }}>
          {isMorning ? 'MORNING BRIEFING — 07:00 JST' : 'MIDDAY UPDATE — 12:00 JST'}
        </div>
        <div style={{ fontSize: 11, marginTop: 4, color: '#aaccaa' }}>{today}</div>
      </div>

      {isMorning && (
        <>
          {/* Overnight US/EU recap */}
          <div className="email-preview-section">
            <h3>OVERNIGHT US / EU MARKET RECAP</h3>
            <table className="email-preview-table">
              <thead><tr><th>Index</th><th>Close</th><th>Day %</th></tr></thead>
              <tbody>
                <tr><td>S&P 500</td><td>5,872.4</td><td className="email-pos">+0.45%</td></tr>
                <tr><td>Nasdaq Comp.</td><td>19,260.5</td><td className="email-pos">+0.72%</td></tr>
                <tr><td>Dow Jones</td><td>43,185.6</td><td className="email-pos">+0.21%</td></tr>
                <tr><td>DAX</td><td>19,412.6</td><td className="email-neg">-0.18%</td></tr>
                <tr><td>FTSE 100</td><td>8,164.2</td><td className="email-pos">+0.32%</td></tr>
                <tr><td>WTI Crude</td><td>$71.20</td><td className="email-pos">+1.40%</td></tr>
                <tr><td>Gold</td><td>$2,680.4</td><td className="email-pos">+0.58%</td></tr>
              </tbody>
            </table>
          </div>

          {/* Asia pre-market */}
          <div className="email-preview-section">
            <h3>ASIA-PACIFIC PRE-MARKET OUTLOOK</h3>
            <table className="email-preview-table">
              <tbody>
                <tr><td>Nikkei 225 Futures (CME)</td><td className="email-pos">39,420 (+170)</td></tr>
                <tr><td>USD/JPY</td><td>153.42</td></tr>
                <tr><td>10Y JGB Yield</td><td>1.445% (+0.012)</td></tr>
              </tbody>
            </table>
          </div>

          {/* Top news */}
          <div className="email-preview-section">
            <h3>TOP JAPAN BUSINESS NEWS</h3>
            <ul style={{ paddingLeft: 18, fontSize: 11, lineHeight: 1.6 }}>
              <li><b>BOJ signals openness to additional rate hike</b> — Governor Ueda monitoring spring shunto wage talks; March policy adjustment no longer ruled out.</li>
              <li><b>Toyota expands NA EV production</b> — Targeting 400K units annually with new Kentucky line, ¥1.4T capex over three years.</li>
              <li><b>Foreign net buying ¥2.3T over four weeks</b> — Pension fund rebalancing and AI-theme allocation cited.</li>
              <li><b>Semiconductor export controls broaden</b> — Tokyo Electron & Advantest may face guidance risk.</li>
              <li><b>MUFG announces ¥400B buyback</b> — Capital efficiency push; 2027 ROE target reiterated at 9%.</li>
            </ul>
          </div>

          {/* AI BUY LIST */}
          <div className="email-preview-section">
            <h3>AI BUY LIST — TOP CONVICTION (preview, 5 of 20)</h3>
            {(buyList || []).slice(0, 5).map(s => (
              <div key={s.symbol} className="email-stock-card">
                <h4>{s.symbol} · {s.name} <span style={{ color: '#888', fontWeight: 400 }}>· {s.sector}</span></h4>
                <div style={{ fontSize: 11 }}>
                  Current ¥{s.price.toLocaleString()} → Target <span className="email-pos">¥{s.targetPrice.toLocaleString()} ({s.expectedMove >= 0 ? '+' : ''}{s.expectedMove}%)</span> · Stop ¥{s.stopLoss.toLocaleString()} · AI {s.confidence}% conf · {s.horizon}
                </div>
                <p>Catalyst: {s.catalyst}. Setup: {s.thesis}.</p>
              </div>
            ))}
          </div>

          {/* AI SELL LIST */}
          <div className="email-preview-section">
            <h3>AI SELL LIST — STRUCTURAL EXITS (preview, 5 of 20)</h3>
            {(sellList || []).slice(0, 5).map(s => (
              <div key={s.symbol} className="email-stock-card sell">
                <h4>{s.symbol} · {s.name}</h4>
                <div style={{ fontSize: 11 }}>
                  Current ¥{s.price.toLocaleString()} → Downside <span className="email-neg">¥{s.targetPrice.toLocaleString()} ({s.expectedMove}%)</span> · AI {s.confidence}% conf
                </div>
                <p>{s.thesis}. Reason: {s.reason}. Bull case trigger: positive earnings revision or sector tailwind reversal.</p>
              </div>
            ))}
          </div>

          <div className="email-preview-section">
            <h3>KEY ECONOMIC DATA TODAY (JST)</h3>
            <ul style={{ paddingLeft: 18, fontSize: 11, lineHeight: 1.6 }}>
              <li>08:50 — Japan Trade Balance (consensus +¥780B)</li>
              <li>14:00 — BOJ October Minutes</li>
              <li>21:30 — US Initial Jobless Claims (consensus 215K)</li>
            </ul>
          </div>
        </>
      )}

      {!isMorning && (
        <>
          <div className="email-preview-section">
            <h3>MORNING SESSION RECAP (09:00–11:30 JST)</h3>
            <table className="email-preview-table">
              <tbody>
                <tr><td>Nikkei 225</td><td>{indices?.find(i => i.id === 'nikkei')?.value.toFixed(2)}</td><td className="email-pos">+0.84%</td></tr>
                <tr><td>TOPIX</td><td>{indices?.find(i => i.id === 'topix')?.value.toFixed(2)}</td><td className="email-neg">-0.18%</td></tr>
                <tr><td>USD/JPY</td><td>{indices?.find(i => i.id === 'usdjpy')?.value.toFixed(2)}</td></tr>
              </tbody>
            </table>
          </div>

          <div className="email-preview-section">
            <h3>TOP 5 GAINERS / LOSERS (Morning)</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div>
                <h4 style={{ color: '#00aa55', fontSize: 11 }}>Gainers</h4>
                {(buyList || []).slice(0, 5).map(s => (
                  <div key={s.symbol} style={{ fontSize: 10, padding: '3px 0' }}>
                    <b>{s.symbol}</b> · {s.name} <span className="email-pos">+{(Math.random() * 5 + 1).toFixed(2)}%</span>
                  </div>
                ))}
              </div>
              <div>
                <h4 style={{ color: '#cc2233', fontSize: 11 }}>Losers</h4>
                {(sellList || []).slice(0, 5).map(s => (
                  <div key={s.symbol} style={{ fontSize: 10, padding: '3px 0' }}>
                    <b>{s.symbol}</b> · {s.name} <span className="email-neg">-{(Math.random() * 4 + 1).toFixed(2)}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="email-preview-section">
            <h3>AFTERNOON OUTLOOK — AI SCENARIO</h3>
            <p style={{ fontSize: 11, lineHeight: 1.6 }}>
              Rally <span className="email-pos">{swarm?.rally}%</span> · Sideways <span style={{ color: '#888' }}>{swarm?.sideways}%</span> · Dip <span className="email-neg">{swarm?.dip}%</span>
            </p>
          </div>
        </>
      )}

      <div className="email-preview-section" style={{ background: '#fafafa', textAlign: 'center', padding: '14px 28px' }}>
        <div style={{ fontSize: 9, color: '#777' }}>
          Generated by TSE TERMINAL v2.0 · DEXTER-JP AI · Simulated data for research purposes only.<br />
          <a href="#" style={{ color: '#00aa55' }}>Manage subscription</a> · <a href="#" style={{ color: '#00aa55' }}>Unsubscribe</a>
        </div>
      </div>
    </div>
  );
}
