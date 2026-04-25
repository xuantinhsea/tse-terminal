import React from 'react';

function ScenarioBar({ label, pct, color }) {
  return (
    <div className="swarm-scenario-bar">
      <div className="swarm-scenario-label">
        <span><span style={{ color, marginRight: 4 }}>■</span>{label}</span>
        <span className="swarm-scenario-pct" style={{ color }}>{pct}%</span>
      </div>
      <div className="swarm-bar-track">
        <div className="swarm-bar-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

function AgentCard({ name, value, color = 'var(--text-bright)' }) {
  return (
    <div className="swarm-agent-card">
      <div className="swarm-agent-name">{name}</div>
      <div className="swarm-agent-val" style={{ color }}>{value}%</div>
    </div>
  );
}

export function SwarmSim({ swarm, shockActive, onShockEvent }) {
  if (!swarm) return <div className="panel swarm-panel"><div className="panel-header"><span className="panel-title">MIROFISH</span></div></div>;

  // Fear/Greed gauge — composite of dip + retail bullish
  const fearGreed = Math.max(0, Math.min(100,
    Math.round(50 + (swarm.rally - swarm.dip) / 2 + (swarm.retailBullish - 50) / 4)
  ));
  const fgColor = fearGreed > 70 ? 'var(--green)' :
    fearGreed > 50 ? 'var(--cyan)' :
      fearGreed > 30 ? 'var(--amber)' : 'var(--red)';
  const fgLabel = fearGreed > 70 ? 'EXTREME GREED' :
    fearGreed > 55 ? 'GREED' :
      fearGreed > 45 ? 'NEUTRAL' :
        fearGreed > 30 ? 'FEAR' : 'EXTREME FEAR';

  return (
    <div className="panel swarm-panel" style={{ flex: 1 }}>
      <div className="panel-header">
        <div className="blink-dot cyan" />
        <span className="panel-title">MIROFISH</span>
        <span style={{ color: 'var(--cyan-dim)', fontSize: 9 }}>— SWARM SIMULATION</span>
      </div>
      <div className="swarm-scroll">
        <div className="swarm-agent-count">
          <span style={{ color: 'var(--cyan)', fontSize: 14, fontWeight: 700 }}>
            {swarm.agentCount?.toLocaleString('en-US')}
          </span>
          <span> agent simulation running...</span>
        </div>

        <div style={{ marginBottom: 10 }}>
          <div className="ai-section-title">Scenario Probabilities</div>
          <ScenarioBar label="Rally" pct={swarm.rally} color="var(--cyan)" />
          <ScenarioBar label="Sideways" pct={swarm.sideways} color="#666" />
          <ScenarioBar label="Dip" pct={swarm.dip} color="var(--red)" />
        </div>

        <div className="ai-section-title">Fear / Greed Index</div>
        <div style={{ padding: '6px 0' }}>
          <div style={{ height: 8, background: 'var(--bg3)', borderRadius: 4, overflow: 'hidden', position: 'relative' }}>
            <div style={{
              height: '100%', width: '100%',
              background: 'linear-gradient(to right, #ff4466 0%, #ffaa00 35%, #00d4ff 60%, #00ff88 100%)',
            }} />
            <div style={{
              position: 'absolute', left: `${fearGreed}%`, top: -4,
              width: 4, height: 16, background: '#fff', boxShadow: '0 0 6px #fff',
              transform: 'translateX(-50%)',
            }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 9 }}>
            <span style={{ color: 'var(--text-dim)' }}>Fear</span>
            <span style={{ color: fgColor, fontWeight: 700 }}>{fearGreed} · {fgLabel}</span>
            <span style={{ color: 'var(--text-dim)' }}>Greed</span>
          </div>
        </div>

        <div className="ai-section-title">Investor Sentiment</div>
        <div style={{ padding: '4px 0', fontSize: 9, display: 'flex', flexDirection: 'column', gap: 3 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Institutional Accumulation</span>
            <span style={{ color: 'var(--cyan)', fontWeight: 700 }}>{swarm.institutional}%</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Retail Bullish</span>
            <span style={{
              color: swarm.retailBullish > 55 ? 'var(--green)' : swarm.retailBullish < 40 ? 'var(--red)' : 'var(--amber)',
              fontWeight: 700,
            }}>{swarm.retailBullish}%</span>
          </div>
        </div>

        <div className="ai-section-title">Agent Profiles</div>
        <div className="swarm-agents-grid">
          <AgentCard name="Keiretsu Institutions" value={swarm.keiretsu} color="var(--cyan)" />
          <AgentCard name="Foreign Hedge Funds" value={swarm.foreign} color="var(--amber)" />
          <AgentCard name="HFT Algorithms" value={swarm.hft} color="var(--text-dim)" />
          <AgentCard name="Trust Bank Pensions" value={swarm.pension} color="var(--green)" />
        </div>

        <button
          className={`shock-btn ${shockActive ? 'active' : ''}`}
          onClick={onShockEvent}
          disabled={shockActive}
        >
          {shockActive ? '⚡ SHOCK EVENT IN PROGRESS' : '⚡ SIMULATE SHOCK EVENT'}
        </button>
      </div>
    </div>
  );
}
