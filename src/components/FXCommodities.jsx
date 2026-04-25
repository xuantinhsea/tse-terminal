import React, { useState, useEffect } from 'react';
import { FX_PAIRS, COMMODITIES, JGB_YIELDS } from '../data/globalMarkets.js';

function genFX() {
  return FX_PAIRS.map(fx => {
    const dayChg = (Math.random() - 0.5) * 1.4;
    const value = fx.base * (1 + dayChg / 100);
    const spark = Array.from({ length: 12 }, (_, i) => fx.base * (1 + (Math.random() - 0.5) * 0.012));
    spark[11] = value;
    return { ...fx, value, dayChg, spark };
  });
}

function genCommodities() {
  return COMMODITIES.map(c => {
    const dayChg = (Math.random() - 0.5) * 2.6;
    const value = c.base * (1 + dayChg / 100);
    const spark = Array.from({ length: 12 }, (_, i) => c.base * (1 + (Math.random() - 0.5) * 0.025));
    spark[11] = value;
    return { ...c, value, dayChg, spark };
  });
}

function Sparkline({ data, color, w = 80, h = 22 }) {
  const min = Math.min(...data); const max = Math.max(...data); const range = max - min || 1;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(' ');
  return <svg width={w} height={h}><polyline fill="none" stroke={color} strokeWidth={1.2} points={pts} /></svg>;
}

export function FXCommodities() {
  const [fx, setFx] = useState(genFX);
  const [cmd, setCmd] = useState(genCommodities);

  useEffect(() => {
    const iv = setInterval(() => { setFx(genFX()); setCmd(genCommodities()); }, 6000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
      {/* FX */}
      <div className="panel">
        <div className="panel-header">
          <div className="blink-dot cyan" />
          <span className="panel-title">FX vs JPY</span>
        </div>
        <div>
          {fx.map(p => {
            const c = p.dayChg >= 0 ? 'var(--green)' : 'var(--red)';
            return (
              <div key={p.id} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 80px', alignItems: 'center', padding: '7px 10px', borderBottom: '1px solid #0d150d' }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--cyan)' }}>{p.pair}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: c }}>{p.value.toFixed(2)}</div>
                  <div style={{ fontSize: 9, color: c }}>{p.dayChg >= 0 ? '+' : ''}{p.dayChg.toFixed(2)}%</div>
                </div>
                <Sparkline data={p.spark} color={c} />
              </div>
            );
          })}
        </div>
      </div>

      {/* Commodities */}
      <div className="panel">
        <div className="panel-header">
          <div className="blink-dot amber" />
          <span className="panel-title">COMMODITIES</span>
        </div>
        <div>
          {cmd.map(p => {
            const c = p.dayChg >= 0 ? 'var(--green)' : 'var(--red)';
            return (
              <div key={p.id} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 80px', alignItems: 'center', padding: '7px 10px', borderBottom: '1px solid #0d150d' }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--amber)' }}>{p.name}</div>
                  <div style={{ fontSize: 8, color: 'var(--text-dim)' }}>{p.unit}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: c }}>{p.value.toFixed(2)}</div>
                  <div style={{ fontSize: 9, color: c }}>{p.dayChg >= 0 ? '+' : ''}{p.dayChg.toFixed(2)}%</div>
                </div>
                <Sparkline data={p.spark} color={c} />
              </div>
            );
          })}
        </div>
      </div>

      {/* JGB Yield Curve */}
      <div className="panel">
        <div className="panel-header">
          <div className="blink-dot blue" />
          <span className="panel-title">JGB YIELD CURVE</span>
        </div>
        <div style={{ padding: 12 }}>
          <YieldCurveChart data={JGB_YIELDS} />
          <div style={{ marginTop: 8 }}>
            {JGB_YIELDS.map(y => (
              <div key={y.tenor} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', fontSize: 10 }}>
                <span style={{ color: 'var(--text-dim)' }}>{y.tenor}</span>
                <span style={{ color: 'var(--cyan)', fontWeight: 700 }}>{y.yield.toFixed(3)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function YieldCurveChart({ data }) {
  const w = 240, h = 100;
  const yields = data.map(d => d.yield);
  const min = Math.min(...yields); const max = Math.max(...yields); const range = max - min || 1;
  const pts = data.map((d, i) => ({
    x: (i / (data.length - 1)) * (w - 20) + 10,
    y: h - 12 - ((d.yield - min) / range) * (h - 24),
  }));
  const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`}>
      {pts.map((p, i) => (
        <g key={i}>
          <text x={p.x} y={h - 1} fill="#445544" fontSize={8} textAnchor="middle">{data[i].tenor}</text>
          <circle cx={p.x} cy={p.y} r={2} fill="var(--cyan)" />
        </g>
      ))}
      <path d={path} stroke="var(--cyan)" strokeWidth={1.5} fill="none" />
    </svg>
  );
}
