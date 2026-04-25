import React from 'react';
import { Watchlist } from '../components/Watchlist.jsx';
import { AlertFeed } from '../components/AlertFeed.jsx';
import { PriceChart } from '../components/PriceChart.jsx';
import { OrderBook } from '../components/OrderBook.jsx';
import { OrderEntry } from '../components/OrderEntry.jsx';
import { Positions } from '../components/Positions.jsx';
import { NewsFeed } from '../components/NewsFeed.jsx';
import { AIAnalyst } from '../components/AIAnalyst.jsx';
import { SwarmSim } from '../components/SwarmSim.jsx';

export function CockpitTab({ sim, aiSignals, circuitEvents, watchlistMode, navigate }) {
  const stock = sim.stocks.find(s => s.symbol === sim.selectedSymbol);
  const sp = sim.stockPrices[sim.selectedSymbol];

  const handleAlertClick = (sym) => sim.highlightAlert(sym);

  return (
    <div className="cockpit-grid">
      {/* LEFT */}
      <div className="col-left">
        <Watchlist
          stocks={sim.stocks}
          stockPrices={sim.stockPrices}
          selectedSymbol={sim.selectedSymbol}
          watchlist={sim.watchlist}
          onSelect={sim.selectSymbol}
          onAdd={sim.addToWatchlist}
          onRemove={sim.removeFromWatchlist}
          aiSignals={aiSignals}
          watchlistMode={watchlistMode}
        />
        <AlertFeed alerts={sim.alerts} onAlertClick={handleAlertClick} circuitEvents={circuitEvents} />
      </div>

      {/* CENTER */}
      <div className="col-center">
        <div className="center-main">
          <div className="chart-book-row">
            <PriceChart
              data={sim.priceHistory}
              stock={stock}
              currentPrice={sp?.price}
              change={sp?.change}
              changePct={sp?.changePct}
            />
            <OrderBook orderBook={sim.orderBook} stock={stock} currentPrice={sp?.price} />
          </div>
          <div className="analysis-row">
            <AIAnalyst
              analysis={sim.aiAnalysis}
              stock={stock}
              stockPrice={sp}
              onAction={(side) => sim.placeOrder({
                symbol: sim.selectedSymbol, side,
                quantity: stock?.lotSize || 100,
                price: sp?.price || stock?.basePrice,
                orderType: 'MKT',
              })}
              onCompareClick={() => navigate('/research')}
            />
            <SwarmSim swarm={sim.swarm} shockActive={sim.shockActive} onShockEvent={sim.triggerShock} />
          </div>
        </div>
        <OrderEntry
          stocks={sim.stocks}
          stockPrices={sim.stockPrices}
          selectedSymbol={sim.selectedSymbol}
          onOrder={sim.placeOrder}
          cashBalance={sim.cashBalance}
          onSymbolChange={sim.selectSymbol}
        />
      </div>

      {/* RIGHT */}
      <div className="col-right">
        <Positions positions={sim.positions} stockPrices={sim.stockPrices} />
        <NewsFeed
          news={sim.newsItems.slice(0, 12)}
          onHeadlineClick={sim.setNewsModal}
          onTickerClick={sim.selectSymbol}
          onToggleBookmark={sim.toggleBookmark}
        />
      </div>
    </div>
  );
}
