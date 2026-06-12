import { useState } from 'react';
import { TIMELINE_PHASES } from '../data';
import { Compass, Hammer, Activity, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function TimelineWidget() {
  const [selectedPhase, setSelectedPhase] = useState<number>(1);

  const getPhaseIcon = (iconName: string, active: boolean) => {
    const iconClass = active ? 'text-white' : 'text-slate-400';
    switch (iconName) {
      case 'Compass':
        return <Compass className={`w-5 h-5 ${iconClass}`} />;
      case 'Hammer':
        return <Hammer className={`w-5 h-5 ${iconClass}`} />;
      case 'Activity':
        return <Activity className={`w-5 h-5 ${iconClass}`} />;
      default:
        return <Calendar className={`w-5 h-5 ${iconClass}`} />;
    }
  };

  const getPhaseClasses = (phaseNum: number) => {
    const isSelected = selectedPhase === phaseNum;
    if (isSelected) {
      switch (phaseNum) {
        case 1:
          return 'bg-indigo-600 border-indigo-600 shadow-md text-white';
        case 2:
          return 'bg-sky-600 border-sky-600 shadow-md text-white';
        case 3:
          return 'bg-emerald-600 border-emerald-600 shadow-md text-white';
        default:
          return 'bg-slate-800 border-slate-800 text-white';
      }
    }
    return 'bg-white border-slate-200 hover:border-slate-300 text-slate-700';
  };

  const getCurrentColorHex = () => {
    switch (selectedPhase) {
      case 1: return 'text-indigo-600 border-indigo-100 bg-indigo-50/50';
      case 2: return 'text-sky-600 border-sky-100 bg-sky-50/50';
      case 3: return 'text-emerald-600 border-emerald-100 bg-emerald-50/50';
      default: return 'text-slate-600 border-slate-100 bg-slate-50';
    }
  };

  const getHeadingColorClasses = () => {
    switch (selectedPhase) {
      case 1: return 'text-indigo-700';
      case 2: return 'text-sky-700';
      case 3: return 'text-emerald-700';
      default: return 'text-slate-800';
    }
  };

  const activePhase = TIMELINE_PHASES.find(p => p.phaseNum === selectedPhase) || TIMELINE_PHASES[0];

  return (
    <div className="bg-white border border-slate-100 rounded-3xl p-4 md:p-6 shadow-xs flex flex-col justify-between h-full min-h-[380px]" id="implementation-timeline">
      {/* Title */}
      <div className="border-b border-slate-100 pb-3 mb-4">
        <span className="text-[10px] md:text-xs font-mono text-indigo-600 font-bold uppercase tracking-widest flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5" /> 9-Month Roadmap
        </span>
        <h4 className="text-sm font-semibold text-slate-800">Operational Phase-Gates</h4>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch flex-1">
        {/* Left column: Phase Selectors Stack */}
        <div className="md:col-span-5 flex flex-col justify-center gap-3">
          {TIMELINE_PHASES.map((phase) => {
            const isSelected = selectedPhase === phase.phaseNum;
            return (
              <button
                key={phase.phaseNum}
                onClick={() => setSelectedPhase(phase.phaseNum)}
                className={`p-3 rounded-2xl border text-left cursor-pointer transition-all flex items-center gap-3.5 w-full ${getPhaseClasses(phase.phaseNum)}`}
              >
                <div className={`p-2.5 rounded-xl ${
                  isSelected 
                    ? 'bg-white/15' 
                    : 'bg-slate-50 text-slate-600 border border-slate-200/50'
                }`}>
                  {getPhaseIcon(phase.icon, isSelected)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline">
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${
                      isSelected ? 'text-white/80' : 'text-slate-400 font-mono'
                    }`}>
                      {phase.months}
                    </span>
                    {isSelected && (
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                    )}
                  </div>
                  <h5 className="font-extrabold text-xs md:text-sm tracking-tight mt-0.5 truncate leading-tight">
                    {phase.title}
                  </h5>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right column: Target Actions Board */}
        <div className="md:col-span-7 flex flex-col justify-between">
          <div className={`rounded-2xl border p-4 flex-1 flex flex-col justify-between ${getCurrentColorHex()}`}>
            <div className="space-y-3.5">
              <div className="flex justify-between items-center pb-2.5 border-b border-black/5">
                <h5 className={`font-bold text-sm tracking-tight ${getHeadingColorClasses()}`}>
                  Core Delivery Action Tasks
                </h5>
                <span className="text-[10px] font-mono uppercase bg-black/5 px-2 py-0.5 rounded-md font-semibold">
                  Status: Scheduled
                </span>
              </div>

              {/* Task Items list */}
              <div className="space-y-2.5">
                {activePhase.tasks.map((task, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-[11.5px] text-slate-600 leading-snug">
                    <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${getHeadingColorClasses()}`} />
                    <span>{task}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Micro visual timeline track */}
            <div className="pt-4 border-t border-black/5 mt-4 flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span className="flex items-center gap-1">
                Phase Progress Track:
              </span>
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${selectedPhase >= 1 ? 'bg-indigo-600' : 'bg-slate-200'}`}></span>
                <ArrowRight className="w-2.5 h-2.5 text-slate-300" />
                <span className={`w-2 h-2 rounded-full ${selectedPhase >= 2 ? 'bg-sky-600' : 'bg-slate-200'}`}></span>
                <ArrowRight className="w-2.5 h-2.5 text-slate-300" />
                <span className={`w-2 h-2 rounded-full ${selectedPhase >= 3 ? 'bg-emerald-600' : 'bg-slate-200'}`}></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
