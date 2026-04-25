---
## LAYOUT ARCHITECTURE — MULTI-TAB WITH SCROLL

IMPORTANT: Abandon the single fixed-screen layout. 
Redesign the entire application using a 
multi-tab navigation system with scrollable content areas. 
The previous single-screen approach caused critical 
information density problems. 

The new layout must follow these principles:

---

### GLOBAL SHELL STRUCTURE

The app shell has three persistent layers:

1. TOP NAV BAR (fixed, always visible, height ~48px)
   Contains: Logo, Tab Navigation, 
   Market Status Badge, JST Clock, 
   EMAIL DIGEST button, Settings icon

2. MARKET INDEX STRIP (fixed, always visible, height ~32px)
   Sits directly below the Top Nav.
   Horizontally scrolling ticker: 
   Nikkei225, TOPIX, JPX400, REIT Index, 
   USD/JPY, JGB10Y, Crude Oil, Gold
   This strip is ALWAYS visible on all tabs.

3. MAIN CONTENT AREA (scrollable, fills remaining viewport)
   Each tab renders its own scrollable page here.
   No fixed height constraints — content flows naturally.
   Minimum width: 1280px. Optimal: 1600px+.

4. STATUS BAR (fixed at bottom, height ~24px)
   Shows: latency, active agents, session uptime.
   Always visible on all tabs.

---

### TAB NAVIGATION SYSTEM

Design a horizontal tab bar with the following 6 tabs.
Active tab is highlighted with a neon green underline.
Each tab is a fully independent scrollable page.

---

## TAB 1 — TRADING COCKPIT
Slug: /cockpit
Icon: ⚡
Description: Real-time execution view. 
This is the ONLY tab with a dense, 
fixed-layout design similar to the original terminal.
Optimized for active order management.

Layout: 3-column fixed grid (no vertical scroll needed here):

LEFT PANEL (22% width):
- Watchlist (full height, scrollable internally)
- Alert Feed below it (scrollable internally)

CENTER PANEL (52% width, top to bottom):
- Price Chart (fixed height ~320px)
- Order Book (fixed height ~220px)
- Order Entry Strip (fixed height ~60px)

RIGHT PANEL (26% width):
- Open Positions table
- Portfolio Risk Metrics (compact)
- Day P&L summary

This tab intentionally stays compact and 
fits within viewport height to avoid scroll — 
it is the active trading view.

---

## TAB 2 — MARKET RESEARCH
Slug: /research
Icon: 🔬
Description: Deep analysis and AI rankings. 
Fully scrollable, content-rich layout.
This tab is where traders spend time before market open.

Scroll layout (top to bottom):

SECTION 1 — AI RANKED SIGNALS (full width)
  Two-column layout:
  - Left: TOP 20 BUY LIST (full table, all columns visible)
  - Right: TOP 20 SELL LIST (full table, all columns visible)
  Each table row: Rank | Ticker | Company | Price | 
  Confidence Bar | Reason Tag | Horizon | Expected Move | 
  2-line AI summary
  Full table visible with internal scroll if > 20 rows.
  No truncation.

SECTION 2 — AI ANALYST DEEP DIVE (full width)
  Stock selector dropdown at top of section.
  Full expanded AI Analyst report for selected stock:
  - Company overview (3–4 sentences)
  - Financial metrics table: 
    Revenue, Operating Profit, Net Income (3 years)
    PER, PBR, PSR, EV/EBITDA, ROE, Dividend Yield
  - DCF valuation breakdown
  - Bull case / Bear case side by side
  - Analyst consensus breakdown 
    (Strong Buy / Buy / Hold / Sell count + chart)
  - 52-week range position indicator
  - AI-generated 3-paragraph research note

SECTION 3 — SWARM SIMULATION EXPANDED (full width)
  Full-width MIROFISH simulation panel:
  - Large scenario probability display 
    (Rally / Sideways / Dip) with animated bars
  - Agent behavior breakdown chart 
    (donut chart of agent type distribution)
  - Simulation history: last 10 scenario shifts 
    plotted on a timeline
  - SHOCK EVENT button and shock simulation results
  - Fear/Greed gauge (large, visual)

SECTION 4 — MARGIN TRADING RATIOS TABLE (full width)
  Full table of ALL watchlist stocks showing 
  margin buy/sell balance and ratio.
  Sortable columns. 
  Color-code high squeeze risk rows.

---

## TAB 3 — SECTOR & MACRO
Slug: /macro
Icon: 🌐
Description: Macro view, sector rotation, 
foreign flows and global context.
Fully scrollable.

SECTION 1 — SECTOR HEATMAP (full width)
  Large format — no longer cramped.
  Each sector tile: 140px × 80px minimum.
  Show sector name, % change, top mover inside tile.
  Clicking a sector expands an inline 
  sector detail panel showing:
  - Top 5 stocks in sector by market cap
  - Sector 30-day performance sparkline
  - Sector P/E ratio vs market average
  - Key sector news (last 3 headlines)

SECTION 2 — FOREIGN INVESTOR FLOW (full width)
  Large bar chart: last 20 trading days 
  of net foreign buy/sell flow.
  Running totals: week, month, YTD.
  Correlation panel: 
  How foreign flow correlates with 
  Nikkei 225 moves (scatter plot).
  Current sentiment: 
  HEAVY ACCUMULATION / ACCUMULATION / 
  NEUTRAL / DISTRIBUTION / HEAVY DISTRIBUTION

SECTION 3 — GLOBAL MARKET OVERVIEW (full width)
  3-column grid of global indices:
  - Americas: Dow, S&P500, Nasdaq, 
    S&P/TSX, Bovespa
  - Europe: DAX, FTSE100, CAC40, 
    IBEX35, STOXX600
  - Asia-Pacific: Nikkei225, TOPIX, 
    Hang Seng, Shanghai, ASX200, Kospi
  Each shows: value, 1D change%, 
  1W change%, YTD change%
  Color coded. Sparkline for 5-day trend.

SECTION 4 — FX & COMMODITIES (full width)
  FX Panel: USD/JPY, EUR/JPY, GBP/JPY, 
  AUD/JPY, CNY/JPY with mini charts
  Commodities: Crude Oil (WTI/Brent), 
  Gold, Silver, Copper, LNG
  (Commodities strongly affect 
  Japanese industrials and energy stocks)
  JGB Yield Curve: plot 2Y, 5Y, 10Y, 
  20Y, 30Y JGB yields as a curve chart

---

## TAB 4 — NEWS & EVENTS
Slug: /news
Icon: 📰
Description: Full news center and 
upcoming events calendar.
Fully scrollable.

SECTION 1 — NEWS FEED (full width, expanded)
  3-column masonry news layout 
  (not a cramped sidebar list):
  - Column 1: Japan Business News 
    (Nikkei, NHK Business)
  - Column 2: Global Markets News 
    (Bloomberg, Reuters)
  - Column 3: Company-Specific News 
    (TSE-related earnings, M&A, IPO)
  
  Each news card shows:
  - Source logo + timestamp
  - Full headline (no truncation)
  - 3-line summary
  - Sentiment badge: BULLISH / BEARISH / NEUTRAL
  - Category tag: BOJ/POLICY | EARNINGS | M&A | 
    IPO | MACRO | FX | TECH | ENERGY
  - Related ticker badges (clickable)
  
  Filter bar at top: 
  ALL | JAPAN | GLOBAL | EARNINGS | 
  M&A | IPO | BOJ | BREAKING

SECTION 2 — ECONOMIC CALENDAR (full width)
  Full 14-day calendar grid view 
  showing upcoming data releases:
  - Japan: BOJ meetings, CPI, PPI, 
    GDP, Tankan survey, trade balance, 
    unemployment, retail sales
  - US: FOMC, NFP, CPI, PCE, GDP
  - Global: ECB, China PMI, etc.
  
  Each event shows:
  - Date + Time (JST)
  - Event name
  - Previous value
  - Consensus forecast
  - Actual value (if released)
  - Impact level: HIGH / MEDIUM / LOW 
    (color coded red/amber/gray)
  - Market impact note (1 sentence)

SECTION 3 — IPO CALENDAR (full width)
  Full IPO listing table for 
  upcoming and recent TSE listings:
  Columns: Listing Date | Ticker | Company Name | 
  Sector | Offering Price | Price Range | 
  Shares Offered | Total Raise ¥B | 
  Underwriter | AI Outlook
  
  Sub-sections:
  - THIS WEEK IPOs (highlighted in amber)
  - NEXT MONTH IPOs
  - RECENTLY LISTED (last 30 days) 
    with post-listing performance %
  
  Each row expandable to show: 
  full business description (3 sentences),
  AI assessment: AVOID / WATCH / PARTICIPATE,
  comparable company valuation analysis

SECTION 4 — EARNINGS CALENDAR (full width)
  30-day earnings release calendar:
  Visual calendar grid view (month view)
  Each day shows ticker badges of 
  companies reporting that day.
  Hovering a ticker shows: 
  EPS consensus, revenue consensus, 
  expected stock move %, historical 
  beat/miss rate.
  
  Below calendar: 
  full table sorted by date with 
  same fields plus AI earnings preview 
  (1 paragraph per company)

---

## TAB 5 — PORTFOLIO
Slug: /portfolio
Icon: 💼
Description: Full portfolio management view.
Fully scrollable.

SECTION 1 — POSITIONS TABLE (full width)
  Expanded positions view with all columns:
  Ticker | Company | Sector | 
  Entry Price | Current Price | 
  Shares | Market Value ¥ | 
  Unrealized P&L ¥ | Unrealized P&L % | 
  Day Change ¥ | Day Change % | 
  AI Signal | Recommended Action
  
  Summary row at bottom: 
  Total Value | Total P&L | Day P&L
  Export to CSV button.

SECTION 2 — PORTFOLIO ANALYTICS (full width)
  2-column layout:
  - Left: Portfolio Risk Metrics
    (Beta, Sharpe, Sortino, Max Drawdown, 
     VaR 95%, Expected Shortfall)
  - Right: Sector Allocation pie chart 
    + target allocation comparison

  Full-width P&L history chart: 
  Portfolio value over time (line chart)
  with Nikkei 225 as benchmark overlay.

SECTION 3 — TRADE HISTORY (full width)
  Complete order history table:
  Date | Time | Ticker | Side | 
  Quantity | Price | Total ¥ | 
  Status | P&L (for closed trades)
  Filterable by date range and ticker.

---

## TAB 6 — EMAIL DIGEST SETTINGS
Slug: /digest
Icon: ✉️
Description: Configure and preview 
scheduled AI market reports.
Fully scrollable.

SECTION 1 — SUBSCRIPTION SETTINGS
  Clean form layout (not a modal):
  - Email address
  - Report preferences panel 
    (all toggles from previous specification)
  - Schedule confirmation display

SECTION 2 — REPORT PREVIEW
  Full-page live preview of what the 
  morning email report will look like.
  Rendered as styled HTML preview 
  within the page (iframe or div).
  "SEND TEST EMAIL" button.
  Shows actual generated content with 
  current simulated data.

SECTION 3 — REPORT HISTORY
  List of last 10 simulated reports sent:
  Date | Type (Morning/Midday) | 
  Summary | View button
  Clicking View shows full report content 
  inline.

---

### NAVIGATION BEHAVIOR

- Tab state persists on page refresh 
  (URL-based routing: /#/cockpit, /#/research, etc.)
- Each tab remembers its scroll position 
  when switching between tabs
- The currently selected stock in the Watchlist 
  (from Cockpit tab) propagates to 
  Research tab panels automatically
- Deep-linking: clicking a ticker anywhere 
  in the app navigates to Research tab 
  with that ticker pre-selected
- Mobile responsive: on screens < 1024px, 
  tabs collapse to a hamburger menu,
  columns stack vertically

---

### SCROLL & PERFORMANCE

- Use virtual scrolling for tables 
  with > 50 rows
- Lazy-load tab content: 
  only render a tab's components 
  when it is first visited
- Simulation intervals continue 
  running in background across all tabs
- News feed and alerts update 
  regardless of active tab
- Add a scroll-to-top button 
  on all scrollable tabs

---

### VISUAL CONSISTENCY

Maintain the dark terminal aesthetic across all tabs:
- Black background (#0a0a0a) throughout
- Monospace font (JetBrains Mono) for data
- Sans-serif (Inter or system-ui) for 
  reading-heavy sections like news
- Neon accent colors: 
  Green #00ff88 | Cyan #00d4ff | 
  Amber #ffaa00 | Red #ff4466
- Section headers: 
  thin 1px neon-colored top border 
  + all-caps label + subtle icon
- Cards and panels: 
  #111 background, 1px #222 border, 
  8px border radius
- Tables: alternating #0a0a0a / #0f0f0f 
  row colors, no heavy grid lines
  
  Visual Summary of the New Architecture
┌─────────────────────────────────────────────────────┐
│  TOP NAV: Logo | Tabs [1-6] | Status | Clock | ✉️   │ ← Fixed
├─────────────────────────────────────────────────────┤
│  INDEX STRIP: Nikkei | TOPIX | USD/JPY | JGB | ...  │ ← Fixed
├─────────────────────────────────────────────────────┤
│                                                     │
│     ACTIVE TAB CONTENT (scrollable freely)          │
│                                                     │
│  Tab 1: Cockpit     → Dense 3-col, no scroll        │
│  Tab 2: Research    → AI lists + deep analysis      │
│  Tab 3: Sector/Macro→ Heatmap + flows + global      │
│  Tab 4: News/Events → Cards + calendars + IPO       │
│  Tab 5: Portfolio   → Positions + analytics         │
│  Tab 6: Digest      → Email config + preview        │
│                                                     │
├─────────────────────────────────────────────────────┤
│  STATUS BAR: Latency | Agents | Uptime              │ ← Fixed
└─────────────────────────────────────────────────────┘

You are building a revised and enhanced version of an existing 
Tokyo Stock Exchange (TSE) Financial Research & Simulation Terminal. 
A working version already exists with the following components:
TopNav, StatusBar, IndexStrip, Watchlist, AlertFeed, PriceChart, 
OrderBook, AIAnalyst, SwarmSim, OrderEntry, Positions, NewsFeed, 
and NewsModal.

This prompt describes all NEW features to add and MODIFICATIONS to 
existing components. All UI text must be in English only. 
Remove all bilingual Japanese labels from the interface.

---

## MODIFICATION 1 — LANGUAGE
Change all UI text, labels, buttons, panel headers, 
and data fields to English only.
Remove all Japanese characters from the interface.
Keep only stock ticker codes in TSE 4-digit format (e.g., 7203, 6758).
Time zone label: JST (Japan Standard Time, UTC+9).

---

## NEW PANEL A — AI RANKED BUY / SELL LISTS
(Replace or expand the existing AIAnalyst panel)

Add two side-by-side ranked lists below the Order Book:

### TOP 10 BUY LIST (Left Side)
Header: "AI BUY SIGNALS — TOP 10" with a green upward arrow icon
Each row shows:
- Rank number (#1 to #10)
- Stock ticker + short company name
- Current price in ¥
- AI Confidence Score (0–100%) shown as a small horizontal bar
- Primary reason tag (one of): 
  MOMENTUM | UNDERVALUED | BREAKOUT | EARNINGS_BEAT | 
  OVERSOLD_BOUNCE | FOREIGN_INFLOW | CATALYST
- Time horizon tag: SHORT (days) | SWING (weeks) | POSITION (months)
- Expected upside % (e.g., +8.4%)

Color: entire row has a subtle green left border.
Sort by AI confidence score descending.
Refresh every 90 seconds with smooth row transition animation.

### TOP 10 SELL LIST (Right Side)
Header: "AI SELL SIGNALS — TOP 10" with a red downward arrow icon
Each row shows:
- Rank number (#1 to #10)
- Stock ticker + short company name  
- Current price in ¥
- AI Confidence Score (0–100%) as a horizontal bar
- Primary reason tag (one of):
  OVERBOUGHT | DETERIORATING_MARGINS | BREAKDOWN | 
  EARNINGS_MISS | DISTRIBUTION | FOREIGN_OUTFLOW | CATALYST_FADE
- Time horizon tag: SHORT | SWING | POSITION
- Expected downside % (e.g., -6.2%)

Color: entire row has a subtle red left border.
Sort by AI confidence score descending.
Refresh every 90 seconds.

Both lists are clickable — clicking any row loads 
that stock into the main Price Chart and Order Book panels.
Add a "REFRESH LISTS" button that manually triggers re-ranking.

---

## NEW PANEL B — SECTOR ROTATION HEATMAP
(Add as a new collapsible panel below the Index Strip)

Display a grid heatmap of TSE's 33 industry sectors:
- Each sector shown as a colored rectangle with sector name + % change
- Color scale: dark red (−3%+) → neutral gray (0%) → bright green (+3%+)
- Size of rectangle proportional to total sector market cap
- Sectors include: Fishery, Mining, Construction, Foods, Textiles, 
  Chemicals, Pharmaceuticals, Petroleum, Rubber, Glass, 
  Steel, Nonferrous Metals, Machinery, Electrical Equipment, 
  Transportation Equipment, Precision Instruments, 
  Other Products, Electric Power, Gas, Land Transport, 
  Sea Transport, Air Transport, Warehousing, 
  Information & Communication, Wholesale Trade, 
  Retail Trade, Banks, Securities, Insurance, 
  Real Estate, Services
- Hovering a sector shows: top 3 movers within that sector
- Clicking a sector filters the Watchlist to show only stocks in that sector
- Panel is collapsible with a toggle button to save screen space
- Updates every 30 seconds

---

## NEW PANEL C — FOREIGN INVESTOR FLOW TRACKER
(Add to the Right Column, below Open Positions)

Header: "FOREIGN INVESTOR FLOW"
Show net daily buy/sell flow from foreign institutional investors:
- Net buy/sell value in ¥B per day (last 10 trading days)
- Display as a small bar chart: green bars above zero line = net buying, 
  red bars = net selling
- Current day running total: "Today: +¥234.5B NET BUY" or 
  "Today: -¥89.2B NET SELL"
- 5-day rolling trend label: ACCUMULATING | DISTRIBUTING | NEUTRAL
- Impact indicator for Nikkei 225 correlation (high/medium/low)
- Note: Foreign investors account for ~70% of TSE daily volume, 
  this panel is a primary directional indicator
Updates every 60 seconds with simulated realistic flow data.

---

## NEW PANEL D — MARGIN TRADING RATIO (SHINYO BAIBAI)
(Add as a compact panel in the Right Column)

Header: "MARGIN TRADING RATIO"
For the currently selected stock, show:
- Margin Buy Balance (信用買い残): X million shares
- Margin Sell Balance (信用売り残): X million shares  
- Margin Ratio (倍率): X.XX (buy balance / sell balance)
  - Ratio > 5: HIGH SQUEEZE RISK (highlight amber)
  - Ratio 2–5: NEUTRAL (gray)
  - Ratio < 1: SHORT HEAVY (highlight cyan, potential short squeeze)
- Week-over-week change in ratio
- Small sparkline of ratio over 8 weeks
- Alert badge if ratio crosses key thresholds

This is a critical TSE-specific metric — include a 
tooltip explaining: "Ratios above 5x indicate crowded long 
positions; sharp drops can trigger forced liquidations"

---

## NEW PANEL E — EARNINGS CALENDAR
(Add as a collapsible widget in the Left Column, 
below the Alert Feed)

Header: "EARNINGS CALENDAR — 決算"
Show upcoming TSE earnings releases for next 14 days:
Columns: Date | Ticker | Company | Period | Consensus EPS | 
  Days Until | Expected Move %

Color code:
- Today: bright yellow highlight
- This week: light amber
- Next week: dim gray

For each stock that has already reported this season, show:
- Actual vs Expected EPS: BEAT +X% | MISS -X% | IN-LINE
- Post-earnings stock reaction: +X% or -X%

Sort by days until release ascending.
Clicking a row loads that stock into the main chart.
Updates every 5 minutes.

---

## NEW PANEL F — CIRCUIT BREAKER & SPECIAL QUOTE ALERTS
(Add as priority alerts at the top of the Alert Feed)

TSE uses a unique price limit and special quote system.
Add real-time monitoring for:

CIRCUIT BREAKER ALERTS:
- Price hitting upper limit (ストップ高): 
  "[Ticker] HIT UPPER LIMIT — STOP HIGH" with flashing green badge
- Price hitting lower limit (ストップ安): 
  "[Ticker] HIT LOWER LIMIT — STOP LOW" with flashing red badge
- Special quote (特別気配): unexecuted order imbalance warning

VOLATILITY HALT ALERTS:
- "TRADING HALT — [Ticker] — Circuit breaker triggered"
- Show expected resume time and halt reason

TSE DAILY PRICE LIMITS (simulate correctly):
- For stocks ¥1,000–¥1,500: ±300 limit
- For stocks ¥3,000–¥5,000: ±700 limit  
- For stocks ¥10,000–¥15,000: ±2,000 limit
These alerts appear at the top of the Alert Feed 
with highest priority, in bold with border flash.

---

## NEW FEATURE G — SCHEDULED EMAIL DIGEST SYSTEM
(Add a settings/preferences modal accessible from the Top Nav)

Implement a complete email digest subscription system:
Add an envelope icon button in the Top Nav labeled "EMAIL DIGEST"
Clicking opens a modal with the following settings:

### EMAIL CONFIGURATION MODAL

Title: "Scheduled Market Intelligence Reports"

Fields:
- Email address input (required)
- Name / subscription label (optional)
- Timezone confirmation: JST (UTC+9) fixed
- Subscription toggle switches for each report type

### REPORT 1 — MORNING MARKET BRIEFING (07:00 JST)
Toggle: ON/OFF
Label: "Morning Briefing — 07:00 JST (before market open)"
Content sections (each with its own toggle):
  ☑ Overnight US/EU market recap 
    (Dow, S&P 500, Nasdaq, DAX, FTSE, crude oil, gold)
  ☑ Asia-Pacific pre-market outlook 
    (Nikkei futures, USD/JPY, 10Y JGB yield)
  ☑ Top Japan business news (5 headlines with 2-line summaries)
  ☑ BOJ & government policy updates
  ☑ TSE IPO calendar: upcoming listings this week, 
    ticker / company name / listing date / offering price / 
    sector / underwriter / brief business description
  ☑ AI BUY LIST — 20 TSE stocks to consider 
    (see format below)
  ☑ AI SELL LIST — 20 TSE stocks to consider exiting 
    (see format below)
  ☑ Key economic data releases today 
    (Japan CPI, BOJ minutes, trade balance, etc.)
  ☑ Earnings reports due today

### REPORT 2 — MIDDAY UPDATE (12:00 JST)
Toggle: ON/OFF
Label: "Midday Update — 12:00 JST (during lunch break)"
Content sections:
  ☑ Morning session recap (9:00–11:30 performance)
  ☑ Nikkei 225 & TOPIX current levels + morning range
  ☑ Top 5 gainers and top 5 losers of the morning session
  ☑ Breaking Japan news (last 4 hours)
  ☑ Sector performance summary (morning session)
  ☑ Foreign investor flow update (morning estimate)
  ☑ Updated AI BUY / SELL signal changes since morning
  ☑ Afternoon session outlook: AI scenario probability 
    (Rally / Sideways / Dip) for afternoon

### AI STOCK LIST FORMAT (used in both email reports)

#### AI BUY LIST — 20 TSE STOCKS TO CONSIDER
Divide into 4 time horizon categories, 5 stocks each:

**SHORTER TERM (1–5 days)**
For each stock:
- Ticker + Company Name + Sector
- Current Price: ¥X,XXX
- Target Price: ¥X,XXX (+X.X%)
- Stop Loss: ¥X,XXX (−X.X%)
- AI Confidence: XX%
- Key Catalyst: [one sentence]
- Technical Setup: [one sentence, e.g., "Breaking above 
  25-day MA on rising volume"]
- Risk Factor: [one sentence]

**SHORT TERM (1–4 weeks)**
Same format as above, 5 stocks

**LONG TERM (1–6 months)**
Same format, plus:
- Fundamental thesis: [2-3 sentences on valuation, 
  earnings growth, sector tailwinds]
- PER vs sector average
- Dividend yield if applicable

**LONGER TERM (6–24 months)**
Same format as long term, plus:
- Structural growth thesis
- Key risks to the thesis
- Entry strategy: [e.g., "Accumulate on dips below ¥X,XXX"]

#### AI SELL LIST — 20 TSE STOCKS TO AVOID / EXIT
Same 4-category structure:
- SHORTER TERM SELLS (1–5 days)
- SHORT TERM SELLS (1–4 weeks)  
- LONG TERM EXIT CANDIDATES (1–6 months)
- LONGER TERM STRUCTURAL SELLS (6–24 months)

For each stock include:
- Ticker + Company Name + Sector
- Current Price: ¥X,XXX
- Price Target (downside): ¥X,XXX (−X.X%)
- AI Confidence: XX%
- Reason for sell rating (choose primary):
  EARNINGS DETERIORATION | SECTOR HEADWINDS | 
  VALUATION STRETCHED | TECHNICAL BREAKDOWN | 
  FOREIGN OUTFLOW | BALANCE SHEET CONCERN | 
  MANAGEMENT RISK | REGULATORY RISK
- Short analytical report: 3–4 sentences explaining 
  the bear case with specific data points
- What would change the view (bull case trigger)

### EMAIL TEMPLATE DESIGN
- Clean HTML email, professional financial newsletter style
- Dark header banner with "TSE INTELLIGENCE — [DATE] JST"
- Each section clearly separated with headers
- All prices formatted with ¥ and comma separators
- Positive numbers in green, negative in red
- Footer: unsubscribe link, timestamp, data disclaimer

### SEND TEST EMAIL button
Sends an immediate preview of the morning report 
to the entered email address.

Save subscription settings to localStorage.
Show confirmation: "Reports scheduled: Morning 07:00 JST 
& Midday 12:00 JST — first delivery tomorrow"

---

## MODIFICATIONS TO EXISTING COMPONENTS

### WATCHLIST (existing)
- Remove all Japanese text labels
- Add a "Reason" micro-tag next to each stock when it appears 
  in the AI Buy or Sell list (e.g., green "BUY #3" or red "SELL #7" badge)
- Add column: "AI Signal" showing BUY/SELL/NEUTRAL icon

### ALERT FEED (existing)
- Change all alerts to English only
- Add new alert type: CIRCUIT_BREAKER (bright white flashing border)
- Add new alert type: EARNINGS_SURPRISE (purple dot)
- Add new alert type: FOREIGN_FLOW (teal dot — "Heavy foreign buying: 7203")
- Add new alert type: IPO_ALERT (gold dot — "IPO Today: [Company] listed")

### NEWS FEED (existing)
- Change all text to English only
- Add source filter buttons: ALL | NIKKEI | BLOOMBERG | REUTERS | 
  NHK | WSJ | FT (Financial Times) | CNBC
- Add news category tags: 
  BOJ/POLICY | EARNINGS | M&A | IPO | MACRO | FX | 
  COMMODITIES | TECH | AUTOMOTIVE | BANKS
- Clicking a tag filters the feed to that category
- Add a "BREAKING" badge for news items under 5 minutes old
- Add a bookmarking feature (star icon) to save news items

### AI ANALYST PANEL (existing)
- Change all labels to English only
- Expand consensus section to show: 
  Strong Buy / Buy / Hold / Sell / Strong Sell 
  with count of analyst ratings (e.g., "8 Strong Buy, 3 Buy, 2 Hold")
- Add 52-week high/low with current price position indicator 
  (percentage from 52W high / 52W low)
- Add a "COMPARE" button that shows 
  2 stocks' metrics side by side

### SWARM SIMULATION (existing)
- Rename agent profiles to English:
  Keiretsu Institutions | Foreign Hedge Funds | 
  Retail Investors | HFT Algorithms | Trust Bank Pensions
- Add a "SHOCK EVENT" button that simulates a market shock 
  (sudden 30% of agents switch to sell mode) and shows 
  how probabilities shift in real time
- Add a sentiment gauge (0–100) showing overall 
  market fear/greed level

### TOP NAV (existing)
- Add "EMAIL DIGEST" button (envelope icon) — opens the modal above
- Add "HEATMAP" toggle button — shows/hides the Sector Heatmap panel
- Add "WATCHLIST MODE" toggle: 
  show ALL stocks or BUY SIGNALS ONLY or SELL SIGNALS ONLY
- All existing exchange tab labels to English:
  TSE PRIME | TSE STANDARD | TSE GROWTH | OSE | CRYPTO

### ORDER ENTRY (existing)
- Add "AI SUGGEST" button next to the BUY button: 
  when clicked, auto-fills quantity based on 
  AI-recommended position sizing 
  (2% of available capital at current price)
- Add risk/reward preview: 
  "If target hit: +¥X,XXX profit | If stop hit: -¥X,XXX loss | 
  R:R ratio 2.4:1"

---

## PORTFOLIO RISK METRICS PANEL
(New compact panel below Open Positions)

Header: "PORTFOLIO RISK METRICS"
Show:
- Portfolio Beta vs Nikkei 225
- Portfolio Sharpe Ratio (annualized)
- Max Drawdown (current month): −X.X%
- Value at Risk (95% 1-day VaR): −¥X,XXX
- Sector concentration: pie chart showing 
  % allocation by TSE sector
- Largest single position as % of portfolio
- Correlation to USD/JPY (FX exposure indicator)
Updates every 60 seconds.

---

## TECHNICAL NOTES

- All UI in English only
- Maintain existing simulation intervals 
  (prices 2s, order book 2s, indices 3s, swarm 5s)
- Email digest uses a mock scheduled task system 
  (simulated — no real email backend required for demo, 
  but build the UI/UX as if fully functional, 
  showing "Email queued for 07:00 JST" confirmation)
- New panels should be collapsible to maintain 
  screen real estate on smaller displays
- The AI Buy/Sell lists should generate 
  realistic simulated data with varied tickers, 
  reasons, and metrics — never show duplicate stocks 
  in both buy and sell lists simultaneously
- All new components follow the existing dark terminal 
  aesthetic: black background, monospace font, 
  neon green/cyan/red/amber color scheme
- Maintain existing component architecture in src/components/
- Add new data files: src/data/ipos.js, 
  src/data/sectors.js, src/data/emailTemplates.js
- Add new hooks: useEmailDigest.js, useSectorData.js, 
  useAIRankings.js