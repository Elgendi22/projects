import { useState } from 'react';
import { Wifi, Radio, Terminal, Menu, X } from 'lucide-react';
import { cn } from '../utils/cn';
import type { TabId } from '../data/types';

interface NavbarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const tabs: { id: TabId; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'scanner', label: 'Scanner' },
  { id: 'monitor', label: 'Monitor' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'attacks', label: 'Attacks' },
  { id: 'reports', label: 'Reports' },
];

export default function Navbar({ activeTab, onTabChange }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-kali-600 bg-kali-950/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="bg-kali-700 rounded-lg p-1.5 border border-kali-600">
                <Wifi className="h-6 w-6 text-cyan-accent" />
              </div>
              <div className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-cyan-accent animate-ping" />
            </div>
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-cyan-accent/70" />
              <span className="font-mono text-lg font-bold text-cyan-accent glow-cyan">
                kali-wifi
              </span>
              <span className="hidden sm:inline-block rounded bg-cyan-accent/10 px-2 py-0.5 font-mono text-xs text-cyan-accent border border-cyan-accent/20">
                v2.0
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={cn(
                  'px-3.5 py-2 rounded-lg font-mono text-sm transition-all duration-200',
                  activeTab === tab.id
                    ? 'bg-cyan-accent/15 text-cyan-accent border border-cyan-accent/30'
                    : 'text-gray-400 hover:text-cyan-accent/80 hover:bg-kali-700'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Interface status */}
          <div className="hidden lg:flex items-center gap-2 font-mono text-xs">
            <div className="flex items-center gap-1.5 rounded-full bg-green-accent/10 px-3 py-1 border border-green-accent/20">
              <div className="h-2 w-2 rounded-full bg-green-accent animate-pulse" />
              <span className="text-green-accent">wlan0mon</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-cyan-accent/10 px-3 py-1 border border-cyan-accent/20">
              <Radio className="h-3 w-3 text-cyan-accent" />
              <span className="text-cyan-accent">MONITOR MODE</span>
            </div>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-gray-400 hover:text-cyan-accent p-2"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-kali-600 bg-kali-950/98 backdrop-blur-md">
          <div className="px-4 py-3 space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  onTabChange(tab.id);
                  setMobileOpen(false);
                }}
                className={cn(
                  'block w-full text-left px-4 py-2.5 rounded-lg font-mono text-sm transition-all',
                  activeTab === tab.id
                    ? 'bg-cyan-accent/15 text-cyan-accent border border-cyan-accent/30'
                    : 'text-gray-400 hover:text-cyan-accent/80 hover:bg-kali-700'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
