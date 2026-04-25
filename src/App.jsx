import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useSimulation } from './hooks/useSimulation.js';
import { useHashRoute, TABS } from './hooks/useHashRoute.js';
import { useAIRankings } from './hooks/useAIRankings.js';
import { useSectorData } from './hooks/useSectorData.js';
import { useForeignFlow } from './hooks/useForeignFlow.js';
import { useCircuitBreaker } from './hooks/useCircuitBreaker.js';
import { useEmailDigest } from './hooks/useEmailDigest.js';

import { TopNav } from './components/TopNav.jsx';
import { TabNav } from './components/TabNav.jsx';
import { StatusBar } from './components/StatusBar.jsx';
import { IndexStrip } from './components/IndexStrip.jsx';
import { NewsModal } from './components/NewsModal.jsx';
import { EmailDigestModal } from './components/EmailDigestModal.jsx';
import { CommandPalette } from './components/CommandPalette.jsx';

import { CockpitTab } from './tabs/CockpitTab.jsx';
import { ResearchTab } from './tabs/ResearchTab.jsx';
import { MacroTab } from './tabs/MacroTab.jsx';
import { NewsTab } from './tabs/NewsTab.jsx';
import { PortfolioTab } from './tabs/PortfolioTab.jsx';
import { DigestTab } from './tabs/DigestTab.jsx';

import { fmtJPY } from './utils/formatters.js';

export default function App() {
  const sim = useSimulation();
  const [route, navigate] = useHashRoute();
  const aiRankings = useAIRankings(sim.stockPrices);
  const sectorData = useSectorData();
  const foreignFlow = useForeignFlow();
  const circuit = useCircuitBreaker();
  const digest = useEmailDigest();

  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [watchlistMode, setWatchlistMode] = useState('ALL');

  // Build AI signals lookup map for badges
  const aiSignals = useMemo(() => {
    const map = {};
    aiRankings.buyList.forEach((e, i) => { map[e.symbol] = { side: 'BUY', rank: i + 1, confidence: e.confidence }; });
    aiRankings.sellList.forEach((e, i) => { if (!map[e.symbol]) map[e.symbol] = { side: 'SELL', rank: i + 1, confidence: e.confidence }; });
    return map;
  }, [aiRankings.buyList, aiRankings.sellList]);

  // Number key tab navigation (1-6) + Cmd+K
  useEffect(() => {
    const handler = (e) => {
      // Skip if user is typing in input/textarea/select
      const tag = e.target?.tagName;
      const inField = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen(o => !o);
        return;
      }
      if (inField) return;
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= TABS.length) {
        e.preventDefault();
        navigate(TABS[n - 1].slug);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [navigate]);

  // Audio bell on circuit breaker events
  const lastCircuitId = useRef(0);
  useEffect(() => {
    if (!audioEnabled) return;
    if (circuit.events.length === 0) return;
    const top = circuit.events[0];
    if (top.id <= lastCircuitId.current) return;
    lastCircuitId.current = top.id;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = top.direction === 'UP' ? 800 : 400;
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.5);
    } catch {}
  }, [circuit.events, audioEnabled]);

  const renderTab = () => {
    switch (route) {
      case '/cockpit':   return <CockpitTab sim={sim} aiSignals={aiSignals} circuitEvents={circuit.events} watchlistMode={watchlistMode} navigate={navigate} />;
      case '/research':  return <ResearchTab sim={sim} aiRankings={aiRankings} />;
      case '/macro':     return <MacroTab sectors={sectorData.sectors} foreignFlow={foreignFlow} onSectorClick={() => {}} />;
      case '/news':      return <NewsTab news={sim.newsItems} onOpen={sim.setNewsModal} onTickerClick={(t) => { sim.selectSymbol(t); navigate('/cockpit'); }} onToggleBookmark={sim.toggleBookmark} />;
      case '/portfolio': return <PortfolioTab sim={sim} aiSignals={aiSignals} />;
      case '/digest':    return <DigestTab digest={digest} sim={sim} aiRankings={aiRankings} />;
      default: return <CockpitTab sim={sim} aiSignals={aiSignals} circuitEvents={circuit.events} watchlistMode={watchlistMode} navigate={navigate} />;
    }
  };

  return (
    <div className="terminal-root">
      <TopNav
        activeExchange={sim.activeExchange}
        onExchangeChange={sim.setActiveExchange}
        marketState={sim.marketState}
        onOpenEmail={() => setEmailModalOpen(true)}
        onOpenCmdK={() => setCmdOpen(true)}
        watchlistMode={watchlistMode}
        onWatchlistModeChange={setWatchlistMode}
        audioEnabled={audioEnabled}
        onAudioToggle={() => setAudioEnabled(a => !a)}
      />
      <TabNav route={route} navigate={navigate} />
      <IndexStrip indices={sim.indices} />

      <div className="tab-content">
        {renderTab()}
      </div>

      <StatusBar
        latency={sim.latency}
        agentCount={sim.swarm.agentCount}
        ordersCount={sim.ordersCount}
        sessionStart={sim.sessionStart}
      />

      {sim.newsModal && <NewsModal item={sim.newsModal} onClose={() => sim.setNewsModal(null)} />}

      <EmailDigestModal
        open={emailModalOpen}
        onClose={() => setEmailModalOpen(false)}
        config={digest.config}
        updateConfig={digest.updateConfig}
        sendTest={digest.sendTest}
      />

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        navigate={navigate}
        stocks={sim.stocks}
        onSelectSymbol={sim.selectSymbol}
      />

      {sim.orderFlash && (
        <div className="order-flash">
          <div className="order-flash-title" style={{ color: sim.orderFlash.side === 'BUY' ? '#00ff88' : '#ff4466' }}>
            {sim.orderFlash.side === 'BUY' ? '✓ ORDER FILLED — BUY' : '✓ ORDER FILLED — SELL'}
          </div>
          <div className="order-flash-detail">
            {sim.orderFlash.symbol} × {sim.orderFlash.quantity} sh @ {fmtJPY(sim.orderFlash.price)}
          </div>
        </div>
      )}
    </div>
  );
}
