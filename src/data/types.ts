export type TabId = 'dashboard' | 'scanner' | 'monitor' | 'toolkit' | 'attacks' | 'reports';

export interface WirelessNetwork {
  id: string;
  bssid: string;
  essid: string;
  channel: number;
  band: '2.4 GHz' | '5 GHz' | '6 GHz';
  signal: number; // -100 to 0 dBm
  security: SecurityType[];
  encryption: string;
  vendor: string;
  clients: number;
  firstSeen: string;
  lastSeen: string;
  tags: Tag[];
}

export type Tag = 'WPS' | 'WPA3' | 'Enterprise' | 'Hidden' | 'Mesh' | 'IoT' | 'Guest' | 'Corporate' | 'Rogue';

export type SecurityType =
  | 'Open'
  | 'WEP'
  | 'WPA'
  | 'WPA2'
  | 'WPA3'
  | 'WPA2-Enterprise'
  | 'WPA3-Enterprise'
  | 'OWE'
  | 'WPS';

export interface Client {
  id: string;
  mac: string;
  associatedBssid: string;
  essid: string;
  vendor: string;
  signal: number;
  probes: string[];
  packets: number;
  lastSeen: string;
}

export interface Handshake {
  id: string;
  bssid: string;
  essid: string;
  type: 'WPA' | 'WPA2' | 'WPA3';
  captured: string;
  frameCount: number;
  size: string;
  crackable: boolean;
  cracked: boolean;
  password?: string;
}

export interface AttackSession {
  id: string;
  type: AttackType;
  target: string;
  status: 'Running' | 'Completed' | 'Failed' | 'Queued';
  progress: number;
  startTime: string;
  duration: string;
  details: string;
}

export type AttackType =
  | 'Deauth'
  | 'PMKID Capture'
  | 'WPS Pixie'
  | 'WPS PIN Brute'
  | 'WPA Dictionary'
  | 'Evil Twin'
  | 'KARMA'
  | 'Beacon Flood'
  | 'Probe Sniff'
  | 'PMKID Hashcat';

export interface Tool {
  name: string;
  package: string;
  category: ToolCategory;
  description: string;
  command: string;
  manPage: string;
  requiresRoot: boolean;
  requiresMonitor: boolean;
}

export type ToolCategory =
  | 'Scanning'
  | 'Capturing'
  | 'Cracking'
  | 'Attacking'
  | 'Analysis'
  | 'Evasion'
  | 'Forensics';

export interface ScanResult {
  networkId: string;
  timestamp: string;
  bssid: string;
  essid: string;
  channel: number;
  signal: number;
  security: SecurityType[];
}
