import React from 'react';
import { SCENARIOS, Scenario } from '../types';
import * as Icons from 'lucide-react';

interface ScenarioCardsProps {
  currentScenarioId: string;
  onSelectScenario: (scenario: Scenario) => void;
}

export const ScenarioCards: React.FC<ScenarioCardsProps> = ({
  currentScenarioId,
  onSelectScenario,
}) => {
  // Dynamically map icon names
  const renderIcon = (iconName: string, colorClass: string) => {
    // Falls back to a generic icon if any typo
    const IconComponent = (Icons as any)[iconName] || Icons.HelpCircle;
    return <IconComponent className={`w-4 h-4 ${colorClass}`} />;
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Mercado':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Clima':
        return 'bg-sky-50 text-sky-700 border-sky-100';
      case 'Gubernamental':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Tecnología':
        return 'bg-purple-50 text-purple-700 border-purple-100';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-100';
    }
  };

  const getIconColor = (id: string) => {
    switch (id) {
      case 'base': return 'text-slate-500';
      case 'viral_campaign': return 'text-amber-500';
      case 'crop_destroy': return 'text-sky-500';
      case 'government_subsidy': return 'text-emerald-500';
      case 'obsolesence': return 'text-rose-500';
      case 'super_robots': return 'text-indigo-500';
      case 'inflation_crisis': return 'text-red-500';
      default: return 'text-slate-500';
    }
  };

  return (
    <div id="scenarios-panel" className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
      <div className="mb-4">
        <h3 id="scenarios-title" className="text-base font-bold text-gray-800 tracking-tight flex items-center gap-1.5">
          <Icons.Bookmark className="w-5 h-5 text-indigo-500" />
          Escenarios del Mundo Real
        </h3>
        <p className="text-xs text-gray-500 mt-0.5">
          Selecciona un evento histórico o ficticio para ver cómo reaccionan las curvas económicas en el mercado.
        </p>
      </div>

      <div id="scenarios-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 max-h-[460px] overflow-y-auto pr-1">
        {SCENARIOS.map((scenario) => {
          const isSelected = scenario.id === currentScenarioId;
          return (
            <button
              key={scenario.id}
              onClick={() => onSelectScenario(scenario)}
              className={`flex flex-col text-left p-3.5 rounded-xl border transition-all duration-200 outline-none select-none relative overflow-hidden ${
                isSelected
                  ? 'border-indigo-500 bg-indigo-50/20 shadow-xs'
                  : 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50/30'
              }`}
            >
              {/* Highlight bar for selected card */}
              {isSelected && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 rounded-l" />
              )}

              <div className="flex items-center justify-between gap-2 w-full mb-1">
                <span className={`text-[9.5px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full border ${getCategoryColor(scenario.category)}`}>
                  {scenario.category}
                </span>

                <div className="flex items-center gap-1 text-[11px] text-gray-400 font-mono">
                  {scenario.demandShift !== 0 && (
                    <span className={scenario.demandShift > 0 ? 'text-blue-500 font-bold' : 'text-blue-400 font-bold'}>
                      D {scenario.demandShift > 0 ? '→' : '←'}
                    </span>
                  )}
                  {scenario.supplyShift !== 0 && (
                    <span className={scenario.supplyShift > 0 ? 'text-emerald-500 font-bold' : 'text-emerald-400 font-bold'}>
                      S {scenario.supplyShift > 0 ? '→' : '←'}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-2.5 mt-1">
                <div className={`p-1.5 rounded-lg bg-slate-50 ${isSelected ? 'bg-indigo-50' : ''}`}>
                  {renderIcon(scenario.icon, getIconColor(scenario.id))}
                </div>
                <div>
                  <h4 className={`text-xs font-bold leading-tight ${isSelected ? 'text-indigo-950' : 'text-slate-800'}`}>
                    {scenario.title}
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                    {scenario.description}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
