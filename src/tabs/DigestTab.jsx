import React, { useState } from 'react';
import { EmailReportPreview } from '../components/EmailReportPreview.jsx';

function Toggle({ on, onChange }) {
  return <div className={`digest-toggle ${on ? 'on' : ''}`} onClick={onChange} />;
}

export function DigestTab({ digest, sim, aiRankings }) {
  const { config, updateConfig, history, sendTest } = digest;
  const [previewType, setPreviewType] = useState('MORNING');
  const [confirmation, setConfirmation] = useState('');
  const [expanded, setExpanded] = useState(null);

  const update = (path, value) => {
    updateConfig(c => {
      const next = JSON.parse(JSON.stringify(c));
      const keys = path.split('.');
      let ref = next;
      for (let i = 0; i < keys.length - 1; i++) ref = ref[keys[i]];
      ref[keys[keys.length - 1]] = value;
      return next;
    });
  };

  const handleSendTest = () => {
    if (!config.email) { setConfirmation('Please enter an email address first.'); setTimeout(() => setConfirmation(''), 4000); return; }
    sendTest();
    setConfirmation(`Test report queued for delivery to ${config.email}`);
    setTimeout(() => setConfirmation(''), 4000);
  };

  const handleSave = () => {
    setConfirmation('Reports scheduled · Morning 07:00 JST & Midday 12:00 JST · first delivery tomorrow');
    setTimeout(() => setConfirmation(''), 5000);
  };

  return (
    <div className="scroll-page">
      <div className="scroll-section">
        <div className="scroll-section-header">
          <span className="scroll-section-icon">✉</span>
          <div>
            <div className="scroll-section-title">Subscription Settings</div>
            <div className="scroll-section-sub">Configure scheduled AI market intelligence reports — saved to local browser storage</div>
          </div>
        </div>

        {/* Email config */}
        <div className="digest-section-card">
          <div className="digest-section-title">CONFIGURATION</div>
          <div className="digest-form-grid">
            <div>
              <label className="digest-input-label">EMAIL ADDRESS *</label>
              <input
                className="digest-input" type="email"
                placeholder="you@firm.com"
                value={config.email}
                onChange={e => update('email', e.target.value)}
              />
            </div>
            <div>
              <label className="digest-input-label">SUBSCRIPTION LABEL (OPTIONAL)</label>
              <input
                className="digest-input" type="text"
                placeholder="My personal trading desk"
                value={config.label}
                onChange={e => update('label', e.target.value)}
              />
            </div>
          </div>
          <div style={{ fontSize: 9, color: 'var(--text-dim)', marginTop: 8 }}>
            Timezone (fixed): <span style={{ color: 'var(--cyan)' }}>JST · UTC+9</span>
          </div>
        </div>

        {/* Morning */}
        <div className="digest-section-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="digest-section-title">MORNING BRIEFING — 07:00 JST</div>
            <Toggle on={config.morning.enabled} onChange={() => update('morning.enabled', !config.morning.enabled)} />
          </div>
          <div style={{ fontSize: 9, color: 'var(--text-dim)', marginBottom: 10 }}>Delivered before market open. Includes overnight US/EU recap, AI buy/sell lists, IPO calendar.</div>
          {Object.entries(config.morning.sections).map(([key, value]) => (
            <div key={key} className="digest-toggle-row" style={{ opacity: config.morning.enabled ? 1 : 0.4 }}>
              <label>{({
                overnightRecap: 'Overnight US/EU market recap',
                asiaPreMarket: 'Asia-Pacific pre-market outlook',
                japanNews: 'Top Japan business news (5 headlines)',
                bojPolicy: 'BOJ & government policy updates',
                ipoCalendar: 'TSE IPO calendar (this-week listings)',
                buyList: 'AI BUY LIST (20 TSE stocks across 4 horizons)',
                sellList: 'AI SELL LIST (20 TSE stocks across 4 horizons)',
                economicData: 'Key economic data releases today',
                earningsToday: 'Earnings reports due today',
              }[key]) || key}</label>
              <Toggle on={value} onChange={() => update(`morning.sections.${key}`, !value)} />
            </div>
          ))}
        </div>

        {/* Midday */}
        <div className="digest-section-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="digest-section-title">MIDDAY UPDATE — 12:00 JST</div>
            <Toggle on={config.midday.enabled} onChange={() => update('midday.enabled', !config.midday.enabled)} />
          </div>
          <div style={{ fontSize: 9, color: 'var(--text-dim)', marginBottom: 10 }}>Sent during the lunch break. Morning session recap, gainers/losers, foreign flow update.</div>
          {Object.entries(config.midday.sections).map(([key, value]) => (
            <div key={key} className="digest-toggle-row" style={{ opacity: config.midday.enabled ? 1 : 0.4 }}>
              <label>{({
                morningRecap: 'Morning session recap (09:00–11:30)',
                indexSnapshot: 'Nikkei 225 & TOPIX current levels + morning range',
                gainersLosers: 'Top 5 gainers and top 5 losers of the morning',
                breakingNews: 'Breaking Japan news (last 4 hours)',
                sectorPerf: 'Sector performance summary',
                foreignFlow: 'Foreign investor flow update',
                aiSignalChanges: 'Updated AI BUY / SELL signal changes',
                afternoonOutlook: 'AI scenario probability for afternoon (Rally / Sideways / Dip)',
              }[key]) || key}</label>
              <Toggle on={value} onChange={() => update(`midday.sections.${key}`, !value)} />
            </div>
          ))}
        </div>

        {confirmation && (
          <div style={{
            padding: 10, marginBottom: 10, fontSize: 11,
            background: 'rgba(0,255,136,0.12)', border: '1px solid var(--green)',
            color: 'var(--green)', borderRadius: 3, letterSpacing: '0.04em',
          }}>✓ {confirmation}</div>
        )}

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <button className="digest-cta-btn secondary" onClick={handleSendTest}>SEND TEST EMAIL</button>
          <button className="digest-cta-btn" onClick={handleSave}>SAVE & SCHEDULE</button>
        </div>

        <div style={{ marginTop: 14, fontSize: 9, color: 'var(--text-dim)', textAlign: 'center' }}>
          Backed by simulated scheduling — no real email backend in demo mode. UI/UX presented as if fully functional.
        </div>
      </div>

      {/* Preview */}
      <div className="scroll-section">
        <div className="scroll-section-header">
          <span className="scroll-section-icon">👁</span>
          <div>
            <div className="scroll-section-title">Live Report Preview</div>
            <div className="scroll-section-sub">What your inbox will receive — generated from current simulated data</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
          <button className={`exchange-tab ${previewType === 'MORNING' ? 'active' : ''}`} onClick={() => setPreviewType('MORNING')}>
            MORNING BRIEFING (07:00 JST)
          </button>
          <button className={`exchange-tab ${previewType === 'MIDDAY' ? 'active' : ''}`} onClick={() => setPreviewType('MIDDAY')}>
            MIDDAY UPDATE (12:00 JST)
          </button>
        </div>
        <EmailReportPreview
          type={previewType}
          indices={sim.indices}
          swarm={sim.swarm}
          buyList={aiRankings.buyList}
          sellList={aiRankings.sellList}
        />
      </div>

      {/* Report history */}
      <div className="scroll-section">
        <div className="scroll-section-header">
          <span className="scroll-section-icon">📋</span>
          <div>
            <div className="scroll-section-title">Report History</div>
            <div className="scroll-section-sub">Last 10 dispatched reports — click View to see content inline</div>
          </div>
        </div>
        {history.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 24, color: 'var(--text-dim)', fontSize: 11 }}>
            No reports sent yet. Click "Send Test Email" above to dispatch a preview.
          </div>
        ) : (
          <table className="calendar-table">
            <thead>
              <tr>
                <th>SENT AT (JST)</th>
                <th>TYPE</th>
                <th>RECIPIENT</th>
                <th>SUMMARY</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {history.map(h => (
                <React.Fragment key={h.id}>
                  <tr>
                    <td>{new Date(h.sentAt).toLocaleString('en-GB', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}</td>
                    <td><span className="impact-badge impact-MEDIUM">{h.type}</span></td>
                    <td style={{ color: 'var(--cyan)' }}>{h.to}</td>
                    <td style={{ color: 'var(--text-dim)', fontSize: 10 }}>{h.summary}</td>
                    <td>
                      <button className="btn-icon" onClick={() => setExpanded(expanded === h.id ? null : h.id)}>
                        {expanded === h.id ? 'HIDE' : 'VIEW'}
                      </button>
                    </td>
                  </tr>
                  {expanded === h.id && (
                    <tr>
                      <td colSpan={5} style={{ padding: 14, background: 'var(--bg)', borderBottom: '1px solid var(--border2)' }}>
                        <EmailReportPreview
                          type="MORNING"
                          indices={sim.indices}
                          swarm={sim.swarm}
                          buyList={aiRankings.buyList}
                          sellList={aiRankings.sellList}
                        />
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
