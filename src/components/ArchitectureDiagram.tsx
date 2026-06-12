import { useState } from 'react';
import { Network, Eye, Server, Shield, Cloud, ArrowRight, Laptop, Radio, Database } from 'lucide-react';

export default function ArchitectureDiagram() {
  const [activeTab, setActiveTab] = useState<'network' | 'security'>('network');

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xs flex flex-col justify-between h-full min-h-[360px]" id="technical-architecture">
      {/* Top Controller Toggles */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-[10px] md:text-xs font-mono text-indigo-400 font-bold uppercase tracking-widest flex items-center gap-1">
            <Server className="w-3.5 h-3.5" /> Technical Topology
          </span>
          <h4 className="text-sm font-semibold text-white">System Architecture Blueprints</h4>
        </div>

        {/* Tab triggers */}
        <div className="flex bg-slate-950 p-1 rounded-xl w-full sm:w-auto self-stretch sm:self-auto shrink-0 justify-center border border-slate-800">
          <button
            onClick={() => setActiveTab('network')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all flex items-center gap-1.5 w-1/2 sm:w-auto justify-center ${
              activeTab === 'network'
                ? 'bg-slate-800 text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Network className="w-3.5 h-3.5 text-sky-400" />
            01 Network Grid
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all flex items-center gap-1.5 w-1/2 sm:w-auto justify-center ${
              activeTab === 'security'
                ? 'bg-slate-800 text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Eye className="w-3.5 h-3.5 text-rose-400" />
            02 CCTV Signal
          </button>
        </div>
      </div>

      {/* Main Diagram Area */}
      <div className="flex-1 flex flex-col md:flex-row gap-6 items-center justify-center">
        {activeTab === 'network' ? (
          /* Network Architecture Layout */
          <div className="w-full flex flex-col justify-between h-full">
            <p className="text-slate-400 text-[11px] leading-relaxed max-w-xl mb-4">
              Starlink high-speed low-latency satellite backhaul. Ensures underserved municipal neighborhoods obtain Gigabit connectivity immune to local fiber blackouts.
            </p>

            {/* Interactive horizontal layout map */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 items-center relative py-4">
              {/* Box 1: Starlink Satellite */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3 flex flex-col items-center text-center relative shadow-xs">
                <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400 mb-2 relative">
                  <Cloud className="w-5 h-5 animate-bounce" />
                  <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-sky-400 animate-pulse"></span>
                </div>
                <h5 className="text-[11px] font-bold text-white leading-tight">Starlink Satellite</h5>
                <span className="text-[9px] text-slate-500 font-mono mt-0.5">Orbital Backhaul</span>
              </div>

              <div className="hidden md:flex justify-center text-slate-600">
                <ArrowRight className="w-5 h-5 animate-pulse" />
              </div>

              {/* Box 2: Local Core Gateway */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3 flex flex-col items-center text-center relative shadow-xs">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 mb-2">
                  <Server className="w-5 h-5" />
                </div>
                <h5 className="text-[11px] font-bold text-white leading-tight">Gigabit Router</h5>
                <span className="text-[9px] text-slate-500 font-mono mt-0.5">Core Gateway</span>
              </div>

              <div className="hidden md:flex justify-center text-slate-600">
                <ArrowRight className="w-5 h-5 animate-pulse" />
              </div>

              {/* Box 3: Public Outputs */}
              <div className="col-span-2 md:col-span-1 bg-slate-950 border border-slate-800 rounded-2xl p-3 flex flex-col items-center text-center relative shadow-xs">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 mb-2 flex gap-1">
                  <Radio className="w-4 h-4 animate-pulse" />
                  <Laptop className="w-4 h-4" />
                </div>
                <h5 className="text-[11px] font-bold text-white leading-tight">Wired & Wi-Fi</h5>
                <span className="text-[9px] text-slate-500 font-mono mt-0.5">End-User Terminals</span>
              </div>
            </div>

            {/* Core specs footer callout */}
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[10px] bg-slate-950/80 border border-slate-800 p-2.5 rounded-xl font-mono">
              <div>
                <span className="text-slate-500 block">Typical Latency</span>
                <span className="text-emerald-400 font-bold">25ms - 45ms</span>
              </div>
              <div className="border-x border-slate-800">
                <span className="text-slate-500 block">Standard Download</span>
                <span className="text-emerald-400 font-bold">120+ Mbps</span>
              </div>
              <div>
                <span className="text-slate-500 block">Wi-Fi Area Radius</span>
                <span className="text-emerald-400 font-bold">Up to 150 meters</span>
              </div>
            </div>
          </div>
        ) : (
          /* CCTV Security Infrastructure Layout */
          <div className="w-full flex flex-col justify-between h-full">
            <p className="text-slate-400 text-[11px] leading-relaxed max-w-xl mb-4">
              Real-time localized video telemetry path. Feeds are encoded locally to standard H.265 compression format, cached on NVR modules, and stream back via dedicated secure tunnels to central observers.
            </p>

            {/* Interactive horizontal layout map */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 items-center relative py-4">
              {/* Box 1: Hardware Perimeter */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3 flex flex-col items-center text-center relative shadow-xs">
                <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 mb-2 relative">
                  <Eye className="w-5 h-5 animate-pulse" />
                </div>
                <h5 className="text-[11px] font-bold text-white leading-tight">IP Cameras</h5>
                <span className="text-[9px] text-slate-500 font-mono mt-0.5">H.265 Infrared Night</span>
              </div>

              <div className="hidden md:flex justify-center text-slate-600">
                <ArrowRight className="w-5 h-5 animate-pulse" />
              </div>

              {/* Box 2: Local Video Storage */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3 flex flex-col items-center text-center relative shadow-xs">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 mb-2">
                  <Database className="w-5 h-5" />
                </div>
                <h5 className="text-[11px] font-bold text-white leading-tight">NVR Storage</h5>
                <span className="text-[9px] text-slate-500 font-mono mt-0.5">Continuous Buffer</span>
              </div>

              <div className="hidden md:flex justify-center text-slate-600">
                <ArrowRight className="w-5 h-5 animate-pulse" />
              </div>

              {/* Box 3: Security Headquarters Dispatch */}
              <div className="col-span-2 md:col-span-1 bg-slate-950 border border-slate-800 rounded-2xl p-3 flex flex-col items-center text-center relative shadow-xs">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 mb-2 relative">
                  <Shield className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                </div>
                <h5 className="text-[11px] font-bold text-white leading-tight">HQ Command Desk</h5>
                <span className="text-[9px] text-slate-500 font-mono mt-0.5">Live Remote Dispatch</span>
              </div>
            </div>

            {/* Core specs footer callout */}
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[10px] bg-slate-950/80 border border-slate-800 p-2.5 rounded-xl font-mono">
              <div>
                <span className="text-slate-500 block">Video Quality</span>
                <span className="text-rose-400 font-bold">1440p Quad-HD</span>
              </div>
              <div className="border-x border-slate-800">
                <span className="text-slate-500 block">Storage Cache</span>
                <span className="text-rose-400 font-bold">30 Days Backup</span>
              </div>
              <div>
                <span className="text-slate-500 block">Alert Response</span>
                <span className="text-rose-400 font-bold">Immediate Radio</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
