export interface Slide {
  id: number;
  title: string;
  subtitle?: string;
  category: string;
  presenterNotes: string;
}

export interface HubComponent {
  id: string;
  name: string;
  costCedis: number;
  description: string;
  icon: string;
}

export interface HubNode {
  id: string;
  name: string;
  location: string;
  status: 'active' | 'maintenance' | 'offline';
  ipAddress: string;
  activeWifiUsers: number;
  trafficLoad: number; // in Mbps
  powerSource: 'Solar' | 'Grid (Backup)';
  cctvStatus: 'operational' | 'alert' | 'offline';
}

export interface TimelinePhase {
  phaseNum: number;
  title: string;
  months: string;
  icon: string;
  tasks: string[];
}
