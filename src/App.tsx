/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { SLIDES_DATA } from './data';
import { Slide } from './types';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  RotateCcw,
  Maximize2,
  Minimize2,
  Tv,
  FileText,
  UserCheck,
  Search,
  Settings,
  Moon,
  Sun,
  Layers,
  Cpu,
  Monitor,
  Wifi,
  Eye,
  GraduationCap,
  Sparkles,
  Info,
  ExternalLink,
  ChevronDown,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Import our interactive widgets
import InteractiveMap from './components/InteractiveMap';
import BudgetCalculator from './components/BudgetCalculator';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import TimelineWidget from './components/TimelineWidget';

export default function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playInterval, setPlayInterval] = useState<number>(8); // default 8 seconds per slide
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');
  const [showNotes, setShowNotes] = useState<boolean>(true);
  const [playerMode, setPlayerMode] = useState<'slideshow' | 'report'>('slideshow');
  
  // Slide 4 active component inspector state
  const [selectedSubComponent, setSelectedSubComponent] = useState<string>('all');

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  // Categories list for quick filtering
  const categories = ['All', 'Introduction', 'Overview', 'Infrastructure', 'Finance', 'Operations', 'Engineering'];

  // Handle slide navigation logic
  const nextSlide = useCallback(() => {
    setCurrentSlideIndex((prevIndex) => 
      prevIndex === SLIDES_DATA.length - 1 ? 0 : prevIndex + 1
    );
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlideIndex((prevIndex) => 
      prevIndex === 0 ? SLIDES_DATA.length - 1 : prevIndex - 1
    );
  }, []);

  const restartPresentation = () => {
    setCurrentSlideIndex(0);
    setIsPlaying(false);
  };

  // Autoplay intervals
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, playInterval * 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isPlaying, playInterval, nextSlide]);

  // Keyboard navigation listeners
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (playerMode !== 'slideshow') return;
      
      switch (event.key) {
        case 'ArrowRight':
        case 'Space':
          event.preventDefault();
          nextSlide();
          break;
        case 'ArrowLeft':
          event.preventDefault();
          prevSlide();
          break;
        case 'Home':
          event.preventDefault();
          setCurrentSlideIndex(0);
          break;
        case 'End':
          event.preventDefault();
          setCurrentSlideIndex(SLIDES_DATA.length - 1);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, playerMode]);

  // Handle search & category filters
  const filteredSlides = SLIDES_DATA.filter((slide) => {
    const matchesSearch = slide.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (slide.subtitle && slide.subtitle.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          slide.presenterNotes.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = activeCategoryFilter === 'All' || slide.category === activeCategoryFilter;
    
    return matchesSearch && matchesCategory;
  });

  const activeSlide: Slide = SLIDES_DATA[currentSlideIndex];

  // Fullscreen toggle handler
  const toggleFullscreen = () => {
    if (!canvasRef.current) return;

    if (!document.fullscreenElement) {
      canvasRef.current.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Monitor screen fullscreen state changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Set selected subcomponent details on slide 4
  const getSubComponentDetail = () => {
    switch (selectedSubComponent) {
      case 'ict':
        return {
          title: "ICT Literacy Lab Core Equipment",
          specs: ["10 Custom Dual-Core CPU Thin-clients", "1 Gigabit Switch routing", "Interactive Smart Whiteboard System", "Pre-installed digital education & coding packages", "Individual headphone suites"],
          badge: "Educational Hub"
        };
      case 'power':
        return {
          title: "Solar PV Photovoltaic Infrastructure",
          specs: ["3.2 kWp Monocrystalline Solar Array", "Hybrid 5kVA Charge MPPT Controller", "4x 200Ah Deep Cycle Gel Battery Banks", "Automatic source grid transfer switches (dumb generator/power utility failover)"],
          badge: "Renewable Grid"
        };
      case 'cctv':
        return {
          title: "High-Resolution Edge Surveillance Setup",
          specs: ["4x 4MP Infrared Outdoor Bullet Cameras", "2x 4MP Indoor Wide-Angle Dome Cameras", "16-Channel local Network Video Recorder (NVR)", "Dual SATA NAS-grade 6TB arrays (30 days loop recall)"],
          badge: "Perimeter Security"
        };
      case 'wifi':
        return {
          title: "Municipal Starlink Hotspot Backbone",
          specs: ["Starlink Gen 3 Enterprise Dish system", "Uncapped low-latency business tier access", "2x Weatherproof High-gain Omni-directional APs", "Customized mobile money captive portal gateway option"],
          badge: "Broadband Wi-Fi"
        };
      default:
        return {
          title: "Select any component to inspect specific equipment cargo",
          specs: ["Each hub is deployed inside a standardized architectural secure building footprint built with sustainable modular cooling and automated environmental monitoring."],
          badge: "Full Suite Overview"
        };
    }
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'} transition-colors duration-300 flex flex-col font-sans`} id="main-presenter-shell">
      {/* Upper Navigation Command Bar */}
      <header className={`px-4 py-3 md:px-6 border-b flex flex-col md:flex-row gap-4 items-center justify-between ${
        isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
      } sticky top-0 z-40 backdrop-blur-xs`}>
        {/* Branding Title */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-600 text-white rounded-xl shadow-md shrink-0">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm md:text-base font-black tracking-tight flex items-center gap-1.5 leading-none">
              Upper West Akim District Assembly
              <span className="text-[10px] uppercase font-mono font-bold bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-sm shrink-0">
                Briefing Deck
              </span>
            </h1>
            <p className="text-[10.5px] text-slate-400 mt-1">Smart Community Tech & Security Hubs Deployment Initiative</p>
          </div>
        </div>

        {/* Global Player View Mode & Theme Adjusters */}
        <div className="flex flex-wrap items-center gap-3 justify-end w-full md:w-auto">
          {/* Preset player modes selection */}
          <div className="flex bg-slate-100/80 dark:bg-slate-950 p-1 rounded-xl border dark:border-slate-800">
            <button
              onClick={() => setPlayerMode('slideshow')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all flex items-center gap-1.5 ${
                playerMode === 'slideshow'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
              }`}
            >
              <Tv className="w-3.5 h-3.5 text-indigo-500" />
              Slides Player
            </button>
            <button
              onClick={() => setPlayerMode('report')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all flex items-center gap-1.5 ${
                playerMode === 'report'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-rose-500" />
              Briefing Report Mode
            </button>
          </div>

          {/* Theme Toggler Buttons */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-xl border hover:bg-slate-100 dark:hover:bg-slate-800 transition-all text-slate-500 dark:text-slate-400 cursor-pointer"
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          
          <a
            href="https://ais-dev-wxb7l5mpqjaip7rydfyfag-916776479265.europe-west2.run.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 font-semibold border border-indigo-200 dark:border-indigo-900 px-3 py-1.5 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 flex items-center gap-1 cursor-pointer"
          >
            Live Site <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </header>

      {playerMode === 'slideshow' ? (
        /* ==================== 1. SLIDESHOW PRESENTATION VIEW ==================== */
        <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 gap-0 items-stretch min-h-[calc(100vh-120px)]">
          
          {/* Thumbnails desk sidebar drawer (Col 1-3) */}
          <aside className={`xl:col-span-3 border-r h-full p-4 flex flex-col justify-between max-h-[85vh] overflow-y-auto ${
            isDarkMode ? 'bg-slate-900/45 border-slate-800' : 'bg-slate-50/50 border-slate-200'
          }`}>
            <div className="space-y-4">
              {/* Sidebar Search */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-3.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search slides & notes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-9 pr-3 py-2.5 rounded-xl text-xs border transition-all ${
                    isDarkMode 
                      ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500 focus:border-indigo-500' 
                      : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400 focus:border-indigo-600'
                  }`}
                />
              </div>

              {/* Sidebar Category Quick Tabs */}
              <div className="flex flex-wrap gap-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setActiveCategoryFilter(cat);
                      // Snap to first match
                      const firstMatch = SLIDES_DATA.findIndex(s => cat === 'All' || s.category === cat);
                      if (firstMatch !== -1) setCurrentSlideIndex(firstMatch);
                    }}
                    className={`px-2 py-1 rounded-md text-[10px] font-bold tracking-tight cursor-pointer ${
                      activeCategoryFilter === cat
                        ? 'bg-indigo-600 text-white'
                        : isDarkMode
                          ? 'bg-slate-800 text-slate-400 hover:text-white'
                          : 'bg-slate-200 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Slides Grid list */}
              <div className="space-y-2 mt-2">
                <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold block mb-1">
                  Presentation Deck ({filteredSlides.length} slides)
                </span>
                
                {filteredSlides.map((slide, idx) => {
                  const originalIndex = SLIDES_DATA.findIndex(s => s.id === slide.id);
                  const isSelected = originalIndex === currentSlideIndex;

                  return (
                    <button
                      key={slide.id}
                      onClick={() => setCurrentSlideIndex(originalIndex)}
                      className={`w-full text-left p-3 rounded-2xl border transition-all duration-150 cursor-pointer flex items-start gap-3 relative ${
                        isSelected
                          ? isDarkMode 
                            ? 'bg-indigo-950/40 border-indigo-500 text-white shadow-md'
                            : 'bg-white border-slate-300 shadow-md text-slate-900'
                          : isDarkMode
                            ? 'bg-transparent border-transparent hover:border-slate-800 text-slate-400'
                            : 'bg-transparent border-transparent hover:border-slate-200 text-slate-600'
                      }`}
                    >
                      {/* Left vertical border for active */}
                      {isSelected && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-600 rounded-l-2xl"></div>
                      )}

                      <span className="font-mono text-[10px] bg-slate-100 dark:bg-slate-800 border dark:border-slate-700 px-1.5 py-0.5 rounded-md font-bold shrink-0 mt-0.5">
                        {slide.id}
                      </span>
                      
                      <div className="min-w-0 flex-1">
                        <div className="flex justify-between items-baseline gap-1">
                          <span className="text-[9px] font-mono uppercase tracking-wider text-indigo-500 font-semibold truncate leading-none">
                            {slide.category}
                          </span>
                        </div>
                        <h4 className="font-bold text-xs truncate mt-1 leading-tight tracking-tight">
                          {slide.title}
                        </h4>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Municipal Meta badge in sidebar */}
            <div className={`mt-4 pt-4 border-t dark:border-slate-800 text-[10px] font-mono text-slate-400 space-y-1 ${
              isDarkMode ? 'text-slate-500' : 'text-slate-400'
            }`}>
              <div>Project Sponsor: District Assembly</div>
              <div>Consultancy Phase: Execution</div>
              <div>Last Sync: 2026-06-11</div>
            </div>
          </aside>

          {/* Core Widescreen Slides Canopy Player (Col 4-9) */}
          <main className="xl:col-span-6 p-4 md:p-6 lg:p-8 flex flex-col gap-6 justify-center max-h-[85vh] overflow-y-auto">
            {/* Slide projector frame aspect 16:9 */}
            <div
              ref={canvasRef}
              className={`w-full aspect-video rounded-[36px] overflow-hidden shadow-2xl relative border flex flex-col justify-between transition-all p-6 md:p-8 lg:p-10 ${
                isDarkMode
                  ? 'bg-slate-950 border-slate-800 text-white'
                  : 'bg-white border-slate-100 text-slate-800'
              }`}
              style={{ minHeight: '360px' }}
            >
              {/* Subtle tech matrix graphic decoration */}
              <div className="absolute inset-0 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:20px_20px] opacity-5 pointer-events-none rounded-[36px]"></div>

              {/* Upper Section (Pill and page numbers) */}
              <div className="flex justify-between items-center relative z-10 select-none shrink-0 border-b pb-2 mb-2 border-slate-100 dark:border-slate-900/50">
                <span className="text-[10px] md:text-xs font-mono text-indigo-600 dark:text-indigo-400 font-extrabold uppercase tracking-widest flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" /> {activeSlide.category}
                </span>
                
                <span className="text-[11px] font-mono bg-slate-100/80 dark:bg-slate-900 border dark:border-slate-800 text-slate-500 dark:text-slate-400 px-2.5 py-0.5 rounded-full font-bold">
                  {currentSlideIndex + 1} / {SLIDES_DATA.length}
                </span>
              </div>

              {/* Center Core Presentation Canvas Body */}
              <div className="flex-1 flex flex-col justify-center py-4 relative z-10 w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full flex flex-col justify-between"
                  >
                    
                    {/* ===== CONDITIONAL SLIDE COMPONENT REDIRECT ===== */}

                    {activeSlide.id === 1 ? (
                      /* SLIDE 1: INTRO TITLE SLIDE */
                      <div className="flex flex-col md:flex-row items-center gap-6 justify-between h-full py-4 text-left">
                        <div className="flex-1 space-y-4">
                          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
                            Smart Community <br/>
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-rose-500">
                              Tech & Security Hubs
                            </span>
                          </h2>
                          <div className="w-16 h-1.5 bg-gradient-to-r from-indigo-600 to-rose-500 rounded-full"></div>
                          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 max-w-md font-medium leading-relaxed">
                            Upper West Akim District Assembly Digital Transformation Initiative. Bridging digital spaces and municipal public safety in Ghana.
                          </p>
                        </div>

                        {/* Interactive illustrative SVG right panel */}
                        <div className="w-full md:w-2/5 aspect-square bg-slate-100/60 dark:bg-slate-900 border dark:border-slate-800 rounded-3xl relative flex items-center justify-center overflow-hidden p-6 shadow-sm">
                          {/* Centered Golden Solar Tower Vector representation */}
                          <svg viewBox="0 0 100 100" className="w-[80%] h-[80%]">
                            <line x1="50" y1="90" x2="50" y2="20" stroke="#4f46e5" strokeWidth="2.5" />
                            <polygon points="50,15 35,45 65,45" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1" />
                            {/* Broadcast waves */}
                            <circle cx="50" cy="15" r="5" fill="none" stroke="#4f46e5" strokeWidth="1" className="animate-ping origin-center" />
                            <circle cx="50" cy="15" r="10" fill="none" stroke="#818cf8" strokeWidth="0.8" className="animate-pulse origin-center" />
                            <circle cx="50" cy="15" r="15" fill="none" stroke="#a5b4fc" strokeWidth="0.5" />
                            {/* Base ground and solar panels */}
                            <line x1="10" y1="90" x2="90" y2="90" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
                            <rect x="20" y="80" width="12" height="10" rx="1" fill="#fbbf24" stroke="#d97706" />
                            <rect x="68" y="80" width="12" height="10" rx="1" fill="#0284c7" stroke="#0369a1" />
                          </svg>
                        </div>
                      </div>

                    ) : activeSlide.id === 2 ? (
                      /* SLIDE 2: EXECUTIVE SUMMARY */
                      <div className="space-y-4 h-full flex flex-col justify-center">
                        <div className="text-left mb-2">
                          <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white tracking-tight">{activeSlide.title}</h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{activeSlide.subtitle}</p>
                        </div>

                        {/* Summary Pillars Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                          {/* Card 1 */}
                          <div className="p-4 bg-indigo-50/40 dark:bg-indigo-950/15 border border-indigo-100 dark:border-indigo-900/40 rounded-2xl text-left">
                            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold font-mono text-sm shadow-xs mb-3">
                              01
                            </div>
                            <h4 className="font-extrabold text-xs md:text-sm text-slate-800 dark:text-slate-200">Integrated ICT</h4>
                            <p className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-normal mt-1.5">
                              Five smart community hubs serving technology access, certified training, and remote jobs.
                            </p>
                          </div>

                          {/* Card 2 */}
                          <div className="p-4 bg-rose-50/40 dark:bg-rose-950/15 border border-rose-100 dark:border-rose-900/40 rounded-2xl text-left">
                            <div className="w-8 h-8 rounded-lg bg-rose-600 text-white flex items-center justify-center font-bold font-mono text-sm shadow-xs mb-3">
                              02
                            </div>
                            <h4 className="font-extrabold text-xs md:text-sm text-slate-800 dark:text-slate-200">Enhanced Security</h4>
                            <p className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-normal mt-1.5">
                              Continuous real-time optical networks tracking security corridors back directly to municipal Headquarters.
                            </p>
                          </div>

                          {/* Card 3 */}
                          <div className="p-4 bg-emerald-50/40 dark:bg-emerald-950/15 border border-emerald-100 dark:border-emerald-900/40 rounded-2xl text-left">
                            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold font-mono text-sm shadow-xs mb-3">
                              03
                            </div>
                            <h4 className="font-extrabold text-xs md:text-sm text-slate-800 dark:text-slate-200">Job Creation</h4>
                            <p className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-normal mt-1.5">
                              Immediate tech jobs supporting Ghana’s 24-Hour Economy vision through organized shift deployment.
                            </p>
                          </div>
                        </div>

                        {/* Proposal citation footer */}
                        <p className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-relaxed text-left border-t border-slate-100 dark:border-slate-900 pt-3 italic">
                          Deployment of five Smart Community Tech & Security Hubs across critical districts to enhance digital access, safety, and create permanent careers.
                        </p>
                      </div>

                    ) : activeSlide.id === 3 ? (
                      /* SLIDE 3: INTERACTIVE REGIONAL MAP EMBED */
                      <div className="h-full flex flex-col justify-between">
                        <div className="text-left mb-2">
                          <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white tracking-tight leading-none">{activeSlide.title}</h3>
                          <p className="text-xs text-slate-504 dark:text-slate-400 mt-1">{activeSlide.subtitle}</p>
                        </div>
                        <div className="flex-1 relative overflow-hidden">
                          <InteractiveMap />
                        </div>
                      </div>

                    ) : activeSlide.id === 4 ? (
                      /* SLIDE 4: CORE EQUIPMENT DETAILS & SPECIFICATIONS COMPONENT */
                      <div className="space-y-4 h-full flex flex-col justify-center">
                        <div className="text-left flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                          <div>
                            <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white tracking-tight">{activeSlide.title}</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{activeSlide.subtitle}</p>
                          </div>
                        </div>

                        {/* Small horizontal components tabs */}
                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
                          <button
                            onClick={() => setSelectedSubComponent('all')}
                            className={`px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer border transition-all ${
                              selectedSubComponent === 'all'
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'bg-slate-100/70 dark:bg-slate-905 border-slate-200 dark:border-slate-800 hover:bg-slate-100 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            All Components
                          </button>
                          <button
                            onClick={() => setSelectedSubComponent('ict')}
                            className={`px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer border transition-all flex items-center justify-center gap-1.5 ${
                              selectedSubComponent === 'ict'
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'bg-slate-100/70 dark:bg-slate-905 border-slate-200 dark:border-slate-800 hover:bg-slate-100 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            <Monitor className="w-3.5 h-3.5" /> ICT Lab
                          </button>
                          <button
                            onClick={() => setSelectedSubComponent('power')}
                            className={`px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer border transition-all flex items-center justify-center gap-1.5 ${
                              selectedSubComponent === 'power'
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'bg-slate-100/70 dark:bg-slate-905 border-slate-200 dark:border-slate-800 hover:bg-slate-100 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            <Sun className="w-3.5 h-3.5" /> Solar Power
                          </button>
                          <button
                            onClick={() => setSelectedSubComponent('cctv')}
                            className={`px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer border transition-all flex items-center justify-center gap-1.5 ${
                              selectedSubComponent === 'cctv'
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'bg-slate-100/70 dark:bg-slate-905 border-slate-200 dark:border-slate-800 hover:bg-slate-100 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            <Eye className="w-3.5 h-3.5" /> CCTV Setup
                          </button>
                          <button
                            onClick={() => setSelectedSubComponent('wifi')}
                            className={`px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer border transition-all flex items-center justify-center gap-1.5 ${
                              selectedSubComponent === 'wifi'
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'bg-slate-100/70 dark:bg-slate-905 border-slate-200 dark:border-slate-800 hover:bg-slate-100 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            <Wifi className="w-3.5 h-3.5" /> Wi-Fi Spot
                          </button>
                        </div>

                        {/* Inspector Drawer Card */}
                        <div className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-3xl p-4 text-left shadow-xs">
                          <div className="flex justify-between items-start mb-2 border-b dark:border-slate-800 pb-2">
                            <h4 className="font-extrabold text-xs md:text-sm text-slate-900 dark:text-white">
                              {getSubComponentDetail().title}
                            </h4>
                            <span className="text-[9px] uppercase font-mono font-bold bg-indigo-100 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 px-2 py-0.5 rounded-md shrink-0">
                              {getSubComponentDetail().badge}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mt-2">
                            {getSubComponentDetail().specs.map((spec, idx) => (
                              <div key={idx} className="flex items-center gap-2 text-[10.5px] text-slate-500 dark:text-slate-400">
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 shrink-0"></span>
                                <span className="truncate">{spec}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                    ) : activeSlide.id === 5 ? (
                      /* SLIDE 5: BROADBAND WI-FI SATELLITE LAYERS */
                      <div className="space-y-4 h-full flex flex-col justify-center">
                        <div className="text-left mb-2">
                          <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white tracking-tight">{activeSlide.title}</h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{activeSlide.subtitle}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                          {/* Left text summaries */}
                          <div className="md:col-span-5 space-y-3 text-left">
                            <div className="border-l-4 border-indigo-600 pl-3">
                              <h4 className="text-xs font-extrabold text-slate-800 dark:text-white uppercase tracking-wider">Starlink Backbone</h4>
                              <p className="text-[10.5px] text-slate-500 dark:text-slate-400 mt-0.5">
                                High-gain hardware transceiver connects into local networks spanning 120-150m coverage squares.
                              </p>
                            </div>
                            <div className="border-l-4 border-sky-600 pl-3">
                              <h4 className="text-xs font-extrabold text-slate-800 dark:text-white uppercase tracking-wider">Local Gateway</h4>
                              <p className="text-[10.5px] text-slate-500 dark:text-slate-400 mt-0.5">
                                Central Gigabit routing balances traffic priority, ensuring emergency cameras remain protected.
                              </p>
                            </div>
                          </div>

                          {/* Right visual SVG layers */}
                          <div className="md:col-span-7 bg-slate-50 dark:bg-slate-900/60 border dark:border-slate-800 rounded-3xl p-4 flex flex-col justify-center min-h-[170px]">
                            <div className="space-y-3">
                              <div className="flex justify-between items-center bg-white dark:bg-slate-950 px-3 py-2 rounded-xl border dark:border-slate-800 text-[10.5px]">
                                <span className="font-semibold text-slate-800 dark:text-slate-200">Starlink Base Stations</span>
                                <span className="text-[9.5px] font-mono text-indigo-500 text-right">Satellite Backbone</span>
                              </div>
                              <div className="flex justify-between items-center bg-white dark:bg-slate-950 px-3 py-2 rounded-xl border dark:border-slate-800 text-[10.5px]">
                                <span className="font-semibold text-slate-800 dark:text-slate-200">Local Multi-core Routers</span>
                                <span className="text-[9.5px] font-mono text-sky-500 text-right">Autonomous Gateway</span>
                              </div>
                              <div className="flex justify-between items-center bg-white dark:bg-slate-950 px-3 py-2 rounded-xl border dark:border-slate-800 text-[10.5px]">
                                <span className="font-semibold text-slate-800 dark:text-slate-200">Weatherproof Omni-Access Points</span>
                                <span className="text-[9.5px] font-mono text-emerald-500 text-right">Public Wifi Broadcast</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                    ) : activeSlide.id === 6 ? (
                      /* SLIDE 6: SECURITY INFRASTRUCTURE PILLARS */
                      <div className="space-y-4 h-full flex flex-col justify-center">
                        <div className="text-left mb-2">
                          <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white tracking-tight">{activeSlide.title}</h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{activeSlide.subtitle}</p>
                        </div>

                        {/* Four pillars grid layout */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          <div className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800/80 p-3 rounded-2xl text-left">
                            <Eye className="w-5 h-5 text-rose-500 mb-2" />
                            <h4 className="font-bold text-[11.5px] text-slate-800 dark:text-slate-100">IP CCTV Feed</h4>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                              24/7 night vision surveillance arrays.
                            </p>
                          </div>
                          <div className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800/80 p-3 rounded-2xl text-left">
                            <UserCheck className="w-5 h-5 text-indigo-500 mb-2" />
                            <h4 className="font-bold text-[11.5px] text-slate-800 dark:text-slate-100">Access Control</h4>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                              Biometric reader restricts router cabinets.
                            </p>
                          </div>
                          <div className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800/80 p-3 rounded-2xl text-left">
                            <Info className="w-5 h-5 text-amber-500 mb-2" />
                            <h4 className="font-bold text-[11.5px] text-slate-800 dark:text-slate-100">Sensor Alarms</h4>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                              Automated heat gauges and tamper sirens.
                            </p>
                          </div>
                          <div className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800/80 p-3 rounded-2xl text-left">
                            <Layers className="w-5 h-5 text-sky-500 mb-2" />
                            <h4 className="font-bold text-[11.5px] text-slate-800 dark:text-slate-100">Central HQ Dashboard</h4>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                              Encrypted telemetry linked straight to Admin.
                            </p>
                          </div>
                        </div>
                      </div>

                    ) : activeSlide.id === 7 ? (
                      /* SLIDE 7: EMPLOYMENT & 24-HOUR ECONOMY BOARD */
                      <div className="space-y-4 h-full flex flex-col justify-center">
                        <div className="text-left mb-1">
                          <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white tracking-tight">{activeSlide.title}</h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{activeSlide.subtitle}</p>
                        </div>

                        {/* Shift Operations comparison table */}
                        <div className="border border-slate-150 dark:border-slate-800 rounded-2xl overflow-hidden shadow-2xs">
                          <table className="w-full text-left text-[11px] border-collapse bg-white dark:bg-slate-950">
                            {/* Table Header */}
                            <thead className="bg-slate-50 dark:bg-slate-900 text-[10.5px] font-mono text-slate-500 dark:text-slate-400 uppercase border-b dark:border-slate-800">
                              <tr>
                                <th className="p-2.5 font-extrabold">Operating Shift</th>
                                <th className="p-2.5 font-extrabold">Primary Core Services</th>
                                <th className="p-2.5 font-extrabold text-right">Staff Needed</th>
                              </tr>
                            </thead>
                            {/* Table Body */}
                            <tbody className="divide-y dark:divide-slate-800/70 text-slate-600 dark:text-slate-300">
                              <tr>
                                <td className="p-2.5 font-semibold text-indigo-600 dark:text-indigo-400">Day Operations (8 AM - 6 PM)</td>
                                <td className="p-2.5 leading-snug">Public broadband Wi-Fi, ICT training classes, citizen services & public administrative support.</td>
                                <td className="p-2.5 font-mono text-slate-900 dark:text-white text-right">2 Operators</td>
                              </tr>
                              <tr>
                                <td className="p-2.5 font-semibold text-rose-600 dark:text-rose-400">Night Operations (6 PM - 8 AM)</td>
                                <td className="p-2.5 leading-snug">Continuous street surveillance feeds, server security system checks, and local emergency line support.</td>
                                <td className="p-2.5 font-mono text-slate-900 dark:text-white text-right">2 Operators</td>
                              </tr>
                              <tr className="bg-emerald-50/25 dark:bg-emerald-950/10">
                                <td className="p-2.5 font-bold text-emerald-600">Unified Job Creation</td>
                                <td className="p-2.5 font-serif italic">Creating sustainable technological employment roles specifically for Ghanaian youth.</td>
                                <td className="p-2.5 font-mono text-emerald-600 text-right font-black">20 Crew / 5 Sites</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>

                    ) : activeSlide.id === 8 ? (
                      /* SLIDE 8: DYNAMIC BUDGET BREAKDOWN CALCULATOR */
                      <div className="h-full flex flex-col justify-between">
                        <div className="text-left mb-2">
                          <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white tracking-tight leading-none">{activeSlide.title}</h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{activeSlide.subtitle}</p>
                        </div>
                        <div className="flex-1 relative overflow-hidden">
                          <BudgetCalculator />
                        </div>
                      </div>

                    ) : activeSlide.id === 9 ? (
                      /* SLIDE 9: INTEGRATED VALUE ROTATION SYNERGY */
                      <div className="space-y-4 h-full flex flex-col justify-center">
                        <div className="text-left mb-2">
                          <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white tracking-tight">{activeSlide.title}</h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{activeSlide.subtitle}</p>
                        </div>

                        {/* Visual interlocking SVG diagram */}
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                          {/* Left illustration graphic */}
                          <div className="md:col-span-6 bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-3xl p-4 flex items-center justify-center min-h-[175px]">
                            <svg viewBox="0 0 120 100" className="w-[85%] h-[85%]">
                              {/* 3 intersecting circle node points */}
                              <circle cx="40" cy="35" r="20" fill="none" stroke="#4f46e5" strokeWidth="1.8" />
                              <circle cx="80" cy="35" r="20" fill="none" stroke="#ef4444" strokeWidth="1.8" />
                              <circle cx="60" cy="65" r="20" fill="none" stroke="#10b981" strokeWidth="1.8" />

                              {/* Interconnection Lines */}
                              <line x1="45" y1="35" x2="75" y2="35" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="1 1" />
                              
                              <text x="40" y="37" fontSize="5" fill="#4f46e5" textAnchor="middle" fontWeight="bold">ICT Access</text>
                              <text x="80" y="37" fontSize="5" fill="#ef4444" textAnchor="middle" fontWeight="bold">Safety Feed</text>
                              <text x="60" y="67" fontSize="5" fill="#10b981" textAnchor="middle" fontWeight="bold">Job Shift</text>
                            </svg>
                          </div>

                          {/* Right descriptions block */}
                          <div className="md:col-span-6 text-left space-y-3">
                            <h4 className="text-sm font-bold text-slate-800 dark:text-white">Synergistic Triad Impact:</h4>
                            <p className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-relaxed text-slate-500">
                              By blending training spaces (ICT) directly within active physical lookouts (CCTV), the district maximizes real estate value. Public safety prevents asset vandalism while night operators maintain live system support.
                            </p>
                          </div>
                        </div>
                      </div>

                    ) : activeSlide.id === 10 ? (
                      /* SLIDE 10: INTERACTIVE TIMELINE ROADMAP SLIDE */
                      <div className="h-full flex flex-col justify-between">
                        <div className="text-left mb-2">
                          <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white tracking-tight leading-none">{activeSlide.title}</h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{activeSlide.subtitle}</p>
                        </div>
                        <div className="flex-1 relative overflow-hidden">
                          <TimelineWidget />
                        </div>
                      </div>

                    ) : activeSlide.id === 11 ? (
                      /* SLIDE 11: TECHNICAL TOPOLOGY INTEGRATED LAYOUTS */
                      <div className="h-full flex flex-col justify-between">
                        <div className="text-left mb-2">
                          <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white tracking-tight leading-none">{activeSlide.title}</h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{activeSlide.subtitle}</p>
                        </div>
                        <div className="flex-1 relative overflow-hidden">
                          <ArchitectureDiagram />
                        </div>
                      </div>

                    ) : (
                      /* SLIDE 12: PROJECT TEAM & VISION CLOSING BOARD */
                      <div className="space-y-4 h-full flex flex-col justify-center">
                        <div className="text-left mb-1">
                          <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white tracking-tight">{activeSlide.title}</h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{activeSlide.subtitle}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                          {/* Left Column roles specification */}
                          <div className="p-4 bg-slate-50 dark:bg-slate-900 border dark:border-slate-800/80 rounded-2xl text-left">
                            <h4 className="font-extrabold text-xs md:text-sm text-indigo-600 dark:text-indigo-400 tracking-tight uppercase">Technical Consultant SLA</h4>
                            
                            <div className="space-y-2 mt-3 text-[10.5px] text-slate-500 dark:text-slate-400">
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                                <span>Supervise architectural installation arrays</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                                <span>Host operator certification and system tests</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                                <span>Provide ongoing 1-year helpdesk support SLA</span>
                              </div>
                            </div>
                          </div>

                          {/* Right Column closing vision statement */}
                          <div className="bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950 text-white rounded-2xl p-4 text-left flex flex-col justify-between border border-slate-800 shadow-sm">
                            <div className="text-xs italic leading-relaxed text-indigo-100 font-serif">
                              "By combining critical digital equipment with local CCTV security arrays, we future-proof the Upper West Akim Assembly as a safe, job-vibrant, and connected district."
                            </div>
                            <span className="text-[9px] uppercase font-mono tracking-wider text-indigo-300 font-bold block mt-3 text-right">
                              Upper West Akim District Assembly
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slide Presentation Control Buttons (Lower overlay footer) */}
              <div className="flex justify-between items-center z-10 select-none border-t dark:border-slate-900 pt-3 border-slate-100 shrink-0 relative">
                {/* Visual progression bar indicator */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-slate-100 dark:bg-slate-900 overflow-hidden">
                  <div
                    className="h-full bg-indigo-600 transition-all duration-300"
                    style={{ width: `${((currentSlideIndex + 1) / SLIDES_DATA.length) * 100}%` }}
                  ></div>
                </div>

                {/* Left triggers */}
                <div className="flex items-center gap-2 mt-1">
                  <button
                    onClick={prevSlide}
                    className="p-2 rounded-xl border dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all text-slate-600 dark:text-slate-400 cursor-pointer"
                    title="Previous Slide"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="p-2 rounded-xl border dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all text-slate-600 dark:text-slate-400 cursor-pointer"
                    title="Next Slide"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Center triggers (Play/Pause/Intervals) */}
                <div className="flex items-center gap-3 mt-1">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className={`px-3.5 py-1.5 rounded-xl border flex items-center gap-1.5 text-xs font-semibold cursor-pointer transition-all ${
                      isPlaying 
                        ? 'bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-950/20 dark:border-rose-900 dark:text-rose-400 hover:bg-rose-100'
                        : 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-950/20 dark:border-indigo-900 dark:text-indigo-400 hover:bg-indigo-100'
                    }`}
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {isPlaying ? 'Pause Auto' : 'Auto Play'}
                  </button>

                  {/* Interval adjust slider */}
                  <div className="hidden sm:flex items-center gap-2">
                    <span className="text-[10px] font-mono text-slate-400">Speed:</span>
                    <select
                      value={playInterval}
                      aria-label="Slideshow autoplay interval"
                      onChange={(e) => setPlayInterval(parseInt(e.target.value))}
                      className={`text-[10px] font-semibold font-mono rounded-lg border py-1 px-1.5 cursor-pointer outline-hidden ${
                        isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-600'
                      }`}
                    >
                      <option value="4">4s</option>
                      <option value="6">6s</option>
                      <option value="8">8s</option>
                      <option value="12">12s</option>
                    </select>
                  </div>
                </div>

                {/* Right triggers (Fullscreen) */}
                <div className="flex items-center gap-2 mt-1">
                  <button
                    onClick={restartPresentation}
                    className="p-2 rounded-xl border dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all text-slate-600 dark:text-slate-400 cursor-pointer"
                    title="Restart Slideshow"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <button
                    onClick={toggleFullscreen}
                    className="p-2 rounded-xl border dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all text-slate-600 dark:text-slate-400 cursor-pointer"
                    title="Toggle Fullscreen"
                  >
                    {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Micro hint on quick keyboard navigation helpers */}
            <div className="flex justify-center select-none text-[10px] font-mono text-slate-400 gap-4 mt-2">
              <span className="flex items-center gap-1">
                <ChevronLeft className="w-3.5 h-3.5" /> Prev slide (Left Arrow)
              </span>
              <span className="flex items-center gap-1">
                Next slide (Right Arrow / Space) <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </main>

          {/* Right Action Desk Pane: Presenter Notes (Col 10-12) */}
          <aside className={`xl:col-span-3 border-l h-full p-6 flex flex-col justify-between max-h-[85vh] overflow-y-auto ${
            isDarkMode ? 'bg-slate-900/45 border-slate-800' : 'bg-slate-50/50 border-slate-200'
          }`}>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-2.5 border-b dark:border-slate-800">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-indigo-500" /> Presenter Speech Notes
                </h3>
                <button
                  onClick={() => setShowNotes(!showNotes)}
                  className="text-[10px] font-semibold text-slate-400 hover:text-indigo-600 cursor-pointer transition-all uppercase"
                >
                  {showNotes ? 'Hide' : 'Show'}
                </button>
              </div>

              {showNotes ? (
                <div className="space-y-4 text-left">
                  <div className="bg-indigo-50/30 dark:bg-indigo-950/20 border border-indigo-100/50 dark:border-indigo-900/40 rounded-2xl p-4">
                    <span className="text-[9px] uppercase font-mono font-extrabold text-indigo-600 tracking-wide">
                      Speech Recommendation:
                    </span>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-2 font-serif font-medium">
                      "{activeSlide.presenterNotes}"
                    </p>
                  </div>

                  {/* Operational details card based on slide category */}
                  <div className="bg-slate-100/65 dark:bg-slate-900 rounded-2xl p-4 text-left border dark:border-slate-800 text-[11px] text-slate-500 leading-normal space-y-1.5">
                    <span className="font-bold text-xs text-slate-700 dark:text-slate-300 block">Municipal Context:</span>
                    <div>• Active Slide Category: <span className="font-semibold text-indigo-600">{activeSlide.category}</span></div>
                    <div>• Slide Index: <span className="font-mono">{currentSlideIndex + 1} of 12</span></div>
                    <div>• Visual Mode: Standard 16:9 projection</div>
                  </div>
                </div>
              ) : (
                <div className="py-12 text-center text-xs text-slate-400 italic">
                  Notes panel is minimized.
                </div>
              )}
            </div>

            {/* Quick action button to print briefing */}
            <div className="pt-4 border-t dark:border-slate-800">
              <button
                onClick={() => setPlayerMode('report')}
                className="w-full py-2.5 rounded-xl border bg-white dark:bg-slate-950 hover:bg-slate-50 text-xs font-bold transition-all text-slate-800 dark:text-slate-200 cursor-pointer shadow-3xs"
              >
                Switch to full Printable Briefing Report
              </button>
            </div>
          </aside>

        </div>
      ) : (
        /* ==================== 2. COMPREHENSIVE REPORT VIEW (DOCS VIEW) ==================== */
        <div className="flex-1 max-w-4xl mx-auto w-full p-4 md:p-8 space-y-12">
          
          {/* Brief header info */}
          <div className="text-center space-y-3 pb-8 border-b dark:border-slate-800 text-left">
            <span className="text-xs uppercase font-mono tracking-widest text-indigo-600 font-extrabold block">Executive Proposal Document</span>
            <h2 className="text-2xl md:text-3.5xl font-black text-slate-900 dark:text-white tracking-tight">
              Smart Community Tech & Security Hubs Initial Specifications
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              This summary reports the budget breakdowns, technical layout design schemes, operations shifts, and 9-month planning roadmaps drafted for the digital transformation initiatives of the Upper West Akim District Assembly.
            </p>
            
            <div className="pt-2 flex justify-center gap-3">
              <button
                onClick={() => setPlayerMode('slideshow')}
                className="py-1.5 px-4 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-all cursor-pointer shadow-md"
              >
                Return to Interactive Presenter View
              </button>
              <button
                onClick={() => window.print()}
                className="py-1.5 px-4 rounded-xl border dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-900 transition-all cursor-pointer"
              >
                Print Report
              </button>
            </div>
          </div>

          {/* Sequential scroll blocks reproducing slides with embedded active widgets */}
          <div className="space-y-12 pb-16">
            {SLIDES_DATA.map((slide) => {
              return (
                <section
                  key={slide.id}
                  className={`border rounded-[32px] p-6 md:p-8 ${
                    isDarkMode ? 'bg-slate-900/60 border-slate-850' : 'bg-white border-slate-200/60'
                  } shadow-xs text-left space-y-4`}
                >
                  {/* Category Pill tag & ID */}
                  <div className="flex items-center justify-between border-b dark:border-slate-800 pb-3">
                    <span className="text-[10px] font-mono text-indigo-600 uppercase tracking-widest font-bold">
                      Section {slide.id}: {slide.category}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-400">#{slide.id}</span>
                  </div>

                  {/* Headings */}
                  <header>
                    <h3 className="text-lg md:text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {slide.title}
                    </h3>
                    {slide.subtitle && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {slide.subtitle}
                      </p>
                    )}
                  </header>

                  {/* Embedded Custom Dynamic Component Triage */}
                  <div className="py-2">
                    {slide.id === 3 ? (
                      <div className="border dark:border-slate-800 rounded-3xl p-1 bg-slate-50/50">
                        <InteractiveMap />
                      </div>
                    ) : slide.id === 8 ? (
                      <div className="border dark:border-slate-800 rounded-3xl p-1 bg-slate-50/50">
                        <BudgetCalculator />
                      </div>
                    ) : slide.id === 10 ? (
                      <div className="border dark:border-slate-800 rounded-3xl p-1 bg-slate-50/50">
                        <TimelineWidget />
                      </div>
                    ) : slide.id === 11 ? (
                      <div className="border dark:border-slate-800 rounded-3xl p-1 bg-slate-50/50">
                        <ArchitectureDiagram />
                      </div>
                    ) : slide.id === 1 ? (
                      /* Standalone Intro Layout block */
                      <div className="bg-slate-50/60 dark:bg-slate-950 p-6 rounded-2xl border dark:border-slate-800">
                        <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-serif">
                          Upper West Akim District Assembly Digital Transformation Initiative. Designed to bridge high-speed Starlink broadband internet access and community training spaces with localized 24/7 night surveillance.
                        </p>
                      </div>
                    ) : slide.id === 2 ? (
                      /* Standalone Summary Pillars copy block */
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-4 rounded-xl border dark:border-slate-800 bg-slate-50/30">
                          <h4 className="font-bold text-xs uppercase text-indigo-600">Integrated ICT</h4>
                          <p className="text-[10.5px] text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                            Five high-performance hubs delivering access and Certified IT credentials.
                          </p>
                        </div>
                        <div className="p-4 rounded-xl border dark:border-slate-800 bg-slate-50/30">
                          <h4 className="font-bold text-xs uppercase text-rose-600">Enhanced Security</h4>
                          <p className="text-[10.5px] text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                            Local IP Cameras with infrared night vision linked centrally via encrypted channels.
                          </p>
                        </div>
                        <div className="p-4 rounded-xl border dark:border-slate-800 bg-slate-50/30">
                          <h4 className="font-bold text-xs uppercase text-emerald-600">Job Creation</h4>
                          <p className="text-[10.5px] text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                            Certified operator shifts supporting Ghana's active 24-Hour economy.
                          </p>
                        </div>
                      </div>
                    ) : (
                      /* Generic descriptive layout for remaining index */
                      <div className="bg-slate-50/30 dark:bg-slate-950/60 border dark:border-slate-850 rounded-2xl p-4 md:p-5 text-xs text-slate-550 leading-relaxed space-y-2">
                        <h4 className="font-semibold text-slate-800 dark:text-slate-200">Municipal Scope Specifications:</h4>
                        <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                          {slide.presenterNotes}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Specific presenter remarks footer panel for reading */}
                  <div className="bg-amber-500/5 border border-amber-500/10 rounded-2xl p-3.5 flex items-start gap-2.5 text-[11px] leading-relaxed text-amber-800 dark:text-amber-400">
                    <Info className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block">Speaker Reference Notes:</span>
                      <p className="mt-1 font-serif">{slide.presenterNotes}</p>
                    </div>
                  </div>
                </section>
              );
            })}
          </div>

        </div>
      )}

      {/* Corporate Municipal Footer block */}
      <footer className={`px-4 py-4 border-t text-center text-[10px] md:text-xs font-mono tracking-tight shrink-0 flex flex-col sm:flex-row justify-between items-center gap-3 ${
        isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-500' : 'bg-white border-slate-200 text-slate-400'
      }`}>
        <span>© 2026 Upper West Akim District Assembly, Ghana • Digital transformation Unit</span>
        <span className="flex items-center gap-1.5">
          Designed for municipal review with interactive slide parameters
        </span>
      </footer>
    </div>
  );
}
