import { useState } from 'react';
import { BUDGET_COMPONENTS } from '../data';
import { HubComponent } from '../types';
import { Monitor, Wifi, Eye, Sun, Armchair, GraduationCap, DollarSign, Calculator, HelpCircle } from 'lucide-react';

interface ComponentActiveState {
  [key: string]: boolean;
}

export default function BudgetCalculator() {
  const [currency, setCurrency] = useState<'GHS' | 'USD'>('GHS');
  const [hubCount, setHubCount] = useState<number>(5);
  const [activeComponents, setActiveComponents] = useState<ComponentActiveState>({
    computers: true,
    networking: true,
    cctv: true,
    solar: true,
    furniture: true,
    training: true,
  });

  // GHS to USD conversion rate (approximate 2026 value)
  const EXCHANGE_RATE = 15.2;

  // Map icon strings to Lucide components
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Monitor': return <Monitor className="w-5 h-5 text-indigo-600" />;
      case 'Wifi': return <Wifi className="w-5 h-5 text-sky-600" />;
      case 'Cctv': return <Eye className="w-5 h-5 text-rose-600" />;
      case 'Sun': return <Sun className="w-5 h-5 text-amber-600" />;
      case 'Armchair': return <Armchair className="w-5 h-5 text-emerald-600" />;
      case 'GraduationCap': return <GraduationCap className="w-5 h-5 text-indigo-600" />;
      default: return <Calculator className="w-5 h-5" />;
    }
  };

  const toggleComponent = (id: string) => {
    setActiveComponents(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const getCost = (cedis: number) => {
    if (currency === 'GHS') {
      return cedis;
    }
    return Math.round(cedis / EXCHANGE_RATE);
  };

  const formatCurrency = (val: number) => {
    if (currency === 'GHS') {
      return `₵${val.toLocaleString()}`;
    }
    return `$${val.toLocaleString()}`;
  };

  // Calculate sum of active elements
  const singleHubTotal = BUDGET_COMPONENTS.reduce((sum, item) => {
    return sum + (activeComponents[item.id] ? item.costCedis : 0);
  }, 0);

  const totalProjectBudget = singleHubTotal * hubCount;

  return (
    <div className="bg-white border border-slate-100 rounded-3xl p-4 md:p-6 shadow-xs flex flex-col justify-between h-full min-h-[420px]" id="budget-calculator">
      {/* Configuration Header Row */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center border-b border-slate-100 pb-4 mb-4">
        <div>
          <span className="text-[10px] md:text-xs font-mono text-rose-500 font-bold uppercase tracking-widest flex items-center gap-1">
            <Calculator className="w-3.5 h-3.5" /> Budget Sandbox Mode
          </span>
          <h4 className="text-sm font-semibold text-slate-800">Custom Investment Planning</h4>
        </div>

        {/* Currency Selector */}
        <div className="flex bg-slate-100 p-1 rounded-xl w-full sm:w-auto self-stretch sm:self-auto shrink-0 justify-center">
          <button
            onClick={() => setCurrency('GHS')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all w-1/2 sm:w-auto ${
              currency === 'GHS'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            ₵ Ghanaian Cedi (GHS)
          </button>
          <button
            onClick={() => setCurrency('USD')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all w-1/2 sm:w-auto ${
              currency === 'USD'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            $ USD Converter
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch flex-1">
        {/* Left Side: Modular components checklist */}
        <div className="md:col-span-8 space-y-2.5 max-h-[300px] md:max-h-[380px] overflow-y-auto pr-1">
          {BUDGET_COMPONENTS.map((item) => {
            const isActive = activeComponents[item.id];
            return (
              <div
                key={item.id}
                onClick={() => toggleComponent(item.id)}
                className={`p-3 rounded-2xl border text-left cursor-pointer transition-all duration-200 flex items-start gap-3 relative overflow-hidden ${
                  isActive
                    ? 'bg-white border-slate-200 hover:bg-slate-50/50 hover:border-slate-300'
                    : 'bg-slate-50/70 border-slate-200/50 opacity-60 grayscale'
                }`}
              >
                {/* Visual Active Strip Indicator */}
                {isActive && (
                  <div className="absolute top-0 bottom-0 left-0 w-1 bg-indigo-600 rounded-l-full"></div>
                )}

                <div className="p-2 bg-slate-100 rounded-xl shrink-0 mt-0.5">
                  {getIconComponent(item.icon)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-1">
                    <h5 className="font-semibold text-slate-800 text-xs md:text-sm">
                      {item.name}
                    </h5>
                    <span className="font-mono text-xs font-bold text-slate-900 ml-2">
                      {formatCurrency(getCost(item.costCedis))}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-normal line-clamp-2 mt-0.5">
                    {item.description}
                  </p>
                </div>

                {/* Custom toggle circle indicator */}
                <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-1 transition-all ${
                  isActive ? 'bg-indigo-600 border-indigo-600' : 'bg-white border-slate-300'
                }`}>
                  {isActive && <div className="w-1.5 h-1.5 rounded-full bg-white"></div>}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Side: Total calculations & Slide metrics */}
        <div className="md:col-span-4 bg-slate-50 border border-slate-100 rounded-3xl p-4 md:p-5 flex flex-col justify-between gap-4 shadow-2xs">
          {/* Hub Deployments Count Configurator */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <label htmlFor="hub-slider" className="hover:text-indigo-600 cursor-pointer">Hub Locations</label>
              <span className="font-sans font-bold bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full text-[10px]">
                {hubCount} Sites
              </span>
            </div>
            <input
              id="hub-slider"
              type="range"
              min="1"
              max="15"
              value={hubCount}
              onChange={(e) => setHubCount(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-[9px] text-slate-400 font-mono">
              <span>1 Node (Single)</span>
              <span>15 Nodes (District-wide)</span>
            </div>
          </div>

          {/* Quick graphical visual of the active budget weight */}
          <div className="pt-2">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-mono block mb-2">Cost Weights</span>
            <div className="h-4 w-full bg-slate-200 rounded-full flex overflow-hidden">
              {BUDGET_COMPONENTS.map((item, idx) => {
                if (!activeComponents[item.id]) return null;
                const weight = item.costCedis / singleHubTotal;
                const colorPalette = [
                  'bg-indigo-500', // Computers
                  'bg-sky-500',    // Networking
                  'bg-rose-500',   // CCTV
                  'bg-amber-500',  // Solar
                  'bg-emerald-500',// Furniture
                  'bg-indigo-400', // Training
                ];
                return (
                  <div
                    key={`bar-${item.id}`}
                    style={{ width: `${weight * 100}%` }}
                    className={`h-full transition-all duration-300 ${colorPalette[idx % colorPalette.length]}`}
                    title={`${item.name}: ${Math.round(weight * 100)}%`}
                  ></div>
                );
              })}
            </div>
          </div>

          {/* Large display totals */}
          <div className="pt-3 border-t border-slate-100 space-y-3.5">
            <div>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Cost per Single Hub:</span>
              <div className="text-base md:text-lg font-extrabold text-slate-700 tracking-tight mt-0.5">
                {formatCurrency(getCost(singleHubTotal))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-2xl p-3.5 border border-slate-800 relative overflow-hidden shadow-sm">
              <span className="text-[10px] text-indigo-300 uppercase tracking-widest font-mono font-medium">District Project Total:</span>
              <div className="text-lg md:text-xl font-black text-white tracking-tight mt-0.5 leading-none">
                {formatCurrency(getCost(totalProjectBudget))}
              </div>
              <p className="text-[10px] text-indigo-200/85 mt-2 font-serif italic">
                Aligned with Upper West Akim Assembly digital budgets.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
