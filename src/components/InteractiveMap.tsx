import { useState, useEffect } from 'react';
import { INITIAL_HUBS } from '../data';
import { HubNode } from '../types';
import { Wifi, ShieldAlert, Zap, Globe, Compass, RefreshCw, Radio } from 'lucide-react';

export default function InteractiveMap() {
  const [hubs, setHubs] = useState<HubNode[]>(INITIAL_HUBS);
  const [selectedHub, setSelectedHub] = useState<HubNode>(INITIAL_HUBS[0]);
  const [simulationActive, setSimulationActive] = useState(true);

  // Periodic visual simulation of Wi-Fi clients and traffic fluctuation
  useEffect(() => {
    if (!simulationActive) return;

    const interval = setInterval(() => {
      setHubs(prevHubs =>
        prevHubs.map(hub => {
          if (hub.status === 'offline') return hub;
          
          // Randomly change wifi users and traffic load slightly
          const userDelta = Math.floor(Math.random() * 5) - 2; // -2 to +2
          const trafficDelta = parseFloat((Math.random() * 4 - 2).toFixed(1)); // -2 to +2

          const nextUsers = Math.max(2, Math.min(100, hub.activeWifiUsers + userDelta));
          const nextLoad = Math.max(1, Math.min(120, parseFloat((hub.trafficLoad + trafficDelta).toFixed(1))));

          const updated = {
            ...hub,
            activeWifiUsers: nextUsers,
            trafficLoad: nextLoad
          };

          // If this is the currently selected hub, sync the selected state
          if (hub.id === selectedHub.id) {
            setSelectedHub(updated);
          }

          return updated;
        })
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [simulationActive, selectedHub.id]);

  const handleHubSelect = (hub: HubNode) => {
    setSelectedHub(hub);
  };

  const getStatusBadgeColor = (status: 'active' | 'maintenance' | 'offline') => {
    switch (status) {
      case 'active':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'maintenance':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'offline':
        return 'bg-rose-50 text-rose-700 border-rose-200';
    }
  };

  // Coordinates on our stylized SVG map for each of the 5 nodes
  const mapCoordinates: { [key: string]: { x: number; y: number } } = {
    'hub-1': { x: 50, y: 55 },  // Adeiso Central
    'hub-2': { x: 30, y: 25 },  // Anum Apapam
    'hub-3': { x: 25, y: 70 },  // Asuokaw
    'hub-4': { x: 75, y: 40 },  // Mepom
    'hub-5': { x: 60, y: 80 }   // Kwabaa
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch h-full min-h-[380px]" id="interactive-map">
      {/* SVG Stylized Web Command Map */}
      <div className="lg:col-span-7 bg-slate-50 border border-slate-100 rounded-3xl p-4 flex flex-col justify-between relative overflow-hidden shadow-xs">
        {/* Title overlay */}
        <div className="flex justify-between items-center z-10">
          <div>
            <span className="text-[10px] md:text-xs font-mono text-indigo-600 font-bold uppercase tracking-widest flex items-center gap-1">
              <Radio className="w-3.5 h-3.5 animate-pulse" /> Upper West Akim District Grid
            </span>
            <h4 className="text-sm font-semibold text-slate-800">Dynamic Pilot Deployments</h4>
          </div>
          <button 
            onClick={() => setSimulationActive(!simulationActive)} 
            className={`p-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer flex items-center gap-1 ${
              simulationActive 
                ? 'bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100'
                : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
            }`}
          >
            <RefreshCw className={`w-3 h-3 ${simulationActive ? 'animate-spin' : ''}`} />
            {simulationActive ? 'Pause Sim' : 'Live Sim'}
          </button>
        </div>

        {/* Vector SVG District Map */}
        <div className="flex-1 flex items-center justify-center min-h-[220px] relative mt-1 md:mt-2">
          {/* Schematic visual grids */}
          <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1.5px,transparent_1.5px)] [background-size:16px_16px] opacity-60"></div>
          
          <svg viewBox="0 0 100 100" className="w-[85%] h-[85%] drop-shadow-md relative z-10">
            {/* Outline of Upper West Akim District */}
            <path
              d="M 20 20 Q 35 12, 50 15 Q 65 18, 75 10 Q 88 28, 80 45 Q 85 62, 75 75 Q 60 92, 45 85 Q 25 88, 15 70 Q 10 50, 20 20 Z"
              fill="#f1f5f9"
              stroke="#cbd5e1"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Main Roads / Transmission Lines representing connectivity */}
            <path
              d="M 50 15 Q 40 40, 50 55 T 60 80"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="0.8"
              strokeDasharray="2 3"
            />
            <path
              d="M 30 25 Q 45 45, 75 40"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="0.8"
              strokeDasharray="2 3"
            />
            <path
              d="M 25 70 Q 40 60, 50 55"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="0.8"
              strokeDasharray="2 3"
            />

            {/* Connecting radio waves visual effect from Adeiso Cental HQ to outer Hubs */}
            {hubs.map((hub) => {
              if (hub.id === 'hub-1') return null; // HQ Transmitter source
              const hqCoords = mapCoordinates['hub-1'];
              const destCoords = mapCoordinates[hub.id];
              const isSelected = selectedHub.id === hub.id;
              
              return (
                <line
                  key={`link-${hub.id}`}
                  x1={hqCoords.x}
                  y1={hqCoords.y}
                  x2={destCoords.x}
                  y2={destCoords.y}
                  stroke={isSelected ? '#4f46e5' : '#a5b4fc'}
                  strokeWidth={isSelected ? '0.6' : '0.3'}
                  strokeDasharray={hub.status === 'active' ? "1.5 2" : "1 4"}
                  className={hub.status === 'active' ? "animate-pulse" : ""}
                />
              );
            })}

            {/* Hub Placement Pins */}
            {hubs.map((hub) => {
              const coords = mapCoordinates[hub.id];
              const isSelected = selectedHub.id === hub.id;
              const isHQ = hub.id === 'hub-1';

              // Decide node dot visual coloring
              let nodeColor = '#3b82f6'; // Blue
              if (hub.status === 'active') nodeColor = '#10b981'; // Green
              if (hub.status === 'maintenance') nodeColor = '#f59e0b'; // Amber
              if (hub.status === 'offline') nodeColor = '#ef4444'; // Red

              return (
                <g 
                  key={hub.id} 
                  transform={`translate(${coords.x}, ${coords.y})`}
                  className="cursor-pointer"
                  onClick={() => handleHubSelect(hub)}
                >
                  {/* Flashing Pulse Rings for Active Nodes */}
                  {hub.status === 'active' && (
                    <circle
                      r="5.5"
                      fill="none"
                      stroke={nodeColor}
                      strokeWidth="1"
                      className="animate-ping opacity-40 origin-center"
                    />
                  )}

                  {/* Outer shadow / selection ring */}
                  <circle
                    r={isSelected ? "4.5" : "3"}
                    fill={isSelected ? '#ffffff' : nodeColor}
                    stroke={isSelected ? nodeColor : '#ffffff'}
                    strokeWidth={isSelected ? "1.8" : "0.8"}
                    className="transition-all duration-300 shadow-sm hover:r-5"
                  />

                  {/* Node Title Overlay on Hover/Selection */}
                  <g className="opacity-0 hover:opacity-100 transition-opacity duration-200">
                    <rect
                      x="-14"
                      y="-12"
                      width="28"
                      height="7"
                      rx="1"
                      fill="#1e293b"
                      opacity="0.85"
                    />
                    <text
                      x="0"
                      y="-7"
                      fontSize="3.8"
                      fill="#ffffff"
                      textAnchor="middle"
                      fontWeight="bold"
                      className="font-sans"
                    >
                      {hub.name.split(' ')[0]}
                    </text>
                  </g>
                  
                  {/* HQ Star Indicator icon */}
                  {isHQ && (
                    <circle
                      r="1.2"
                      fill="#ffffff"
                    />
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Dynamic map legends */}
        <div className="flex flex-wrap gap-x-4 gap-y-1 justify-center border-t border-slate-100 pt-3 text-[10px] md:text-xs">
          <div className="flex items-center gap-1 text-slate-500">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
            <span>Active Operational</span>
          </div>
          <div className="flex items-center gap-1 text-slate-500">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
            <span>Maintenance</span>
          </div>
          <div className="flex items-center gap-1 text-slate-500">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block"></span>
            <span>Central HQ</span>
          </div>
        </div>
      </div>

      {/* Slide Interactive Command Console Side Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-4">
        {/* Node selector cards list */}
        <div className="space-y-2 max-h-[170px] overflow-y-auto pr-1">
          {hubs.map((hub) => {
            const isSelected = selectedHub.id === hub.id;
            return (
              <div
                key={hub.id}
                onClick={() => handleHubSelect(hub)}
                className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all flex justify-between items-center ${
                  isSelected 
                    ? 'bg-indigo-50/75 border-indigo-200 shadow-xs' 
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="truncate pr-1">
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${
                      hub.status === 'active' ? 'bg-emerald-500 animate-pulse' :
                      hub.status === 'maintenance' ? 'bg-amber-500' : 'bg-rose-500'
                    }`}></span>
                    <h5 className="font-semibold text-slate-800 text-xs truncate">
                      {hub.name}
                    </h5>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 block ml-3">IP: {hub.ipAddress}</span>
                </div>
                
                <span className="text-[10px] text-slate-500 bg-slate-100/80 px-2 py-0.5 rounded-md font-mono shrink-0">
                  {hub.activeWifiUsers} usr
                </span>
              </div>
            );
          })}
        </div>

        {/* Detailed telemetry box for the selected node */}
        <div className="flex-1 bg-slate-900 text-slate-100 border border-slate-800 rounded-3xl p-4 md:p-5 flex flex-col justify-between relative shadow-md">
          {/* Header */}
          <div className="flex justify-between items-start gap-1 pb-1">
            <div>
              <div className="text-[10px] uppercase tracking-wider font-mono text-indigo-400">Selected Node Status</div>
              <h4 className="text-sm md:text-base font-bold text-white truncate">{selectedHub.name}</h4>
              <p className="text-[10.5px] text-slate-400 truncate">{selectedHub.location}</p>
            </div>
            <span className={`px-2 py-0.5 rounded-sm text-[10px] font-medium border uppercase shrink-0 ${getStatusBadgeColor(selectedHub.status)}`}>
              {selectedHub.status}
            </span>
          </div>

          {/* Quick Metrics grid */}
          <div className="grid grid-cols-2 gap-3 my-2.5 md:my-3">
            {/* Wi-Fi metric */}
            <div className="bg-slate-800/65 border border-slate-700/50 rounded-xl p-2.5 flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-indigo-500/20 text-indigo-400">
                <Wifi className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] text-slate-400 block leading-tight">Public Wi-Fi</span>
                <span className="text-xs md:text-sm font-bold font-mono text-white tracking-tight">{selectedHub.activeWifiUsers} Connected</span>
              </div>
            </div>

            {/* Traffic Load metric */}
            <div className="bg-slate-800/65 border border-slate-700/50 rounded-xl p-2.5 flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-sky-500/20 text-sky-400">
                <Globe className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] text-slate-400 block leading-tight">Bandwidth Load</span>
                <span className="text-xs md:text-sm font-bold font-mono text-white tracking-tight">{selectedHub.trafficLoad} Mbps</span>
              </div>
            </div>

            {/* Power Grid source */}
            <div className="bg-slate-800/65 border border-slate-700/50 rounded-xl p-2.5 flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-emerald-500/20 text-emerald-400">
                <Zap className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] text-slate-400 block leading-tight">Power Source</span>
                <span className="text-xs md:text-sm font-semibold text-white truncate inline-block w-full">{selectedHub.powerSource}</span>
              </div>
            </div>

            {/* CCTV Security */}
            <div className="bg-slate-800/65 border border-slate-700/50 rounded-xl p-2.5 flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-red-500/20 text-red-400">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] text-slate-400 block leading-tight">Surveillance</span>
                <span className="text-xs md:text-sm font-semibold text-emerald-400 lowercase tracking-tight">
                  {selectedHub.cctvStatus}
                </span>
              </div>
            </div>
          </div>

          {/* Quick interactive action to simulated test */}
          <div className="text-[10.5px] bg-slate-950/80 p-2 rounded-xl border border-slate-800/60 font-mono text-slate-400 flex items-center justify-between">
            <span className="flex items-center gap-1">
              <Compass className="w-3.5 h-3.5 text-indigo-400" /> Ping check output:
            </span>
            <span className="text-emerald-400 text-xs">OK • latency 12ms</span>
          </div>
        </div>
      </div>
    </div>
  );
}
