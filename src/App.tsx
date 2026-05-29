import { useState } from 'react';
import { InteractiveGraph } from './components/InteractiveGraph';
import { ScenarioCards } from './components/ScenarioCards';
import { QuizSection } from './components/QuizSection';
import { StatsPane } from './components/StatsPane';
import { Scenario } from './types';
import {
  RotateCcw,
  Sliders,
  HelpCircle,
  TrendingDown,
  TrendingUp,
  LineChart,
  BookOpen,
  GraduationCap,
  Sparkles,
  Layers,
  CircleHelp,
  Calculator,
  Flame,
  UserCheck
} from 'lucide-react';

export default function App() {
  // Manual offsets (driven by sliders)
  const [demandShift, setDemandShift] = useState<number>(0);
  const [supplyShift, setSupplyShift] = useState<number>(0);

  // Active scenario tracking
  const [currentScenarioId, setCurrentScenarioId] = useState<string>('base');
  const [scenarioStory, setScenarioStory] = useState<string>(
    'El mercado está en un punto neutral de equilibrio. Puedes mover los controles manuales o activar un escenario.'
  );

  // Advanced analysis tools
  const [priceControlEnabled, setPriceControlEnabled] = useState<boolean>(false);
  const [priceControlValue, setPriceControlValue] = useState<number>(47); // default close to eq
  const [showSurpluses, setShowSurpluses] = useState<boolean>(true);

  // Quiz helper: applies quiz state directly to the model
  const handleApplyQuizShifts = (dShift: number, sShift: number) => {
    setDemandShift(dShift);
    setSupplyShift(sShift);
    setCurrentScenarioId('quiz_custom');
    setScenarioStory(
      'Visualizando los desplazamientos correspondientes a la pregunta del Desafío. ¡Mira cómo interactúa el punto de intersección!'
    );
  };

  // Scenario selection handler
  const handleSelectScenario = (scenario: Scenario) => {
    setDemandShift(scenario.demandShift);
    setSupplyShift(scenario.supplyShift);
    setCurrentScenarioId(scenario.id);
    setScenarioStory(scenario.story);
  };

  // General state reset
  const handleResetDefaults = () => {
    setDemandShift(0);
    setSupplyShift(0);
    setCurrentScenarioId('base');
    setScenarioStory(
      'El mercado está en un punto neutral de equilibrio. Puedes mover los controles manuales o activar un escenario.'
    );
    setPriceControlEnabled(false);
    setPriceControlValue(47);
    setShowSurpluses(true);
  };

  return (
    <div id="app-root-container" className="min-h-screen bg-[#f8fafc] text-slate-900 pb-12 font-sans antialiased selection:bg-indigo-100">
      {/* HEADER DE LA APLICACIÓN */}
      <header id="main-header" className="bg-white border-b border-slate-100 sticky top-0 z-40 backdrop-blur-md bg-white/95">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="bg-indigo-600 text-white p-2 rounded-xl shadow-xs">
              <LineChart className="w-5 h-5" />
            </div>
            <div>
              <h1 id="app-title-h1" className="text-base font-extrabold text-slate-900 tracking-tight">
                Simulador de Oferta y Demanda
              </h1>
              <p className="text-[10.5px] text-slate-500 font-medium">
                Herramienta Interactiva Virtual para Estudiantes de Economía y Preparatoria
              </p>
            </div>
          </div>

          <div id="header-tools" className="flex items-center gap-2">
            <span className="text-[10.5px] font-bold bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full flex items-center gap-1">
              <GraduationCap className="w-3.5 h-3.5" />
              Microeconomía Escolar
            </span>
            <button
              onClick={handleResetDefaults}
              className="flex items-center gap-1 text-slate-600 hover:text-indigo-600 bg-slate-100 hover:bg-indigo-50 border border-slate-200/50 hover:border-indigo-100 rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer transition-all shrink-0"
              title="Restablecer todos los controles a valores de fábrica"
            >
              <RotateCcw className="w-3 h-3" />
              Resetear
            </button>
          </div>
        </div>
      </header>

      {/* CUERPO PRINCIPAL (DISEÑO BENTO) */}
      <main id="main-grid-layout" className="max-w-7xl mx-auto px-4 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* COLUMNA IZQUIERDA: GRÁFICO Y CONTROLES CLAVE (8/12) */}
        <div id="left-column" className="lg:col-span-8 space-y-6">
          
          {/* SECTOR 1: INTERACTIVE MODEL & METRICS SPLIT */}
          <div id="chart-metrics-split" className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            
            {/* GRAPH VIEWPORT (md: 7 Cols) */}
            <div className="md:col-span-7 flex flex-col">
              <InteractiveGraph
                demandShift={demandShift}
                supplyShift={supplyShift}
                priceControlEnabled={priceControlEnabled}
                priceControlValue={priceControlValue}
                setPriceControlValue={setPriceControlValue}
                showSurpluses={showSurpluses}
              />
            </div>

            {/* QUICK STATS & LIVE STORY (md: 5 Cols) */}
            <div className="md:col-span-5 flex flex-col justify-between space-y-4">
              {/* CURRENT STORY BOX */}
              <div id="story-block" className="bg-white border border-slate-100 p-4 rounded-2xl shadow-xs flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
                    Contexto del Mercado Activo
                  </h3>
                  <div className="text-xs leading-relaxed text-slate-700 font-medium">
                    {scenarioStory}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-50 flex flex-wrap items-center gap-2">
                  <div className="text-[10px] text-slate-400 font-bold">Cambio:</div>
                  <div className="flex items-center gap-1.5 text-[10.5px]">
                    <span className="flex items-center font-bold font-mono">
                      Demand:
                      <span className={`ml-1 ${demandShift > 0 ? 'text-blue-600' : demandShift < 0 ? 'text-red-500' : 'text-slate-400'}`}>
                        {demandShift > 0 ? `+${demandShift}` : demandShift}
                      </span>
                    </span>
                    <span className="text-slate-300">|</span>
                    <span className="flex items-center font-bold font-mono">
                      Supply:
                      <span className={`ml-1 ${supplyShift > 0 ? 'text-emerald-600' : supplyShift < 0 ? 'text-red-500' : 'text-slate-400'}`}>
                        {supplyShift > 0 ? `+${supplyShift}` : supplyShift}
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              {/* LIVE EQUILIBRIUM CARD */}
              <div className="bg-indigo-950 text-white p-4 rounded-2xl shadow-md border border-indigo-900 flex flex-col justify-between">
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-widest text-indigo-300 flex items-center gap-1">
                    <Flame className="w-3 h-3 text-amber-400" />
                    Punto de Equilibrio de Mercado
                  </h4>
                  <p className="text-[11px] text-indigo-100/80 mt-1 leading-relaxed">
                    Donde la cantidad demandada (Qd) e iguala a la cantidad ofrecida (Qs).
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-3 pt-2.5 border-t border-indigo-900">
                  <div>
                    <span className="text-[9px] text-indigo-300 block uppercase font-mono font-bold">PRECIO FINAL (P*)</span>
                    <span className="text-lg font-black text-white">
                      ${(15 + 0.6 * Math.max(0, Math.min(100, (85 - 15 + demandShift + supplyShift) / 1.3)) - supplyShift).toFixed(1)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-indigo-300 block uppercase font-mono font-bold">CANTIDAD (Q*)</span>
                    <span className="text-lg font-black text-white">
                      {Math.max(0, Math.min(100, (85 - 15 + demandShift + supplyShift) / 1.3)).toFixed(1)} uds
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* SECTOR 2: TACTILE CONTROLS (SLIDERS BOARD) */}
          <div id="interactive-sliders-panel" className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-50 pb-3">
              <div>
                <h3 className="text-sm font-bold text-gray-800 tracking-tight flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-indigo-600" />
                  Panel de Controles Manuales
                </h3>
                <p className="text-xs text-gray-500">Mueve los reguladores para ver cambios graduales.</p>
              </div>

              {/* FAST SCENARIOS SELECTOR DIRECT OVERLAY */}
              <div className="flex items-center gap-1.5 self-stretch sm:self-auto">
                <span className="text-[10px] uppercase font-bold text-gray-400">Desplazamiento Horizontal</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* SLIDER DEMAND (BLUE CODE) */}
              <div className="bg-blue-50/20 border border-blue-50 p-4 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                    Demanda de los Consumidores
                  </span>
                  <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full ${
                    demandShift > 0 ? 'bg-blue-100 text-blue-800' : demandShift < 0 ? 'bg-red-100 text-red-800' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {demandShift > 0 ? `+${demandShift} (Aumenta)` : demandShift < 0 ? `${demandShift} (Disminuye)` : 'Neutral'}
                  </span>
                </div>

                <div className="pt-2">
                  <input
                    type="range"
                    min="-25"
                    max="25"
                    value={demandShift}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setDemandShift(val);
                      setCurrentScenarioId('custom');
                      setScenarioStory(
                        'Desplazamiento personalizado de Demanda. Al aumentar cambias las preferencias de los compradores.'
                      );
                    }}
                    className="w-full h-1.5 bg-blue-100 hover:bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-600 transition-colors"
                  />
                </div>

                <div className="flex items-center justify-between text-[10px] text-slate-500">
                  <span className="flex items-center gap-0.5"><TrendingDown className="w-3 h-3" /> Izquierda (Menos Deseo)</span>
                  <span className="flex items-center gap-0.5">Derecha (Más Deseo) <TrendingUp className="w-3 h-3" /></span>
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed pt-1 italic">
                  *Factores que mueven la demanda: Gustos del público, ingresos monetarios de las personas, o número de compradores.
                </p>
              </div>

              {/* SLIDER SUPPLY (GREEN CODE) */}
              <div className="bg-emerald-50/20 border border-emerald-50 p-4 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    Oferta de los Productores
                  </span>
                  <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full ${
                    supplyShift > 0 ? 'bg-emerald-100 text-emerald-800' : supplyShift < 0 ? 'bg-red-100 text-red-800' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {supplyShift > 0 ? `+${supplyShift} (Aumenta)` : supplyShift < 0 ? `${supplyShift} (Disminuye)` : 'Neutral'}
                  </span>
                </div>

                <div className="pt-2">
                  <input
                    type="range"
                    min="-25"
                    max="25"
                    value={supplyShift}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setSupplyShift(val);
                      setCurrentScenarioId('custom');
                      setScenarioStory(
                        'Desplazamiento personalizado de Oferta. Un aumento indica factores técnicos benéficos como materias primas económicas.'
                      );
                    }}
                    className="w-full h-1.5 bg-emerald-100 hover:bg-emerald-200 rounded-lg appearance-none cursor-pointer accent-emerald-500 transition-colors"
                  />
                </div>

                <div className="flex items-center justify-between text-[10px] text-slate-500">
                  <span className="flex items-center gap-0.5"><TrendingDown className="w-3 h-3" /> Izquierda (Mayor Costo)</span>
                  <span className="flex items-center gap-0.5">Derecha (Menor Costo) <TrendingUp className="w-3 h-3" /></span>
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed pt-1 italic">
                  *Factores que mueven la oferta: Avances tecnológicos, costo de insumos/energía, tarifas arancelarias, o subsidios gubernamentales.
                </p>
              </div>

            </div>

            {/* ADVANCED ACADEMIC EVALUATORS GRAPH OPTIONS */}
            <div id="advanced-analytics" className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-100">
              
              {/* SURPLUS VISUALIZER CHECKBOX */}
              <label className="flex items-start gap-3 p-3 rounded-xl border border-slate-50 hover:bg-slate-50/50 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showSurpluses}
                  onChange={(e) => setShowSurpluses(e.target.checked)}
                  className="w-4.5 h-4.5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 mt-0.5 cursor-pointer"
                />
                <div className="text-left">
                  <span className="text-xs font-bold text-slate-800 block">Sombra de Beneficios de Bienestar Social</span>
                  <span className="text-[11px] text-slate-500 leading-relaxed block">
                    Ilumina las regiones del Excedente del Consumidor (Azul) y Productor (Verde).
                  </span>
                </div>
              </label>

              {/* PRICE CONTROL / FLOORS & CEILINGS SIMULATOR */}
              <label className="flex items-start gap-3 p-3 rounded-xl border border-slate-50 hover:bg-slate-50/50 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={priceControlEnabled}
                  onChange={(e) => setPriceControlEnabled(e.target.checked)}
                  className="w-4.5 h-4.5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 mt-0.5 cursor-pointer"
                />
                <div className="text-left">
                  <span className="text-xs font-bold text-slate-800 block">Fijar un Control de Precios por Ley</span>
                  <span className="text-[11px] text-slate-500 leading-relaxed block">
                    Añade un límite manual que causa desequilibrios de mercado (como Escasez o Excedente).
                  </span>
                </div>
              </label>

            </div>

            {/* CONTROLES DE LA LÍNEA DE PRECIOS IMPUESTA */}
            {priceControlEnabled && (
              <div id="price-control-slider-subpane" className="bg-purple-50/25 border border-purple-100 p-4 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-purple-900 flex items-center gap-1.5">
                    Regulación Legal: Precio Máximo o Mínimo
                  </span>
                  <div className="text-xs font-bold text-purple-700 bg-white border border-purple-100 px-3 py-1 rounded-full">
                    Precio Controlado: ${priceControlValue}
                  </div>
                </div>

                <div className="pt-1.5">
                  <input
                    type="range"
                    min="10"
                    max="90"
                    value={priceControlValue}
                    onChange={(e) => setPriceControlValue(Number(e.target.value))}
                    className="w-full h-1.5 bg-purple-100 rounded-lg appearance-none cursor-pointer accent-purple-600"
                  />
                </div>

                <div className="flex items-center justify-between text-[10px] text-purple-600/80">
                  <span className="font-semibold">Precio Barato (Estimula Demanda, causa Escasez)</span>
                  <span className="font-semibold">Precio Caro (Estimula Oferta, causa Excedente)</span>
                </div>

                <div className="text-[10.5px] text-purple-950 bg-white/70 border border-purple-100/50 p-2.5 rounded-lg leading-relaxed">
                  <strong>💡 Concepto académico:</strong> Los <em>precios máximos</em> (fijados debajo del equilibrio) buscan proteger al consumidor pero a veces inician escasez de mercancías. Los <em>precios mínimos</em> (así como salarios mínimos, fijados arriba) buscan proteger productores pero a veces disminuyen la venta de mercancías.
                </div>
              </div>
            )}

          </div>

          {/* SECTOR 3: CALULATION METRICS ANALYSIS CARD (PROPORTIONAL SIZE) */}
          <StatsPane
            demandShift={demandShift}
            supplyShift={supplyShift}
            priceControlEnabled={priceControlEnabled}
            priceControlValue={priceControlValue}
            showSurpluses={showSurpluses}
          />
        </div>

        {/* COLUMNA DERECHA: ESCENARIOS Y QUIZ DE PRÁCTICA (4/12) */}
        <div id="right-column" className="lg:col-span-4 space-y-6">
          
          {/* SCENARIOS TRIGGER GRID */}
          <ScenarioCards
            currentScenarioId={currentScenarioId}
            onSelectScenario={handleSelectScenario}
          />

          {/* TRIVIA/QUIZ EVALUATOR */}
          <QuizSection onApplyQuizShifts={handleApplyQuizShifts} />

          {/* USER HELP CARD ON HOW TO USE THE SIMULATOR */}
          <div id="instruction-checklist" className="bg-emerald-50/30 border border-emerald-100/50 p-5 rounded-2xl flex items-start gap-3">
            <UserCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-left text-xs leading-relaxed">
              <h4 className="font-bold text-emerald-950 mb-1">¿Cómo usar este simulador?</h4>
              <ul className="space-y-1.5 text-[11px] text-emerald-900/95 list-none pr-1">
                <li className="flex items-start gap-1">
                  <span className="text-emerald-500 font-bold shrink-0">1.</span>
                  <span><strong>Desplaza:</strong> Usa los sliders para experimentar deslizamientos manuales de Demanda y Oferta.</span>
                </li>
                <li className="flex items-start gap-1">
                  <span className="text-emerald-500 font-bold shrink-0">2.</span>
                  <span><strong>Escenarios:</strong> Haz clic en uno de los eventos reales del mundo de la economía para modelar un efecto específico en un clic.</span>
                </li>
                <li className="flex items-start gap-1">
                  <span className="text-emerald-500 font-bold shrink-0">3.</span>
                  <span><strong>Controles:</strong> Activa el control de precios, arrastra la línea púrpura directamente en el gráfico, ¡y observa el desabasto al instante!</span>
                </li>
              </ul>
            </div>
          </div>

        </div>

      </main>
    </div>
  );
}
