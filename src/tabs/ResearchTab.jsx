import React from 'react';
import { AIRankedLists } from '../components/AIRankedLists.jsx';
import { AIAnalystDeepDive } from '../components/AIAnalystDeepDive.jsx';
import { SwarmSimExpanded } from '../components/SwarmSimExpanded.jsx';
import { MarginTradingTable } from '../components/MarginTradingTable.jsx';

export function ResearchTab({ sim, aiRankings }) {
  return (
    <div className="scroll-page">
      <div className="scroll-section">
        <div className="scroll-section-header">
          <span className="scroll-section-icon">⚡</span>
          <div>
            <div className="scroll-section-title">AI Ranked Signals — Top 10 Buy / Sell</div>
            <div className="scroll-section-sub">Refreshed every 90s · Click any row to load that ticker into the Cockpit</div>
          </div>
        </div>
        <AIRankedLists
          buyList={aiRankings.buyList}
          sellList={aiRankings.sellList}
          lastUpdate={aiRankings.lastUpdate}
          onRefresh={aiRankings.refresh}
          onSelect={sim.selectSymbol}
        />
      </div>

      <div className="scroll-section">
        <div className="scroll-section-header">
          <span className="scroll-section-icon">🔬</span>
          <div>
            <div className="scroll-section-title">AI Analyst Deep Dive</div>
            <div className="scroll-section-sub">Full DEXTER-JP report — fundamentals, DCF, bull/bear, consensus, AI research note</div>
          </div>
        </div>
        <AIAnalystDeepDive
          stocks={sim.stocks}
          selectedSymbol={sim.selectedSymbol}
          stockPrices={sim.stockPrices}
          aiAnalysis={sim.aiAnalysis}
          onSelect={sim.selectSymbol}
        />
      </div>

      <div className="scroll-section">
        <div className="scroll-section-header">
          <span className="scroll-section-icon">🐟</span>
          <div>
            <div className="scroll-section-title">MIROFISH Swarm Simulation</div>
            <div className="scroll-section-sub">Full N-agent simulation — scenario probabilities, agent distribution, scenario history</div>
          </div>
        </div>
        <SwarmSimExpanded
          swarm={sim.swarm}
          shockActive={sim.shockActive}
          onShockEvent={sim.triggerShock}
        />
      </div>

      <div className="scroll-section">
        <div className="scroll-section-header">
          <span className="scroll-section-icon">📊</span>
          <div>
            <div className="scroll-section-title">Margin Trading Ratios — Watchlist</div>
            <div className="scroll-section-sub">Sortable. Squeeze-risk rows highlighted in red.</div>
          </div>
        </div>
        <MarginTradingTable stocks={sim.stocks} />
      </div>
    </div>
  );
}
