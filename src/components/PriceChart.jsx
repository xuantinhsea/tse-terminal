import React, { useRef, useEffect, useState, useCallback } from 'react';
import { fmtJPY, fmtChange, fmtPct, getChangeColor, fmtJSTTime, fmtVolume } from '../utils/formatters.js';
import { calcMA, calcBB, calcRSI, calcMACD, isMarketOpen, isWeekend } from '../utils/simulation.js';

const TIMEFRAMES = ['1m', '5m', '15m', '1H', '1D', '1W'];

const Y_AXIS_W = 58;
const CHART_H = 200;
const VOL_H = 40;
const MACD_H = 55;
const RSI_H = 45;
const GAP = 6;
const X_AXIS_H = 18;
const TOTAL_H = CHART_H + GAP + VOL_H + GAP + MACD_H + GAP + RSI_H + X_AXIS_H;

const VOL_Y = CHART_H + GAP;
const MACD_Y = VOL_Y + VOL_H + GAP;
const RSI_Y = MACD_Y + MACD_H + GAP;
const XAXIS_Y = RSI_Y + RSI_H;

function buildLinePath(values, xFn, yFn) {
  let d = '';
  let started = false;
  values.forEach((v, i) => {
    if (v === null || v === undefined || isNaN(v)) { started = false; return; }
    const x = xFn(i);
    const y = yFn(v);
    if (!started) { d += `M${x.toFixed(1)},${y.toFixed(1)}`; started = true; }
    else d += ` L${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return d;
}

export function PriceChart({ data, stock, currentPrice, change, changePct }) {
  const containerRef = useRef(null);
  const [width, setWidth] = useState(500);
  const [tooltip, setTooltip] = useState(null);
  const [timeframe, setTimeframe] = useState('5m');

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width || 500));
    ro.observe(el);
    setWidth(el.clientWidth || 500);
    return () => ro.disconnect();
  }, []);

  if (!data || data.length < 5 || !stock) {
    return <div className="panel chart-panel" ref={containerRef}><div className="panel-header"><span className="panel-title">PRICE CHART</span></div></div>;
  }

  const chartW = Math.max(100, width - Y_AXIS_W);

  // Indicators
  const ma25 = calcMA(data, 25);
  const ma75 = calcMA(data, 75);
  const ma200 = calcMA(data, 200);
  const bb = calcBB(data, 20);
  const rsiData = calcRSI(data, 14);
  const { macdLine, signalLine, hist: macdHist } = calcMACD(data);

  // Price scale — include BB bands
  const bbUpper = bb.map(b => b?.upper).filter(Boolean);
  const bbLower = bb.map(b => b?.lower).filter(Boolean);
  const priceMin = Math.min(...data.map(d => d.low), ...bbLower) * 0.9975;
  const priceMax = Math.max(...data.map(d => d.high), ...bbUpper) * 1.0025;
  const priceRange = priceMax - priceMin || 1;

  const xOf = i => (i / Math.max(1, data.length - 1)) * chartW;
  const yPrice = p => CHART_H - ((p - priceMin) / priceRange) * CHART_H;

  // Volume scale
  const maxVol = Math.max(...data.map(d => d.volume)) || 1;
  const yVol = v => VOL_Y + VOL_H - (v / maxVol) * VOL_H;

  // MACD scale
  const macdMaxAbs = Math.max(...macdHist.map(Math.abs)) || 1;
  const yMacd = v => MACD_Y + MACD_H / 2 - (v / macdMaxAbs) * (MACD_H / 2);

  // RSI scale (0-100)
  const yRsi = v => RSI_Y + RSI_H - (v / 100) * RSI_H;

  const candleW = Math.max(1.5, (chartW / data.length) * 0.65);

  // Price axis labels
  const nLabels = 6;
  const priceStep = priceRange / nLabels;
  const priceLabels = Array.from({ length: nLabels + 1 }, (_, i) => priceMin + i * priceStep);

  // Bollinger Band fill path
  const bbFillPath = (() => {
    const upPts = bb.map((b, i) => b ? `${xOf(i).toFixed(1)},${yPrice(b.upper).toFixed(1)}` : null);
    const loPts = bb.map((b, i) => b ? `${xOf(i).toFixed(1)},${yPrice(b.lower).toFixed(1)}` : null);
    const valid = upPts.map((u, i) => u && loPts[i] ? { u, l: loPts[i] } : null).filter(Boolean);
    if (!valid.length) return '';
    const top = valid.map(v => v.u).join(' L');
    const bottom = [...valid].reverse().map(v => v.l).join(' L');
    return `M${top} L${bottom} Z`;
  })();

  // Tooltip handler
  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const svgX = e.clientX - rect.left - Y_AXIS_W;
    const i = Math.round((svgX / chartW) * (data.length - 1));
    if (i >= 0 && i < data.length) {
      setTooltip({ svgX: e.clientX - rect.left, i, d: data[i] });
    }
  }, [chartW, data]);

  const color = getChangeColor(changePct);

  return (
    <div className="panel chart-panel">
      <div className="panel-header">
        <div className="blink-dot cyan" />
        <span className="panel-title">PRICE CHART</span>
        {stock && (
          <span style={{ marginLeft: 6, fontSize: 9, color: 'var(--text-dim)' }}>
            {stock.symbol} — {stock.nameEn}
          </span>
        )}
        {!isMarketOpen() && (
          <span style={{
            marginLeft: 'auto', fontSize: 8, padding: '2px 7px', borderRadius: 2,
            background: 'rgba(255,68,102,0.12)', color: 'var(--red)',
            border: '1px solid var(--red-dim)', letterSpacing: '0.08em', fontWeight: 700,
          }}>
            {isWeekend() ? '◼ WEEKEND · FROZEN' : '◼ AFTER HOURS · FROZEN'}
          </span>
        )}
      </div>

      {/* Price header */}
      <div className="chart-header-info">
        <div className="chart-price-big" style={{ color }}>
          {currentPrice ? `¥${currentPrice.toLocaleString('ja-JP')}` : '—'}
        </div>
        <div className="chart-change-label" style={{ color }}>
          {change !== undefined ? `${fmtChange(change)} (${fmtPct(changePct)})` : ''}
        </div>
        <div className="chart-meta">
          {stock && (
            <>
              <div className="chart-meta-item">
                <span>MKT CAP</span>&nbsp;
                <span>¥{stock.marketCapB?.toLocaleString()}B</span>
              </div>
              <div className="chart-meta-item">
                <span>SECTOR</span>&nbsp;
                <span>{stock.sector?.split(' /')[0]}</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Timeframe buttons */}
      <div className="chart-timeframes">
        {TIMEFRAMES.map(tf => (
          <button
            key={tf}
            className={`tf-btn ${timeframe === tf ? 'active' : ''}`}
            onClick={() => setTimeframe(tf)}
          >
            {tf}
          </button>
        ))}
      </div>

      {/* Legend */}
      <div className="chart-legend">
        <div className="legend-item">
          <div className="legend-line" style={{ background: '#00ff88' }} />
          <span>MA25</span>
        </div>
        <div className="legend-item">
          <div className="legend-line" style={{ background: '#ffaa00' }} />
          <span>MA75</span>
        </div>
        <div className="legend-item">
          <div className="legend-line" style={{ background: '#ff6644' }} />
          <span>MA200</span>
        </div>
        <div className="legend-item">
          <div className="legend-line" style={{ background: '#00d4ff', opacity: 0.5 }} />
          <span>BB(20)</span>
        </div>
        <div className="legend-item" style={{ marginLeft: 'auto' }}>
          <span style={{ color: 'var(--text-dim)' }}>Vol</span>
        </div>
        <div className="legend-item">
          <span style={{ color: 'var(--text-dim)' }}>MACD(12,26,9)</span>
        </div>
        <div className="legend-item">
          <div className="legend-line" style={{ background: '#7777ff' }} />
          <span>RSI(14)</span>
        </div>
      </div>

      {/* SVG Chart */}
      <div
        className="chart-svg-container"
        ref={containerRef}
        style={{ flex: 1, overflow: 'hidden' }}
      >
        <svg
          width={width}
          height={TOTAL_H}
          style={{ display: 'block', cursor: 'crosshair', overflow: 'visible' }}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTooltip(null)}
        >
          {/* === PRICE CHART AREA === */}
          <g transform={`translate(${Y_AXIS_W}, 0)`}>
            {/* Grid lines */}
            {priceLabels.map((p, i) => (
              <line key={i} x1={0} y1={yPrice(p)} x2={chartW} y2={yPrice(p)}
                stroke="#1a2a1a" strokeWidth={0.5} />
            ))}

            {/* BB fill */}
            {bbFillPath && (
              <path d={bbFillPath} fill="rgba(0,212,255,0.04)" stroke="none" />
            )}
            {/* BB lines */}
            <path d={buildLinePath(bb.map(b => b?.upper), xOf, yPrice)}
              fill="none" stroke="rgba(0,212,255,0.35)" strokeWidth={0.8} />
            <path d={buildLinePath(bb.map(b => b?.lower), xOf, yPrice)}
              fill="none" stroke="rgba(0,212,255,0.35)" strokeWidth={0.8} />

            {/* MA lines */}
            <path d={buildLinePath(ma25, xOf, yPrice)}
              fill="none" stroke="#00ff88" strokeWidth={1} opacity={0.8} />
            <path d={buildLinePath(ma75, xOf, yPrice)}
              fill="none" stroke="#ffaa00" strokeWidth={1} opacity={0.8} />
            <path d={buildLinePath(ma200, xOf, yPrice)}
              fill="none" stroke="#ff6644" strokeWidth={1} opacity={0.7} />

            {/* Candlesticks */}
            {data.map((d, i) => {
              const x = xOf(i);
              const isUp = d.close >= d.open;
              const c = isUp ? '#00ff88' : '#ff3344';
              const bodyTop = yPrice(Math.max(d.open, d.close));
              const bodyBot = yPrice(Math.min(d.open, d.close));
              const bodyH = Math.max(1, bodyBot - bodyTop);
              return (
                <g key={i}>
                  <line x1={x} y1={yPrice(d.high)} x2={x} y2={yPrice(d.low)}
                    stroke={c} strokeWidth={1} />
                  <rect x={x - candleW / 2} y={bodyTop} width={candleW} height={bodyH}
                    fill={c} />
                </g>
              );
            })}

            {/* Current price dashed line */}
            {currentPrice && (
              <>
                <line x1={0} y1={yPrice(currentPrice)} x2={chartW} y2={yPrice(currentPrice)}
                  stroke={color} strokeWidth={1} strokeDasharray="4,3" opacity={0.8} />
              </>
            )}
          </g>

          {/* Y-axis price labels */}
          {priceLabels.map((p, i) => (
            <text key={i}
              x={Y_AXIS_W - 4} y={yPrice(p) + 3}
              textAnchor="end" fill="#445544" fontSize={9}
              fontFamily="JetBrains Mono, monospace"
            >
              {p.toLocaleString('ja-JP', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
            </text>
          ))}

          {/* Current price label on Y axis */}
          {currentPrice && yPrice(currentPrice) > 5 && yPrice(currentPrice) < CHART_H - 5 && (
            <>
              <rect x={0} y={yPrice(currentPrice) - 9} width={Y_AXIS_W - 2} height={17}
                fill={color} rx={2} />
              <text x={Y_AXIS_W - 5} y={yPrice(currentPrice) + 4}
                textAnchor="end" fill="#000" fontSize={9}
                fontFamily="JetBrains Mono, monospace" fontWeight="700"
              >
                {currentPrice.toLocaleString('ja-JP')}
              </text>
            </>
          )}

          {/* === VOLUME PANEL === */}
          <g transform={`translate(${Y_AXIS_W}, 0)`}>
            <line x1={0} y1={VOL_Y} x2={chartW} y2={VOL_Y} stroke="#1a2a1a" strokeWidth={0.5} />
            {data.map((d, i) => {
              const x = xOf(i);
              const h = Math.max(1, (d.volume / maxVol) * VOL_H);
              return (
                <rect key={i}
                  x={x - candleW / 2} y={VOL_Y + VOL_H - h}
                  width={candleW} height={h}
                  fill={d.close >= d.open ? 'rgba(0,255,136,0.35)' : 'rgba(255,51,68,0.35)'}
                />
              );
            })}
          </g>
          <text x={Y_AXIS_W - 4} y={VOL_Y + 9} textAnchor="end" fill="#334433" fontSize={8}
            fontFamily="JetBrains Mono, monospace">VOL</text>

          {/* === MACD PANEL === */}
          <g transform={`translate(${Y_AXIS_W}, 0)`}>
            <line x1={0} y1={MACD_Y} x2={chartW} y2={MACD_Y} stroke="#1a2a1a" strokeWidth={0.5} />
            <line x1={0} y1={MACD_Y + MACD_H / 2} x2={chartW} y2={MACD_Y + MACD_H / 2}
              stroke="#223322" strokeWidth={0.5} strokeDasharray="3,3" />
            {/* MACD histogram */}
            {macdHist.map((v, i) => {
              if (v === null || isNaN(v)) return null;
              const x = xOf(i);
              const midY = MACD_Y + MACD_H / 2;
              const barY = yMacd(v);
              return (
                <rect key={i}
                  x={x - candleW / 2} y={Math.min(barY, midY)}
                  width={candleW} height={Math.max(1, Math.abs(barY - midY))}
                  fill={v >= 0 ? 'rgba(0,255,136,0.55)' : 'rgba(255,51,68,0.55)'}
                />
              );
            })}
            {/* MACD line */}
            <path d={buildLinePath(macdLine, xOf, yMacd)}
              fill="none" stroke="#00d4ff" strokeWidth={1} />
            {/* Signal line */}
            <path d={buildLinePath(signalLine, xOf, yMacd)}
              fill="none" stroke="#ffaa00" strokeWidth={1} />
          </g>
          <text x={Y_AXIS_W - 4} y={MACD_Y + 9} textAnchor="end" fill="#334433" fontSize={8}
            fontFamily="JetBrains Mono, monospace">MACD</text>

          {/* === RSI PANEL === */}
          <g transform={`translate(${Y_AXIS_W}, 0)`}>
            <line x1={0} y1={RSI_Y} x2={chartW} y2={RSI_Y} stroke="#1a2a1a" strokeWidth={0.5} />
            {/* Overbought/oversold lines */}
            <line x1={0} y1={yRsi(70)} x2={chartW} y2={yRsi(70)}
              stroke="rgba(255,51,68,0.25)" strokeWidth={0.6} strokeDasharray="4,4" />
            <line x1={0} y1={yRsi(30)} x2={chartW} y2={yRsi(30)}
              stroke="rgba(0,255,136,0.25)" strokeWidth={0.6} strokeDasharray="4,4" />
            <path d={buildLinePath(rsiData, xOf, yRsi)}
              fill="none" stroke="#7777ff" strokeWidth={1.2} />
          </g>
          <text x={Y_AXIS_W - 4} y={RSI_Y + 9} textAnchor="end" fill="#334433" fontSize={8}
            fontFamily="JetBrains Mono, monospace">RSI</text>
          <text x={Y_AXIS_W + 2} y={yRsi(70) - 2} fill="rgba(255,51,68,0.4)" fontSize={7}
            fontFamily="JetBrains Mono, monospace">70</text>
          <text x={Y_AXIS_W + 2} y={yRsi(30) + 8} fill="rgba(0,255,136,0.4)" fontSize={7}
            fontFamily="JetBrains Mono, monospace">30</text>

          {/* X-axis time labels */}
          {data.filter((_, i) => i % Math.max(1, Math.floor(data.length / 8)) === 0).map((d, _, arr) => {
            const idx = data.indexOf(d);
            const x = xOf(idx) + Y_AXIS_W;
            return (
              <text key={idx} x={x} y={XAXIS_Y + 13}
                textAnchor="middle" fill="#445544" fontSize={8}
                fontFamily="JetBrains Mono, monospace"
              >
                {fmtJSTTime(d.time)}
              </text>
            );
          })}

          {/* Tooltip crosshair + box */}
          {tooltip && (
            <g>
              <line
                x1={tooltip.svgX} y1={0}
                x2={tooltip.svgX} y2={TOTAL_H}
                stroke="rgba(255,255,255,0.12)" strokeWidth={1}
              />
              {/* Tooltip box */}
              <foreignObject
                x={tooltip.svgX > width / 2 ? tooltip.svgX - 145 : tooltip.svgX + 8}
                y={10} width={138} height={105}
              >
                <div
                  xmlns="http://www.w3.org/1999/xhtml"
                  style={{
                    background: 'rgba(10,16,10,0.95)',
                    border: '1px solid rgba(0,255,136,0.3)',
                    padding: '7px 9px',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '10px',
                    color: '#ccddcc',
                    borderRadius: 3,
                  }}
                >
                  <div style={{ color: '#445544', fontSize: 8, marginBottom: 4 }}>
                    {fmtJSTTime(tooltip.d.time)}
                  </div>
                  {[
                    ['O', tooltip.d.open],
                    ['H', tooltip.d.high],
                    ['L', tooltip.d.low],
                    ['C', tooltip.d.close],
                  ].map(([lbl, val]) => (
                    <div key={lbl} style={{ display: 'flex', justifyContent: 'space-between', gap: 10, marginBottom: 2 }}>
                      <span style={{ color: '#445544' }}>{lbl}</span>
                      <span style={{ color: lbl === 'C' ? getChangeColor(tooltip.d.close - tooltip.d.open) : '#ccddcc', fontWeight: 600 }}>
                        ¥{val.toLocaleString('ja-JP')}
                      </span>
                    </div>
                  ))}
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, borderTop: '1px solid #1a2a1a', marginTop: 4, paddingTop: 4 }}>
                    <span style={{ color: '#445544', fontSize: 9 }}>Vol</span>
                    <span style={{ color: '#445544', fontSize: 9 }}>{fmtVolume(tooltip.d.volume)}</span>
                  </div>
                </div>
              </foreignObject>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}
