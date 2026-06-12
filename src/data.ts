import { Slide, HubComponent, HubNode, TimelinePhase } from './types';

export const SLIDES_DATA: Slide[] = [
  {
    id: 1,
    title: "Smart Community Tech & Security Hubs",
    subtitle: "Upper West Akim District Assembly Digital Transformation Initiative",
    category: "Introduction",
    presenterNotes: "Welcome stakeholders and delegates. Introduce the Upper West Akim digital transition. State that this represents a bold, leapfrog initiative fusing community internet spaces with proactive localized public security architecture."
  },
  {
    id: 2,
    title: "Executive Summary",
    subtitle: "Project foundations & primary objectives",
    category: "Overview",
    presenterNotes: "Focus on the three-pillared approach: Integrated ICT, Enhanced Security, and Jobs. Emphasize that this is fully aligned with Ghana's national 24-hour economy vision to maximize productivity by securing community corridors at night."
  },
  {
    id: 3,
    title: "Project Scope & Location",
    subtitle: "Distributed pilot across key community nodes",
    category: "Coverage",
    presenterNotes: "Clarify the selection of the five initial communities: Upper West Akim (Adeiso Central), Anum Apapam, Asuokaw, Mepom, and Kwabaa. Explain that a distributed grid acts as a redundant network topology ensuring high availability."
  },
  {
    id: 4,
    title: "Core Components",
    subtitle: "What goes inside each Smart Community Hub?",
    category: "Infrastructure",
    presenterNotes: "Discuss the synergy between the parts. The solar backup provides 24/7 reliability, enabling Starlink satellite connectivity and security networks to operate entirely immune to regional power fluctuations (dumsor)."
  },
  {
    id: 5,
    title: "Community Wi-Fi Hotspot",
    subtitle: "Starlink-powered architectural implementation",
    category: "Connectivity",
    presenterNotes: "Explain the Starlink backhaul loop. High speed low-latency internet is delivered downward to a Gigabit central router, then beamed to multiple outdoor-grade Wi-Fi access points spanning a 150m radius for public/business access."
  },
  {
    id: 6,
    title: "Security Infrastructure",
    subtitle: "Automated community defense & municipal safety grid",
    category: "Security",
    presenterNotes: "Highlight the 24/7 CCTV system. Show how high-definition feeds utilize night-vision to relay alerts. Biometric access guarantees restricted equipment room safety, while real-time alarms feed back to the district HQ command console."
  },
  {
    id: 7,
    title: "Employment & 24-Hour Economy",
    subtitle: "Unlocking shift-based economic activity in Ghana",
    category: "Social Impact",
    presenterNotes: "This slide details the human impact. Operating the hubs in 3 distinct shifts. This creates immediate high-tech jobs for youth as lab attendants, system administrators, and security dispatch agents."
  },
  {
    id: 8,
    title: "Budget Breakdown",
    subtitle: "Granular cost specifications and allocation structure",
    category: "Finance",
    presenterNotes: "This details the Per Hub allocation totaling over 107,310 Cedis. Point out that Solar Power represents the largest single investment asset (~30%), which is critical to secure the long-term operational viability of the nodes."
  },
  {
    id: 9,
    title: "Vision & Impact",
    subtitle: "Synergistic outcomes for a digitally empowered district",
    category: "Strategy",
    presenterNotes: "Use this slide to tie all pieces together in a summary pitch. Emphasize that the technical consultant oversees a holistic system where the outputs of tech, safety, and human productivity multiply. This is a repeatable template."
  },
  {
    id: 10,
    title: "Implementation Timeline",
    subtitle: "Nine-month phase-gate deployment roadmap",
    category: "Operations",
    presenterNotes: "Walk the board through the 9-month timeframe. Phase 1 (0-3M): Site assessments and ordering hardware. Phase 2 (3-6M): Mounting panels, fiber/LAN runs, active camera tests. Phase 3 (6-9M): Shift hiring, certification, and live launch."
  },
  {
    id: 11,
    title: "Technical Architecture",
    subtitle: "Network topology and CCTV surveillance flow",
    category: "Engineering",
    presenterNotes: "Dive deep into the technical flowchart. Present the dual diagrams: One for public internet delivery, showing the local gateway routing data, and one for security feeds routing back to District HQ via local NVR network buffers."
  },
  {
    id: 12,
    title: "Project Team & Vision",
    subtitle: "Commitment to future-proof digital transformation",
    category: "Team",
    presenterNotes: "Discuss operations team structure. The technical consultant is contracted to supervise initial training, security certificates, and render 1-year SLA helpdesk support. Conclude with Upper West Akim's bright future."
  }
];

export const BUDGET_COMPONENTS: HubComponent[] = [
  {
    id: "computers",
    name: "Computers",
    costCedis: 22800,
    description: "10 high-performance thin clients with standard software packages, preloaded suite, and operating systems.",
    icon: "Monitor"
  },
  {
    id: "networking",
    name: "Networking",
    costCedis: 15470,
    description: "Gigabit LAN switch equipment, cabling, rack mount, and outdoor high-gain Wi-Fi access points.",
    icon: "Wifi"
  },
  {
    id: "cctv",
    name: "CCTV System",
    costCedis: 19540,
    description: "High-resolution bullet cameras, dome cameras with night vision, 16-channel Network Video Recorder (NVR), and local display.",
    icon: "Cctv"
  },
  {
    id: "solar",
    name: "Solar Setup",
    costCedis: 33000,
    description: "Premium photo-voltaic panels (3kWp), hybrid charge controller, and deep-cycle battery banks for 24-hr failover capacity.",
    icon: "Sun"
  },
  {
    id: "furniture",
    name: "Furniture",
    costCedis: 11000,
    description: "Anti-static custom server desks, visitor/training chairs, and secure equipment rack enclosures.",
    icon: "Armchair"
  },
  {
    id: "training",
    name: "Training",
    costCedis: 5500,
    description: "Certified security operator sessions, technician training modules, and public literacy guides.",
    icon: "GraduationCap"
  }
];

export const INITIAL_HUBS: HubNode[] = [
  {
    id: "hub-1",
    name: "Adeiso Town Central",
    location: "Upper West Akim HQ Main",
    status: "active",
    ipAddress: "10.128.1.1",
    activeWifiUsers: 48,
    trafficLoad: 85.5,
    powerSource: "Solar",
    cctvStatus: "operational"
  },
  {
    id: "hub-2",
    name: "Anum Apapam Center",
    location: "North-West Area High Street",
    status: "active",
    ipAddress: "10.128.2.1",
    activeWifiUsers: 34,
    trafficLoad: 42.1,
    powerSource: "Solar",
    cctvStatus: "operational"
  },
  {
    id: "hub-3",
    name: "Asuokaw Node",
    location: "Market Square Bypass",
    status: "active",
    ipAddress: "10.128.3.1",
    activeWifiUsers: 22,
    trafficLoad: 18.9,
    powerSource: "Grid (Backup)",
    cctvStatus: "operational"
  },
  {
    id: "hub-4",
    name: "Mepom Junction",
    location: "Southern Transit Junction",
    status: "active",
    ipAddress: "10.128.4.1",
    activeWifiUsers: 39,
    trafficLoad: 56.4,
    powerSource: "Solar",
    cctvStatus: "operational"
  },
  {
    id: "hub-5",
    name: "Kwabaa Settlement",
    location: "East Rural Clinic Area",
    status: "maintenance",
    ipAddress: "10.128.5.1",
    activeWifiUsers: 5,
    trafficLoad: 2.4,
    powerSource: "Grid (Backup)",
    cctvStatus: "operational"
  }
];

export const TIMELINE_PHASES: TimelinePhase[] = [
  {
    phaseNum: 1,
    title: "Phase 1: Planning",
    months: "Months 0 - 3",
    icon: "Compass",
    tasks: [
      "Site selection, site-survey and physical property legal clearance",
      "Draft detailed blueprints for solar angles and high-gain tower fields",
      "Equipment procurement (Starlink dishes, CCTV kits, thin client machines)",
      "Infrastructure preparation (structural repair on site shells, room securing)"
    ]
  },
  {
    phaseNum: 2,
    title: "Phase 2: Installation",
    months: "Months 3 - 6",
    icon: "Hammer",
    tasks: [
      "Mount Solar PV structures and commission the hybrid battery controller",
      "Pull high-speed Category-6 ethernet lines and secure terminal racks",
      "Position night-vision security cameras and link with local NVR boxes",
      "Configure internal routing rules, firewalls, and setup public captive portal page"
    ]
  },
  {
    phaseNum: 3,
    title: "Phase 3: Operations",
    months: "Months 6 - 9",
    icon: "Activity",
    tasks: [
      "Recruit local crew and host intensive training blocks for shift managers",
      "Host beta testing blocks: dry run network load tests & CCTV trigger tests",
      "Implement the 24-Hour Economy Night Patrol team connection with district HQ",
      "Official public launch ceremony and start technical support routing SLA"
    ]
  }
];
