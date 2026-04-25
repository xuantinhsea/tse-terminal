import React, { useEffect, useState } from 'react';

function Toggle({ on, onChange }) {
  return <div className={`digest-toggle ${on ? 'on' : ''}`} onClick={onChange} />;
}

export function EmailDigestModal({ open, onClose, config, updateConfig, sendTest }) {
  const [confirmation, setConfirmation] = useState('');

  useEffect(() => {
    if (!open) return;
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, onClose]);

  if (!open) return null;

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
    if (!config.email) { setConfirmation('Please enter an email address first.'); return; }
    sendTest();
    setConfirmation(`Test report queued for delivery to ${config.email}`);
    setTimeout(() => setConfirmation(''), 4000);
  };

  const handleSave = () => {
    setConfirmation(`Reports scheduled · Morning 07:00 JST & Midday 12:00 JST · first delivery tomorrow`);
    setTimeout(() => setConfirmation(''), 5000);
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" style={{ maxWidth: 720, maxHeight: '88vh' }}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="modal-source">✉ SCHEDULED MARKET INTELLIGENCE REPORTS</span>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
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
                <label className="digest-input-label">SUBSCRIPTION LABEL</label>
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

          {/* Morning briefing */}
          <div className="digest-section-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="digest-section-title">MORNING BRIEFING — 07:00 JST</div>
              <Toggle on={config.morning.enabled} onChange={() => update('morning.enabled', !config.morning.enabled)} />
            </div>
            <div style={{ fontSize: 9, color: 'var(--text-dim)', marginBottom: 8 }}>Delivered before market open. Includes overnight US/EU recap, AI buy/sell lists, IPO calendar.</div>
            {Object.entries(config.morning.sections).map(([key, value]) => (
              <div key={key} className="digest-toggle-row" style={{ opacity: config.morning.enabled ? 1 : 0.4 }}>
                <label>{
                  ({
                    overnightRecap: 'Overnight US/EU market recap (Dow, S&P, Nasdaq, DAX, FTSE, Crude, Gold)',
                    asiaPreMarket: 'Asia-Pacific pre-market outlook (Nikkei futures, USD/JPY, JGB)',
                    japanNews: 'Top Japan business news (5 headlines)',
                    bojPolicy: 'BOJ & government policy updates',
                    ipoCalendar: 'TSE IPO calendar (this-week listings)',
                    buyList: 'AI BUY LIST (20 TSE stocks across 4 horizons)',
                    sellList: 'AI SELL LIST (20 TSE stocks across 4 horizons)',
                    economicData: 'Key economic data releases today',
                    earningsToday: 'Earnings reports due today',
                  }[key]) || key
                }</label>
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
            <div style={{ fontSize: 9, color: 'var(--text-dim)', marginBottom: 8 }}>Sent during the lunch break. Morning session recap, gainers/losers, foreign flow update.</div>
            {Object.entries(config.midday.sections).map(([key, value]) => (
              <div key={key} className="digest-toggle-row" style={{ opacity: config.midday.enabled ? 1 : 0.4 }}>
                <label>{
                  ({
                    morningRecap: 'Morning session recap (09:00–11:30 performance)',
                    indexSnapshot: 'Nikkei 225 & TOPIX current levels + morning range',
                    gainersLosers: 'Top 5 gainers and top 5 losers of the morning',
                    breakingNews: 'Breaking Japan news (last 4 hours)',
                    sectorPerf: 'Sector performance summary (morning session)',
                    foreignFlow: 'Foreign investor flow update (morning estimate)',
                    aiSignalChanges: 'Updated AI BUY / SELL signal changes since morning',
                    afternoonOutlook: 'AI scenario probability for afternoon (Rally / Sideways / Dip)',
                  }[key]) || key
                }</label>
                <Toggle on={value} onChange={() => update(`midday.sections.${key}`, !value)} />
              </div>
            ))}
          </div>

          {/* Confirmation message */}
          {confirmation && (
            <div style={{
              padding: 10, marginBottom: 10, fontSize: 10,
              background: 'rgba(0,255,136,0.12)', border: '1px solid var(--green)',
              color: 'var(--green)', borderRadius: 3, letterSpacing: '0.04em',
            }}>
              ✓ {confirmation}
            </div>
          )}

          {/* Actions */}
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button className="digest-cta-btn secondary" onClick={handleSendTest}>SEND TEST EMAIL</button>
            <button className="digest-cta-btn" onClick={handleSave}>SAVE & SCHEDULE</button>
          </div>
        </div>
      </div>
    </div>
  );
}
