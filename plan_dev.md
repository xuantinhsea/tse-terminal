Plan

Intent & Goal

A professional Bloomberg-grade financial research and simulation terminal focused on the Tokyo Stock Exchange (TSE) and Japanese financial markets. The app combines real-time simulated market data visualization, AI-powered financial analysis (DEXTER-JP), and multi-agent market microstructure simulation (MIROFISH) in a single unified dark cyberpunk interface. All data is simulated client-side with realistic randomization — no external APIs required.

Audience & Roles

Single-user professional/research tool. No authentication roles needed. Power users — institutional researchers, quant traders, fintech developers — who expect keyboard navigation, data density, and terminal-grade UX. Bilingual English + Japanese UI throughout.

Core Flows

These flows must work end-to-end:

User lands on terminal → sees full dark cyberpunk grid layout with all 10 panels populated with simulated live data immediately

User clicks any symbol in Watchlist → Price Chart, Order Book, AI Analyst (DEXTER-JP), and MIROFISH Swarm panels all update to show data for that symbol

Simulation engine runs continuously: prices tick ±2% per minute, order book regenerates every 2s, news items appear every 30–60s, swarm probabilities shift every 5s, AI analyst refreshes every 60s

User submits BUY or SELL order via Order Entry Strip → simulated order added to Open Positions table with confirmation flash animation

User clicks a news headline → expanded modal opens with full article summary

User clicks an Alert in the DEXTER Alerts panel → highlights the relevant stock in the Watchlist

Exchange toggle in top nav (TSE / OSE / JASDAQ / SGX / CRYPTO) filters/changes the watchlist stocks shown

Market hours engine: shows MARKET OPEN state 09:00–11:30 JST and 12:30–15:30 JST; shows MARKET CLOSED with pre-open/closing auction state otherwise

User adds or removes a symbol via the watchlist input field

Technical Requirements

Single-page React application. All data simulated client-side with setInterval and realistic randomization. No external API dependencies. Recharts for candlestick/area charts. CSS Grid layout. Component-based architecture — each panel is an independent component. Smooth 60fps animations via CSS transitions. TSE trading hours awareness (JST). State managed via React useState/useEffect.

Design Preferences

Dark cyberpunk terminal aesthetic: pure black background (#0a0a0a), monospace fonts (JetBrains Mono / Fira Code via Google Fonts), neon green (#00ff88) / cyan (#00d4ff) / amber (#ffaa00) accent colors. Red (#ff3333) for sells/negative, green (#00ff88) for buys/positive. CSS Grid 3-column layout: LEFT 20% (Watchlist + AI Alert Feed), CENTER 55% (Index Strip + Price Chart + Order Book + AI Analyst + Swarm Simulation + Order Entry), RIGHT 25% (Open Positions + News Feed + Day P&L). Top nav bar with exchange toggles. Bottom status bar. All panels are independent 