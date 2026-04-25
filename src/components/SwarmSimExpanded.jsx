import React, { useState, useEffect, useRef } from 'react';

function DonutChart({ segments, size = 140 }) {
  const total = segments.reduce((s, x) => s + x.value, 0);
  let acc = 0;
  const r = size / 2 - 6;
  const cx = size / 2; const cy = size / 2;
  return (
    <svg width={size} height={size}>
      {segments.map((seg, i) => {
        const a0 = (acc / total) * Math.PI * 2 - Math.PI / 2;
        acc += seg.value;
        const a1 = (acc / total) * Math.PI * 2 - Math.PI / 2;
        const x0 = cx + r * Math.cos(a0); const y0 = cy + r * Math.sin(a0);
        const x1 = cx + r * Math.cos(a1); const y1 = cy + r * Math.sin(a1);
        const big = (a1 - a0) > Math.PI ? 1 : 0;
        return (
          <path key={i}
            d={`M ${cx},${cy} L ${x0.toFixed(2)},${y0.toFixed(2)} A ${r},${r} 0 ${big} 1 ${x1.toFixed(2)},${y1.toFixed(2)} Z`}
            fill={seg.color} stroke="var(--bg2)" strokeWidth={1.5}
          />
        );
      })}
      <circle cx={cx} cy={cy} r={size / 4} fill="var(--bg2)" />
    </svg>
  );
}

export function SwarmSimExpanded({ swarm, shockActive, onShockEvent }) {
  const [history, setHistory] = useState([]);
  const lastSwarm = useRef(swarm);

  useEffect(() => {
    if (!swarm) return;
    setHistory(h => {
      const newEntry = {
        timestamp: Date.now(),
        rally: swarm.rally,
        sideways: swarm.sideways,
        dip: swarm.dip,
      };
      return [...h.slice(-9), newEntry];
    });
    lastSwarm.current = swarm;
  }, [swarm?.rally, swarm?.dip]);

  if (!swarm) return null;

  const fearGreed = Math.max(0, Math.min(100, Math.round(50 + (swarm.rally - swarm.dip) / 2 + (swarm.retailBullish - 50) / 4)));
  const fgColor = fearGreed > 70 ? 'var(--green)' : fearGreed > 50 ? 'var(--cyan)' : fearGreed > 30 ? 'var(--amber)' : 'var(--red)';
  const fgLabel = fearGreed > 70 ? 'EXTREME GREED' : fearGreed > 55 ? 'GREED' : fearGreed > 45 ? 'NEUTRAL' : fearGreed > 30 ? 'FEAR' : 'EXTREME FEAR';

  const agentSegments = [
    { label: 'Keiretsu Inst.', value: swarm.keiretsu, color: 'var(--cyan)' },
    { label: 'Foreign HF', value: swarm.foreign, color: 'var(--amber)' },
    { label: 'Retail', value: swarm.retailBullish, color: 'var(--green)' },
    { label: 'HFT Algos', value: swarm.hft, color: 'var(--purple)' },
    { label: 'Trust Pension', value: swarm.pension, color: 'var(--text-dim)' },
  ];

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="blink-dot cyan" />
        <span className="panel-title">MIROFISH — SWARM SIMULATION (FULL VIEW)</span>
        <span style={{ marginLeft: 'auto', fontSize: 8, color: 'var(--text-dim)' }}>
          {swarm.agentCount?.toLocaleString()} agents
        </span>
      </div>
      <div style={{ padding: 14 }}>
        {/* Top: scenario probabilities + Fear/Greed */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 18, marginBottom: 18 }}>
          <div>
            <div style={{ fontSize: 9, color: 'var(--text-dim)', letterSpacing: '0.1em', marginBottom: 8 }}>SCENARIO PROBABILITIES (NEXT 4 HOURS)</div>
            <BigBar label="Rally" value={swarm.rally} color="var(--cyan)" />
            <BigBar label="Sideways" value={swarm.sideways} color="#888" />
            <BigBar label="Dip" value={swarm.dip} color="var(--red)" />

            <div style={{ marginTop: 14, fontSize: 9, color: 'var(--text-dim)', letterSpacing: '0.1em', marginBottom: 8 }}>FEAR / GREED INDEX</div>
            <div style={{ height: 14, background: 'var(--bg3)', borderRadius: 7, overflow: 'hidden', position: 'relative' }}>
              <div style={{ height: '100%', width: '100%', background: 'linear-gradient(to right, #ff4466 0%, #ffaa00 35%, #00d4ff 60%, #00ff88 100%)' }} />
              <div style={{ position: 'absolute', left: `${fearGreed}%`, top: -6, width: 6, height: 26, background: '#fff', boxShadow: '0 0 8px #fff', transform: 'translateX(-50%)' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 11 }}>
              <span style={{ color: 'var(--text-dim)' }}>Fear</span>
              <span style={{ color: fgColor, fontWeight: 700, fontSize: 14 }}>{fearGreed} · {fgLabel}</span>
              <span style={{ color: 'var(--text-dim)' }}>Greed</span>
            </div>
          </div>

          <div>
            <div style={{ fontSize: 9, color: 'var(--text-dim)', letterSpacing: '0.1em', marginBottom: 8, textAlign: 'center' }}>AGENT BEHAVIOR DISTRIBUTION</div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <DonutChart segments={agentSegments} size={150} />
            </div>
            <div style={{ marginTop: 10, fontSize: 9 }}>
              {agentSegments.map(s => (
                <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 0' }}>
                  <span><span style={{ color: s.color, marginRight: 4 }}>■</span>{s.label}</span>
                  <span style={{ color: 'var(--cyan)' }}>{s.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Simulation history */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 9, color: 'var(--text-dim)', letterSpacing: '0.1em', marginBottom: 8 }}>LAST 10 SCENARIO SHIFTS</div>
          {history.length < 2 ? (
            <div style={{ fontSize: 10, color: 'var(--text-dim)', padding: 10 }}>Collecting samples...</div>
          ) : (
            <ScenarioTimeline data={history} />
          )}
        </div>

        {/* Shock button */}
        <button
          className={`shock-btn ${shockActive ? 'active' : ''}`}
          onClick={onShockEvent}
          disabled={shockActive}
          style={{ fontSize: 12 }}
        >
          {shockActive ? '⚡ SHOCK EVENT IN PROGRESS — agents shifting to risk-off' : '⚡ SIMULATE SHOCK EVENT — 30% of agents flip to sell mode'}
        </button>
      </div>
    </div>
  );
}

function BigBar({ label, value, color }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 3 }}>
        <span><span style={{ color, marginRight: 4 }}>■</span>{label}</span>
        <span style={{ color, fontWeight: 700 }}>{value}%</span>
      </div>
      <div style={{ height: 14, background: 'var(--bg3)', borderRadius: 4, overflow: 'hidden', border: '1px solid var(--border)' }}>
        <div style={{ height: '100%', width: `${value}%`, background: color, transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)' }} />
      </div>
    </div>
  );
}

function ScenarioTimeline({ data }) {
  const w = 400, h = 60;
  const max = 100;
  const xOf = (i) => (i / Math.max(1, data.length - 1)) * w;
  const yOf = (v) => h - (v / max) * h;
  const pathFor = (key, color) => {
    const pts = data.map((d, i) => `${xOf(i)},${yOf(d[key])}`).join(' L');
    return <polyline points={pts.split(' L').join(' ')} fill="none" stroke={color} strokeWidth={1.4} />;
  };
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`}>
      <line x1={0} y1={h} x2={w} y2={h} stroke="var(--border)" strokeWidth={0.5} />
      <polyline points={data.map((d, i) => `${xOf(i)},${yOf(d.rally)}`).join(' ')} fill="none" stroke="var(--cyan)" strokeWidth={1.4} />
      <polyline points={data.map((d, i) => `${xOf(i)},${yOf(d.sideways)}`).join(' ')} fill="none" stroke="#888" strokeWidth={1.4} />
      <polyline points={data.map((d, i) => `${xOf(i)},${yOf(d.dip)}`).join(' ')} fill="none" stroke="var(--red)" strokeWidth={1.4} />
    </svg>
  );
}
