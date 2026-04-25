Build a full-stack real-time financial research and simulation terminal for the 
Tokyo Stock Exchange (TSE) and Japanese financial markets. 
The app should feel like a professional Bloomberg-grade terminal 
with a dark cyberpunk aesthetic, combining live market data visualization, 
AI-powered financial analysis, and multi-agent market simulation 
— all in a single unified interface.

---

## VISUAL DESIGN & LAYOUT

- Dark terminal theme: pure black background (#0a0a0a), 
  monospace fonts (JetBrains Mono or Fira Code), 
  neon green/cyan/amber accent colors
- Grid-based layout with resizable panels:
  - LEFT COLUMN (20%): Watchlist + AI Alert Feed
  - CENTER COLUMN (55%): Price Chart + Order Book + 
    AI Analyst Panel + Swarm Simulation Panel + Order Entry Strip
  - RIGHT COLUMN (25%): Open Positions + News Feed + Day P&L Summary
- Top navigation bar: Exchange toggles for 
  TSE (Tokyo), OSE (Osaka), JASDAQ, SGX, CRYPTO
- Status bar at bottom showing: 
  connection latency, active agents count, 
  orders sent, session uptime
- All text labels and data in both English and Japanese (bilingual UI)

---

## PANEL 1 — WATCHLIST (Left Column, Top)

Display a scrollable watchlist of Japanese equities with columns:
- Symbol (e.g., 7203.T, 6758.T, 9984.T)
- Company short name in Japanese and English
- Last Price in JPY (¥)
- Change % (green for positive, red for negative, amber for flat)

Pre-populate with major TSE Prime Market stocks:
Toyota (7203), Sony (6758), SoftBank (9984), 
Nintendo (7974), Keyence (6861), Fast Retailing (9983), 
Recruit Holdings (6098), Shin-Etsu Chemical (4063), 
KDDI (9433), Mitsubishi UFJ (8306)

Allow user to add/remove symbols via an input field.
Prices should animate (pulse green/red) when values change.

---

## PANEL 2 — MARKET INDEX STRIP (Center Column, Top Bar)

Horizontal scrolling ticker strip showing real-time or simulated indices:
- Nikkei 225 | TOPIX | JPX-Nikkei 400 | Mothers Index | 
  TSE REIT Index | USD/JPY | JGB 10Y Yield

Each index shows: current value, change, % change.
Color-code by direction. 
Add a "LIVE" blinking dot indicator.

---

## PANEL 3 — PRICE CHART (Center Column)

Interactive candlestick + area chart for the selected symbol:
- Default view: intraday chart (9:00 JST to 15:30 JST, 
  matching TSE trading hours including lunch break 11:30–12:30)
- Toggle between: 1m / 5m / 15m / 1H / 1D / 1W timeframes
- Overlay indicators: 25MA, 75MA, 200MA, Bollinger Bands, 
  MACD histogram at bottom, RSI line
- Volume bars below the candlesticks
- Show current price as a horizontal dashed line with label
- Annotate chart with AI-detected signals: 
  golden cross, death cross, breakout points (small flag icons)
- Price displayed in large bold font: e.g., ¥38,450 +¥320 (+0.84%)
- Show: Volume in shares, Market Cap in ¥B, 
  TSE sector classification

---

## PANEL 4 — ORDER BOOK (Center Column)

Two-sided Level 2 order book in Japanese market format:
- LEFT SIDE (Asks / 売り): 
  price in red, size (lots), cumulative total
- RIGHT SIDE (Bids / 買い): 
  price in green, size (lots), cumulative total
- Show top 6 levels on each side
- Highlight the best bid/ask spread
- Show: Spread (スプレッド), Mid Price (仲値), 
  Buy/Sell imbalance % 
- Depth visualization: horizontal bars scaled to size
- Japanese stock market convention: 
  display in "trading units" (売買単位), 
  minimum lot sizes (100 shares standard)

---

## PANEL 5 — AI FINANCIAL ANALYST (DEXTER-JP)
(Center Column, Bottom Left, labeled "DEXTER-JP — FINANCIAL ANALYST")

A simulated AI analyst panel that generates and displays 
running financial analysis for the selected stock:

Display as scrolling terminal-style text output:
- Revenue analysis (売上高分析): growth rate, YoY comparison
- Operating margin (営業利益率) with sector benchmark comparison
- Key valuation multiples: 
  PER (株価収益率), PBR (株価純資産倍率), 
  PSR, EV/EBITDA, Dividend Yield (配当利回り)
- DCF fair value range in JPY
- Analyst consensus: Buy / Hold / Sell 
  with target price in ¥

Three action buttons below: 
BUY (green) | RISK (amber) | NEUTRAL (gray)

Panel header should blink with a blue dot indicator 
when new analysis is generated.

---

## PANEL 6 — MIROFISH SWARM SIMULATION (DEXTER-JP)
(Center Column, Bottom Right, 
labeled "MIROFISH — 群れシミュレーション (SWARM SIMULATION)")

A market microstructure simulation engine running 
N,000 virtual investor agents modeling the TSE:

Display:
- "N,000 agent simulation running..." 
  (N updates every 5 seconds, range 3,000–8,000)
- Scenario probability bars (horizontal progress bars):
  - 急騰 Rally: % with cyan bar
  - 横ばい Sideways: % with gray bar
  - 急落 Dip: % with red bar
  (probabilities must sum to 100%)
- Institutional accumulation 
  (機関投資家 accumulation rate): XX%
- Retail sentiment (個人投資家 sentiment): 
  XX% bullish / bearish

Agent behavior profiles include:
- Keiretsu institutional buyers
- Foreign hedge funds (外資系ヘッジファンド)
- Individual retail investors (個人投資家)
- High-frequency algorithmic traders
- Trust bank pension funds (信託銀行)

Simulation values should update every few seconds 
with smooth animated transitions.

---

## PANEL 7 — ORDER ENTRY STRIP (Center Column, Bottom)

Horizontal order entry bar:
- Symbol selector (dropdown, auto-complete from watchlist)
- Quantity field (in trading units / 単元株)
- Price field in ¥ (limit price)
- Order type toggle: 成行(MKT) / 指値(LMT) / 逆指値(STP) / IOC
- BUY button (bright green): 買い
- SELL button (bright red): 売り
- Display: margin available (信用余力) and 
  cash buying power (現金余力) in ¥

---

## PANEL 8 — OPEN POSITIONS (Right Column, Top)

Table showing current simulated open positions:
Columns: Holding | P&L (¥) | P&L (%)
Example holdings: Toyota, Sony, SoftBank, Fast Retailing, MUFG
Color code: green for profit, red for loss
Show total portfolio P&L at bottom

---

## PANEL 9 — NEWS FEED (Right Column, Middle)

Scrolling news feed panel with items from:
- Nikkei (日本経済新聞)
- Bloomberg Japan
- Reuters Japan  
- NHK Business
- Toyo Keizai

Each item shows:
- Source logo / name
- Time ago (X minutes ago / X時間前)
- Headline (truncated to 2 lines, 
  bilingual or Japanese preferred)
- Color tag: 🔴 Negative | 🟢 Positive | ⚪ Neutral

Headlines should reference realistic Japanese market topics:
BOJ monetary policy (日銀), 
yen carry trade (円キャリー取引), 
semiconductor exports, 
corporate earnings (決算), 
foreign investor flows (外国人投資家動向)

---

## PANEL 10 — DEXTER ALERTS (Left Column, Bottom)
(AI Alert Feed)

Scrolling list of real-time AI-generated alerts with bullet points:
- EPS surprise detected — 6758 Sony
- Golden Cross signal — 9984 SoftBank  
- Overbought RSI 78.4 — 7203 Toyota
- Unusual volume spike — 6861 Keyence
- BOJ catalyst detected — 8306 MUFG
- Support level test — 9433 KDDI
- Foreign buying surge — 7974 Nintendo

Each alert has a colored dot indicator:
🔵 Blue = AI signal | 🟡 Amber = technical | 🔴 Red = risk

New alerts animate in from the top, 
older ones scroll down and fade.

---

## DATA SIMULATION ENGINE

Since this is a demo/research terminal without live broker feeds,
build a realistic data simulation engine:

- All prices in Japanese Yen (¥), realistic TSE price ranges
- Prices tick randomly within ±2% per minute 
  with occasional larger moves
- Order book depth regenerates every 2 seconds
- News feed generates new items every 30–60 seconds
- Swarm simulation probabilities shift based on 
  simulated price momentum
- AI analyst commentary refreshes every 60 seconds 
  with new valuation metrics
- All data follows TSE trading hours: 
  09:00–11:30 JST and 12:30–15:30 JST
  (show "MARKET CLOSED" state outside these hours)
- Include pre-market (pre-open auction) 
  and closing auction simulation

---

## INTERACTIVITY

- Clicking any symbol in the Watchlist 
  updates the Price Chart, Order Book, 
  AI Analyst, and Swarm panels
- Clicking a news headline opens an expanded modal 
  with full article summary
- Clicking an Alert item highlights 
  the relevant stock in the Watchlist
- BUY / SELL buttons add a simulated order 
  to Open Positions with confirmation flash
- Exchange toggle buttons in the top nav 
  filter the watchlist by market segment
- All panels should be keyboard-navigable 
  for power-user workflow

---

## TECHNICAL REQUIREMENTS

- Single-page React application, 
  no page reloads
- All simulated data generated client-side 
  with realistic randomization
- Smooth 60fps animations for price updates
- Responsive layout that works at 1440px+ wide screens
- Use CSS Grid for the three-column layout
- Component-based architecture: 
  each panel is an independent component
- State management: React useState/useEffect 
  with setInterval for live simulation
- No external API dependencies 
  (fully self-contained demo)

---

## LANGUAGE & LOCALIZATION

- UI labels: bilingual English + Japanese
- Numbers: Japanese comma formatting (¥38,450)
- Large numbers: use 億 (100M), 兆 (1T) notation 
  where appropriate (e.g., 時価総額 ¥74,392億)
- Dates/times: JST timezone, 24-hour format
- Stock codes: 4-digit TSE format (e.g., 7203, 6758)

---

Build this as a complete, fully functional single-page application 
that looks and feels like a professional Japanese institutional 
trading terminal. Prioritize visual polish, data density, 
and the feeling that AI agents are actively analyzing 
and simulating the market in real time.