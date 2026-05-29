import React from 'react';
import { Calculator, HelpCircle, Check, Info, TrendingUp, TrendingDown, RefreshCcw } from 'lucide-react';

interface StatsPaneProps {
  demandShift: number;
  supplyShift: number;
  priceControlEnabled: boolean;
  priceControlValue: number;
  showSurpluses: boolean;
}

export const StatsPane: React.FC<StatsPaneProps> = ({
  demandShift,
  supplyShift,
  priceControlEnabled,
  priceControlValue,
  showSurpluses,
}) => {
  // Equation inputs
  const P_d0 = 85;
  const m_d = 0.7;
  const P_s0 = 15;
  const m_s = 0.6;

  // Math
  const num = P_d0 - P_s0 + demandShift + supplyShift;
  const den = m_d + m_s;
  const qEq = Math.max(0, Math.min(100, num / den));
  const pEq = Math.max(0, Math.min(100, P_s0 + m_s * qEq - supplyShift));

  // Triangles for surpluses (standard integration under linear curves)
  // Consumer surplus triangle area = 0.5 * Base * Height
  // Base = qEq, Height = (P_d0 + demandShift) - pEq
  const dIntercept = P_d0 + demandShift;
  const consumerSurplus = 0.5 * qEq * Math.max(0, dIntercept - pEq);

  // Producer surplus triangle area = 0.5 * Base * Height
  // Base = qEq, Height = pEq - (P_s0 - supplyShift)
  const sIntercept = P_s0 - supplyShift;
  const producerSurplus = 0.5 * qEq * Math.max(0, pEq - sIntercept);

  const totalWelfare = consumerSurplus + producerSurplus;

  // Price control metrics
  const qDemandedAtCtrl = Math.max(0, Math.min(100, (dIntercept - priceControlValue) / m_d));
  const qSuppliedAtCtrl = Math.max(0, Math.min(100, (priceControlValue - sIntercept) / m_s));
  const discrepancy = qSuppliedAtCtrl - qDemandedAtCtrl;

  return (
    <div id="stats-panel" className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-5">
      {/* SECTION 1: DYNAMIC STATS */}
      <div>
        <h3 id="panel-title" className="text-sm font-bold text-gray-800 tracking-tight flex items-center gap-1.5 mb-3">
          <Calculator className="w-4 h-4 text-emerald-500" />
          Análisis del Mercado en Tiempo Real
        </h3>

        {!priceControlEnabled ? (
          /* STANDARD EQUILIBRIUM INSIGHTS */
          <div id="equilibrium-stats" className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl">
              <span className="text-[10px] text-gray-500 font-medium block uppercase tracking-wider">Precio de Equilibrio (P*)</span>
              <div className="text-2xl font-black text-slate-800 font-sans mt-0.5">
                ${pEq.toFixed(1)}
              </div>
              <p className="text-[10px] text-gray-400 mt-1">El precio donde todos los compradores acuerdan.</p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl">
              <span className="text-[10px] text-gray-500 font-medium block uppercase tracking-wider">Cantidad Acordada (Q*)</span>
              <div className="text-2xl font-black text-slate-800 font-sans mt-0.5">
                {qEq.toFixed(1)} <span id="units-label" className="text-xs text-gray-500 font-normal">uds</span>
              </div>
              <p className="text-[10px] text-gray-400 mt-1">Unidades intercambiadas en total dentro del mercado.</p>
            </div>

            <div className="bg-indigo-50/50 border border-indigo-100 p-3 rounded-xl">
              <span className="text-[10px] text-indigo-700 font-semibold block uppercase tracking-wider">Eficiencia Social</span>
              <div className="text-2xl font-black text-indigo-950 font-sans mt-0.5">
                ${totalWelfare.toFixed(0)}
              </div>
              <p className="text-[10px] text-indigo-600 mt-1 font-medium">Suma de excedentes ({Math.round(consumerSurplus)} C + {Math.round(producerSurplus)} P).</p>
            </div>
          </div>
        ) : (
          /* PRICE CONTROL STATS */
          <div id="control-stats" className="space-y-3">
            <div className={`p-4 rounded-xl border ${discrepancy > 0 ? 'bg-amber-50/40 border-amber-200' : 'bg-red-50/40 border-red-200'}`}>
              <div className="flex items-center justify-between">
                <span className={`text-[11px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded ${
                  discrepancy > 0 ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                }`}>
                  {discrepancy > 0 ? 'Excedente de Oferta' : 'Escasez de Mercancía'}
                </span>
                <span className="text-xs font-mono font-bold">
                  Diferencia: {Math.abs(Math.round(discrepancy))} unidades
                </span>
              </div>
              
              <p className="text-xs text-slate-700 mt-2 leading-relaxed">
                {discrepancy > 0 ? (
                  <span>
                    El precio fijado de <strong>${priceControlValue}</strong> es muy elevado para los compradores. Los productores quieren vender <strong>{Math.round(qSuppliedAtCtrl)} u.</strong>, pero la gente solo demanda comprar <strong>{Math.round(qDemandedAtCtrl)} u.</strong> Queda mercancía sin vender en las bodegas.
                  </span>
                ) : (
                  <span>
                    El precio fijado de <strong>${priceControlValue}</strong> es demasiado barato. Los consumidores demandan comprar <strong>{Math.round(qDemandedAtCtrl)} u.</strong> pero a los fabricantes no les conviene y solo ofrecen fabricar <strong>{Math.round(qSuppliedAtCtrl)} u.</strong> Se generan largas filas y desabasto.
                  </span>
                )}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-blue-50/30 border border-blue-100 p-3 rounded-xl">
                <span className="text-[10px] text-blue-600 font-semibold block uppercase">Demanda a este precio</span>
                <div className="text-xl font-bold text-blue-900 mt-0.5">
                  {Math.round(qDemandedAtCtrl)} unidades
                </div>
              </div>
              <div className="bg-emerald-50/30 border border-emerald-100 p-3 rounded-xl">
                <span className="text-[10px] text-emerald-600 font-semibold block uppercase">Oferta a este precio</span>
                <div className="text-xl font-bold text-emerald-900 mt-0.5">
                  {Math.round(qSuppliedAtCtrl)} unidades
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* SECTION 2: EXPLAINER OF SURPLUS / BENEFITS */}
      {showSurpluses && (
        <div id="surplus-explainer-card" className="bg-slate-50 border border-slate-100 p-4 rounded-xl space-y-2 text-xs">
          <h4 id="surplus-subtitle" className="font-bold text-slate-800 flex items-center gap-1">
            <Info className="w-3.5 h-3.5 text-indigo-500" />
            ¿Qué representan los colores del gráfico?
          </h4>
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-blue-600">
                <span className="w-2.5 h-2.5 bg-blue-500/25 border border-blue-500 rounded block" />
                <span>Para Compradores:</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                El <strong>Excedente del Consumidor</strong> (toda el área azul). Representa el dinero extra que los consumidores ahorraron porque estaban dispuestos a pagar más de lo acordado con el mercado. (${Math.round(consumerSurplus)})
              </p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-emerald-600">
                <span className="w-2.5 h-2.5 bg-emerald-500/25 border border-emerald-500 rounded block" />
                <span>Para Vendedores:</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                El <strong>Excedente del Productor</strong> (toda el área verde). Es la ganancia neta o bienestar que los vendedores se quedan porque sus costos de producción eran menores al precio de venta final. (${Math.round(producerSurplus)})
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: CORE ECONOMIC CONCEPTS CHEATSHEET */}
      <div id="cheatsheet" className="bg-indigo-50/20 border border-indigo-100/30 p-4 rounded-xl text-xs space-y-2.5">
        <h4 id="glossary-title" className="font-bold text-indigo-950 flex items-center gap-1">
          <HelpCircle className="w-3.5 h-3.5 text-indigo-600" />
          Acordeón de Conceptos Clave (Glosario)
        </h4>
        <div className="space-y-2 text-[11px] text-slate-600">
          <div>
            <strong className="text-slate-800 font-semibold">📈 Ley de la Demanda:</strong> A mayor precio, la gente compra menos. Por eso la curva de demanda azul baja de izquierda a derecha.
          </div>
          <div>
            <strong className="text-slate-800 font-semibold">📉 Ley de la Oferta:</strong> A mayor precio, los vendedores producen más porque ganan más. Por eso la curva verde sube.
          </div>
          <div>
            <strong className="text-slate-800 font-semibold">🔄 Desplazamientos:</strong> 
            <ul className="list-disc pl-3 mt-1 space-y-0.5">
              <li>Mover curvas a la <strong>DERECHA</strong> significa un incremento (más clientes desean o más productores producen).</li>
              <li>Moverlas a la <strong>IZQUIERDA</strong> representa una disminución (pérdida de interés o encarecimiento técnico).</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
