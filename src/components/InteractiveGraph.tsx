import React, { useRef, useEffect, useState } from 'react';
import { ArrowLeftRight, HelpCircle, Info } from 'lucide-react';

interface InteractiveGraphProps {
  demandShift: number;
  supplyShift: number;
  priceControlEnabled: boolean;
  priceControlValue: number;
  setPriceControlValue: (val: number) => void;
  showSurpluses: boolean;
}

export const InteractiveGraph: React.FC<InteractiveGraphProps> = ({
  demandShift,
  supplyShift,
  priceControlEnabled,
  priceControlValue,
  setPriceControlValue,
  showSurpluses,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [isDraggingPrice, setIsDraggingPrice] = useState(false);

  // Constants for Graph coordinates
  const width = 500;
  const height = 400;

  const paddingLeft = 55;
  const paddingRight = 25;
  const paddingTop = 30;
  const paddingBottom = 45;

  const plotWidth = width - paddingLeft - paddingRight;
  const plotHeight = height - paddingTop - paddingBottom;

  const qMax = 100;
  const pMax = 100;

  // Base equation coefficients:
  // Demand: P = P_d0 - m_d * Q + dShift
  const P_d0 = 85;
  const m_d = 0.7;

  // Supply: P = P_s0 + m_s * Q - sShift
  const P_s0 = 15;
  const m_s = 0.6;

  // Project mathematical coordinates to SVG pixel space
  const getX = (q: number) => paddingLeft + (q / qMax) * plotWidth;
  const getY = (p: number) => height - paddingBottom - (p / pMax) * plotHeight;

  // Convert SVG pixel space back to Price (Y coordinate) for dragging
  const getPriceFromY = (y: number) => {
    const rawP = ((height - paddingBottom - y) / plotHeight) * pMax;
    return Math.max(5, Math.min(95, Math.round(rawP)));
  };

  // Math calculations
  // At equilibrium: P_d0 - m_d * Q_eq + demandShift = P_s0 + m_s * Q_eq - supplyShift
  // (P_d0 - P_s0 + demandShift + supplyShift) = (m_d + m_s) * Q_eq
  const num = P_d0 - P_s0 + demandShift + supplyShift;
  const den = m_d + m_s;
  const qEq = Math.max(0, Math.min(100, num / den));
  const pEq = Math.max(0, Math.min(100, P_s0 + m_s * qEq - supplyShift));

  // Curves points for rendering lines
  const dStart = { q: 0, p: P_d0 + demandShift };
  const dEnd = { q: 100, p: P_d0 + demandShift - m_d * 100 };

  const sStart = { q: 0, p: P_s0 - supplyShift };
  const sEnd = { q: 100, p: P_s0 + m_s * 100 - supplyShift };

  // Price control math
  // Qd(P) = (P_d0 + demandShift - P) / m_d
  // Qs(P) = (P - P_s0 + supplyShift) / m_s
  const qDemandedAtCtrl = Math.max(0, Math.min(100, (P_d0 + demandShift - priceControlValue) / m_d));
  const qSuppliedAtCtrl = Math.max(0, Math.min(100, (priceControlValue - P_s0 + supplyShift) / m_s));

  // Handle Dragging of the Price Control Line
  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
    if (!isDraggingPrice || !priceControlEnabled || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const mouseYInSvg = ((e.clientY - rect.top) / rect.height) * height;
    const newPrice = getPriceFromY(mouseYInSvg);
    setPriceControlValue(newPrice);
  };

  const handleTouchMove = (e: React.TouchEvent<SVGSVGElement>) => {
    if (!isDraggingPrice || !priceControlEnabled || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const touchY = e.touches[0].clientY;
    const mouseYInSvg = ((touchY - rect.top) / rect.height) * height;
    const newPrice = getPriceFromY(mouseYInSvg);
    setPriceControlValue(newPrice);
  };

  // Ticks arrays
  const yTicks = [20, 40, 60, 80, 100];
  const xTicks = [20, 40, 60, 80, 100];

  return (
    <div id="graph-container" className="flex flex-col items-center bg-white p-4 rounded-2xl border border-gray-100 shadow-sm w-full">
      <div className="flex justify-between items-center w-full mb-3">
        <div>
          <h3 id="chart-heading" className="text-sm font-semibold text-gray-800 tracking-tight flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            Modelo de Mercado Interactivo
          </h3>
          <p className="text-[11px] text-gray-500">Arrastra los sliders o las líneas del gráfico</p>
        </div>
        <div id="chart-legend" className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1">
            <span className="w-3 h-0.5 bg-blue-600 block rounded"></span>
            <span className="font-medium text-gray-600 text-[11px]">Demanda (D)</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-0.5 bg-emerald-500 block rounded"></span>
            <span className="font-medium text-gray-600 text-[11px]">Oferta (S)</span>
          </div>
        </div>
      </div>

      <div className="relative w-full overflow-hidden flex justify-center">
        <svg
          id="market-svg-chart"
          ref={svgRef}
          viewBox={`0 0 ${width} ${height}`}
          className="w-full max-w-[480px] select-none cursor-default overflow-visible"
          onMouseMove={handleMouseMove}
          onMouseUp={() => setIsDraggingPrice(false)}
          onMouseLeave={() => setIsDraggingPrice(false)}
          onTouchMove={handleTouchMove}
          onTouchEnd={() => setIsDraggingPrice(false)}
        >
          {/* DEFINITIONS FOR CLIPPING AND EFFECTS */}
          <defs>
            <clipPath id="chart-clip">
              <rect x={paddingLeft} y={paddingTop} width={plotWidth} height={plotHeight} />
            </clipPath>
            {/* Soft shadow for the Equilibrium point */}
            <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.15" />
            </filter>
          </defs>

          {/* BACKGROUND GRID LINES */}
          <g id="grid-lines">
            {yTicks.map((p) => (
              <line
                key={`y-grid-${p}`}
                x1={paddingLeft}
                y1={getY(p)}
                x2={width - paddingRight}
                y2={getY(p)}
                stroke="#f1f5f9"
                strokeWidth={1}
              />
            ))}
            {xTicks.map((q) => (
              <line
                key={`x-grid-${q}`}
                x1={getX(q)}
                y1={paddingTop}
                x2={getX(q)}
                y2={height - paddingBottom}
                stroke="#f1f5f9"
                strokeWidth={1}
              />
            ))}
          </g>

          {/* AREAS OF SURPLUS (SHADING) */}
          <g id="shaded-surpluses" clipPath="url(#chart-clip)">
            {showSurpluses && !priceControlEnabled && (
              <>
                {/* Consumer Surplus (Excedente del Consumidor) - Above Eq line, under Demand */}
                <polygon
                  points={`
                    ${getX(0)},${getY(P_d0 + demandShift)}
                    ${getX(qEq)},${getY(pEq)}
                    ${getX(0)},${getY(pEq)}
                  `}
                  fill="#2563eb"
                  fillOpacity="0.08"
                />
                
                {/* Producer Surplus (Excedente del Productor) - Under Eq line, above Supply */}
                <polygon
                  points={`
                    ${getX(0)},${getY(P_s0 - supplyShift)}
                    ${getX(qEq)},${getY(pEq)}
                    ${getX(0)},${getY(pEq)}
                  `}
                  fill="#10b981"
                  fillOpacity="0.08"
                />
              </>
            )}

            {/* If Price Control is Enabled, shade Excess Supply (Surplus) or Excess Demand (Shortage) */}
            {priceControlEnabled && (
              <>
                {priceControlValue > pEq ? (
                  /* EXCEDENTE (Surplus): horizontal bar between Qd and Qs at controlled price */
                  <polygon
                    points={`
                      ${getX(qDemandedAtCtrl)},${getY(priceControlValue)}
                      ${getX(qSuppliedAtCtrl)},${getY(priceControlValue)}
                      ${getX(qEq)},${getY(pEq)}
                    `}
                    fill="#eab308"
                    fillOpacity="0.15"
                    stroke="#eab308"
                    strokeWidth="1"
                    strokeDasharray="3,3"
                  />
                ) : priceControlValue < pEq ? (
                  /* ESCAPE / ESCASEZ (Shortage): horizontal bar between Qs and Qd at controlled price */
                  <polygon
                    points={`
                      ${getX(qSuppliedAtCtrl)},${getY(priceControlValue)}
                      ${getX(qDemandedAtCtrl)},${getY(priceControlValue)}
                      ${getX(qEq)},${getY(pEq)}
                    `}
                    fill="#ef4444"
                    fillOpacity="0.15"
                    stroke="#ef4444"
                    strokeWidth="1"
                    strokeDasharray="3,3"
                  />
                ) : null}
              </>
            )}
          </g>

          {/* EQUILIBRIUM TRACERS (Dotted Axis Connector lines) */}
          {!priceControlEnabled && (
            <g id="equilibrium-tracers">
              {/* Vertical dotted line to Q-axis */}
              <line
                x1={getX(qEq)}
                y1={getY(pEq)}
                x2={getX(qEq)}
                y2={height - paddingBottom}
                stroke="#64748b"
                strokeWidth={1.5}
                strokeDasharray="4,4"
              />
              {/* Horizontal dotted line to P-axis */}
              <line
                x1={paddingLeft}
                y1={getY(pEq)}
                x2={getX(qEq)}
                y2={getY(pEq)}
                stroke="#64748b"
                strokeWidth={1.5}
                strokeDasharray="4,4"
              />
            </g>
          )}

          {/* SUPPLY AND DEMAND CURVES */}
          <g id="curves-lines" clipPath="url(#chart-clip)">
            {/* Demand Curve (D) */}
            <line
              x1={getX(dStart.q)}
              y1={getY(dStart.p)}
              x2={getX(dEnd.q)}
              y2={getY(dEnd.p)}
              stroke="#2563eb"
              strokeWidth={3.5}
              strokeLinecap="round"
            />
            {/* Supply Curve (S) */}
            <line
              x1={getX(sStart.q)}
              y1={getY(sStart.p)}
              x2={getX(sEnd.q)}
              y2={getY(sEnd.p)}
              stroke="#10b981"
              strokeWidth={3.5}
              strokeLinecap="round"
            />
          </g>

          {/* CURVES LABELS INSIDE GRAPH */}
          <g id="curve-text-labels">
            <text
              x={getX(95)}
              y={getY(P_d0 + demandShift - m_d * 95) - 10}
              fill="#1d4ed8"
              fontSize="12"
              fontWeight="bold"
              textAnchor="middle"
            >
              D
            </text>
            <text
              x={getX(95)}
              y={getY(P_s0 + m_s * 95 - supplyShift) - 10}
              fill="#047857"
              fontSize="12"
              fontWeight="bold"
              textAnchor="middle"
            >
              S
            </text>
          </g>

          {/* PRICE CONTROL ELEMENTS */}
          {priceControlEnabled && (
            <g id="price-control-group">
              {/* Shading vertical limits of shortage/surplus */}
              <line
                x1={getX(qDemandedAtCtrl)}
                y1={getY(priceControlValue)}
                x2={getX(qDemandedAtCtrl)}
                y2={height - paddingBottom}
                stroke="#64748b"
                strokeWidth={1}
                strokeDasharray="2,2"
              />
              <line
                x1={getX(qSuppliedAtCtrl)}
                y1={getY(priceControlValue)}
                x2={getX(qSuppliedAtCtrl)}
                y2={height - paddingBottom}
                stroke="#64748b"
                strokeWidth={1}
                strokeDasharray="2,2"
              />

              {/* Connecting double arrows representing the GAP */}
              {Math.abs(qSuppliedAtCtrl - qDemandedAtCtrl) > 4 && (
                <g>
                  {/* Indicator Line between Qd and Qs */}
                  <line
                    x1={getX(qDemandedAtCtrl)}
                    y1={getY(priceControlValue)}
                    x2={getX(qSuppliedAtCtrl)}
                    y2={getY(priceControlValue)}
                    stroke={priceControlValue > pEq ? '#ca8a04' : '#dc2626'}
                    strokeWidth={2}
                  />
                  {/* Left point arrow */}
                  <circle cx={getX(qDemandedAtCtrl)} cy={getY(priceControlValue)} r={4} fill="#2563eb" />
                  {/* Right point arrow */}
                  <circle cx={getX(qSuppliedAtCtrl)} cy={getY(priceControlValue)} r={4} fill="#10b981" />
                </g>
              )}

              {/* Main Draggable Horizontal Price Line */}
              <line
                x1={paddingLeft}
                y1={getY(priceControlValue)}
                x2={width - paddingRight}
                y2={getY(priceControlValue)}
                stroke="#a855f7"
                strokeWidth={3}
                className="cursor-ns-resize transition-all hover:stroke-purple-600"
                style={{ filter: 'url(#shadow)' }}
                onMouseDown={() => setIsDraggingPrice(true)}
                onTouchStart={() => setIsDraggingPrice(true)}
              />

              {/* Price Label tag on the line */}
              <g
                transform={`translate(${width - paddingRight - 15}, ${getY(priceControlValue) - 11})`}
                className="pointer-events-none"
              >
                <rect x="-42" y="-12" width="54" height="18" rx="4" fill="#a855f7" />
                <text x="-15" y="1" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">
                  P. Ctrl: ${priceControlValue}
                </text>
              </g>

              {/* Little Draggable handle indicator on the purple price line */}
              <circle
                cx={(paddingLeft + width - paddingRight) / 2}
                cy={getY(priceControlValue)}
                r={6}
                fill="#ffffff"
                stroke="#a855f7"
                strokeWidth={2.5}
                className="cursor-ns-resize hover:scale-125 transition-transform"
                onMouseDown={() => setIsDraggingPrice(true)}
                onTouchStart={() => setIsDraggingPrice(true)}
              />
            </g>
          )}

          {/* MAIN EQUILIBRIUM POINT */}
          {!priceControlEnabled && (
            <g id="equilibrium-point" style={{ filter: 'url(#shadow)' }}>
              {/* Outer ring */}
              <circle
                cx={getX(qEq)}
                cy={getY(pEq)}
                r={8}
                fill="#475569"
                fillOpacity="0.2"
                className="animate-ping"
                style={{ animationDuration: '3s' }}
              />
              {/* Main Dot */}
              <circle
                cx={getX(qEq)}
                cy={getY(pEq)}
                r={5.5}
                fill="#1e293b"
                stroke="#ffffff"
                strokeWidth={1.5}
                className="cursor-pointer transition-transform hover:scale-125"
              />
              {/* Dynamic tag above point */}
              <g transform={`translate(${getX(qEq)}, ${getY(pEq) - 12})`}>
                <rect x="-35" y="-10" width="70" height="15" rx="3" fill="#1e293b" />
                <text x="0" y="1.5" fill="#ffffff" fontSize="8.5" fontWeight="bold" textAnchor="middle">
                  E (${Math.round(pEq)}, {Math.round(qEq)}u)
                </text>
              </g>
            </g>
          )}

          {/* AXES LINES */}
          <g id="chart-axes">
            {/* Price Y axis */}
            <line
              x1={paddingLeft}
              y1={paddingTop - 10}
              x2={paddingLeft}
              y2={height - paddingBottom}
              stroke="#475569"
              strokeWidth={1.5}
            />
            {/* Quantity X axis */}
            <line
              x1={paddingLeft}
              y1={height - paddingBottom}
              x2={width - paddingRight + 10}
              y2={height - paddingBottom}
              stroke="#475569"
              strokeWidth={1.5}
            />

            {/* Axes Arrows */}
            <path d={`M ${paddingLeft - 3} ${paddingTop - 8} L ${paddingLeft} ${paddingTop - 15} L ${paddingLeft + 3} ${paddingTop - 8} Z`} fill="#475569" />
            <path d={`M ${width - paddingRight + 8} ${height - paddingBottom - 3} L ${width - paddingRight + 15} ${height - paddingBottom} L ${width - paddingRight + 8} ${height - paddingBottom + 3} Z`} fill="#475569" />
          </g>

          {/* AXIS LABELS */}
          <g id="axis-labels">
            {/* Y Title (Precio $) */}
            <text
              x={paddingLeft - 18}
              y={paddingTop - 12}
              fill="#1e293b"
              fontSize="11"
              fontWeight="bold"
              textAnchor="middle"
            >
              P
            </text>
            {/* X Title (Cantidad Q) */}
            <text
              x={width - paddingRight + 20}
              y={height - paddingBottom + 14}
              fill="#1e293b"
              fontSize="11"
              fontWeight="bold"
              textAnchor="middle"
            >
              Q
            </text>
          </g>

          {/* TICKS AND VALUE LABELS */}
          <g id="tick-labels" fontSize="9.5" fill="#64748b">
            {/* Y axis text */}
            {yTicks.map((p) => (
              <text key={`y-label-${p}`} x={paddingLeft - 8} y={getY(p) + 3} textAnchor="end">
                {p}
              </text>
            ))}
            {/* Zero label */}
            <text x={paddingLeft - 8} y={height - paddingBottom + 12} textAnchor="end">
              0
            </text>

            {/* X axis text */}
            {xTicks.map((q) => (
              <text key={`x-label-${q}`} x={getX(q)} y={height - paddingBottom + 14} textAnchor="middle">
                {q}
              </text>
            ))}
          </g>

          {/* INTERACTIVE MARKINGS ON DYNAMIC AXES */}
          <g id="dynamic-labels" fontSize="10" fontWeight="600">
            {/* Show equilibrium projection details on axis */}
            {!priceControlEnabled && (
              <>
                {/* Horizontal P* tag */}
                <rect x={paddingLeft - 44} y={getY(pEq) - 7} width="38" height="14" rx="3" fill="#1e293b" />
                <text x={paddingLeft - 25} y={getY(pEq) + 3} fill="#ffffff" textAnchor="middle" fontSize="9">
                  P*={Math.round(pEq)}
                </text>

                {/* Vertical Q* tag */}
                <rect x={getX(qEq) - 20} y={height - paddingBottom + 16} width="40" height="14" rx="3" fill="#1e293b" />
                <text x={getX(qEq)} y={height - paddingBottom + 26} fill="#ffffff" textAnchor="middle" fontSize="9">
                  Q*={Math.round(qEq)}
                </text>
              </>
            )}

            {/* Show projection details for controlled price */}
            {priceControlEnabled && (
              <>
                {/* Clamped Qd labels */}
                {qDemandedAtCtrl > 2 && (
                  <g transform={`translate(${getX(qDemandedAtCtrl)}, ${height - paddingBottom + 16})`}>
                    <rect x="-18" y="0" width="36" height="13" rx="3" fill="#2563eb" />
                    <text x="0" y="9.5" fill="#ffffff" textAnchor="middle" fontSize="8.5" fontWeight="bold">
                      Qd={Math.round(qDemandedAtCtrl)}
                    </text>
                  </g>
                )}
                {/* Clamped Qs labels */}
                {qSuppliedAtCtrl > 2 && (
                  <g transform={`translate(${getX(qSuppliedAtCtrl)}, ${height - paddingBottom + 30})`}>
                    <rect x="-18" y="0" width="36" height="13" rx="3" fill="#10b981" />
                    <text x="0" y="9.5" fill="#ffffff" textAnchor="middle" fontSize="8.5" fontWeight="bold">
                      Qs={Math.round(qSuppliedAtCtrl)}
                    </text>
                  </g>
                )}
              </>
            )}
          </g>
        </svg>
      </div>

      {/* QUICK EQUATION DISPLAY */}
      <div id="equation-display" className="mt-4 w-full grid grid-cols-2 gap-2 text-center border-t border-slate-100 pt-3">
        <div className="bg-blue-50/50 p-2 rounded-xl">
          <span className="text-[10px] text-blue-600 block font-medium uppercase tracking-wider">Demanda (Compradores)</span>
          <code className="text-[10.5px] font-mono font-bold text-blue-900">
            P = {P_d0 + demandShift} - {m_d}Q
          </code>
        </div>
        <div className="bg-emerald-50/50 p-2 rounded-xl">
          <span className="text-[10px] text-emerald-600 block font-medium uppercase tracking-wider">Oferta (Productores)</span>
          <code className="text-[10.5px] font-mono font-bold text-emerald-900">
            P = {P_s0 - supplyShift} + {m_s}Q
          </code>
        </div>
      </div>
    </div>
  );
};
