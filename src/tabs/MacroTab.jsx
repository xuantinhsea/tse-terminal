import React from 'react';
import { SectorHeatmap } from '../components/SectorHeatmap.jsx';
import { ForeignFlowTracker } from '../components/ForeignFlowTracker.jsx';
import { GlobalMarketOverview } from '../components/GlobalMarketOverview.jsx';
import { FXCommodities } from '../components/FXCommodities.jsx';

export function MacroTab({ sectors, foreignFlow, onSectorClick }) {
  return (
    <div className="scroll-page">
      <div className="scroll-section">
        <div className="scroll-section-header">
          <span className="scroll-section-icon">🌐</span>
          <div>
            <div className="scroll-section-title">Sector Rotation Heatmap</div>
            <div className="scroll-section-sub">TSE 33 industry classification · Updates every 30s</div>
          </div>
        </div>
        <SectorHeatmap sectors={sectors} onSectorClick={onSectorClick} />
      </div>

      <div className="scroll-section">
        <div className="scroll-section-header">
          <span className="scroll-section-icon">🌊</span>
          <div>
            <div className="scroll-section-title">Foreign Investor Flow Tracker</div>
            <div className="scroll-section-sub">Foreign institutional flow drives ~70% of TSE daily volume</div>
          </div>
        </div>
        <ForeignFlowTracker {...foreignFlow} />
      </div>

      <div className="scroll-section">
        <div className="scroll-section-header">
          <span className="scroll-section-icon">🌎</span>
          <div>
            <div className="scroll-section-title">Global Market Overview</div>
            <div className="scroll-section-sub">Americas · Europe · Asia-Pacific</div>
          </div>
        </div>
        <GlobalMarketOverview />
      </div>

      <div className="scroll-section">
        <div className="scroll-section-header">
          <span className="scroll-section-icon">💱</span>
          <div>
            <div className="scroll-section-title">FX, Commodities & JGB Yield Curve</div>
            <div className="scroll-section-sub">Cross-asset context for Japanese equity flows</div>
          </div>
        </div>
        <FXCommodities />
      </div>
    </div>
  );
}
