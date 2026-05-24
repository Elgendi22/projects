import { useState } from 'react';
import { Radio, Search, Filter, Signal, WifiOff, ChevronDown, ChevronUp, ExternalLink, Clock } from 'lucide-react';
import { sampleNetworks, sampleScanHistory } from '../data/sampleData';
import { cn } from '../utils/cn';
import type { SecurityType, Tag } from '../data/types';

const signalColor = (dBm: number) => {
  if (dBm >= -50) return 'text-signal-strong';
  if (dBm >= -65) return 'text-signal-good';
  if (dBm >= -75) return 'text-signal-fair';
  if (dBm >= -85) return 'text-signal-weak';
  return 'text-signal-none';
};

const signalBg = (dBm: number) => {
  if (dBm >= -50) return 'bg-signal-strong';
  if (dBm >= -65) return 'bg-signal-good';
  if (dBm >= -75) return 'bg-signal-fair';
  if (dBm >= -85) return 'bg-signal-weak';
  return 'bg-signal-none';
};

const securityBadge = (sec: SecurityType) => {
  if (sec === 'Open' || sec === 'WEP') return 'bg-red-accent/10 text-red-accent border-red-accent/30';
  if (sec === 'WPA3' || sec === 'WPA3-Enterprise') return 'bg-green-accent/10 text-green-accent border-green-accent/20';
  if (sec === 'WPA2-Enterprise') return 'bg-purple-accent/10 text-purple-accent border-purple-accent/20';
  if (sec === 'WPA2') return 'bg-yellow-accent/10 text-yellow-accent border-yellow-accent/20';
  if (sec === 'WPA') return 'bg-orange-accent/10 text-orange-accent border-orange-accent/20';
  return 'bg-gray-400/10 text-gray-400 border-gray-400/20';
};

const tagBadge = (tag: Tag) => {
  const colors: Record<Tag, string> = {
    WPS: 'bg-red-accent/10 text-red-accent border-red-accent/20',
    WPA3: 'bg-green-accent/10 text-green-accent border-green-accent/20',
    Enterprise: 'bg-purple-accent/10 text-purple-accent border-purple-accent/20',
    Hidden: 'bg-gray-400/10 text-gray-400 border-gray-400/20',
    Mesh: 'bg-blue-400/10 text-blue-400 border-blue-400/20',
    IoT: 'bg-orange-accent/10 text-orange-accent border-orange-accent/20',
    Guest: 'bg-yellow-accent/10 text-yellow-accent border-yellow-accent/20',
    Corporate: 'bg-cyan-accent/10 text-cyan-accent border-cyan-accent/20',
    Rogue: 'bg-red-accent/10 text-red-accent border-red-accent/20',
  };
  return colors[tag] || '';
};

export default function Scanner() {
  const [search, setSearch] = useState('');
  const [bandFilter, setBandFilter] = useState<string>('All');
  const [securityFilter, setSecurityFilter] = useState<string>('All');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  const bands = ['All', '2.4 GHz', '5 GHz', '6 GHz'];
  const securityLevels = ['All', 'Open', 'WEP', 'WPA', 'WPA2', 'WPA3', 'Enterprise'];

  const filtered = sampleNetworks.filter((net) => {
    const matchSearch = net.essid.toLowerCase().includes(search.toLowerCase()) ||
      net.bssid.toLowerCase().includes(search.toLowerCase()) ||
      net.vendor.toLowerCase().includes(search.toLowerCase());
    const matchBand = bandFilter === 'All' || net.band === bandFilter;
    const matchSec = securityFilter === 'All' || 
      (securityFilter === 'Enterprise' ? net.security.some((s) => s.includes('Enterprise')) : 
       net.security.some((s) => s === securityFilter));
    return matchSearch && matchBand && matchSec;
  });

  const simulateScan = () => {
    if (isScanning) return;
    setIsScanning(true);
    setScanProgress(0);
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 300);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Radio className="h-6 w-6 text-cyan-accent" />
          <h2 className="font-mono text-lg font-bold text-cyan-accent">WIRELESS SCANNER</h2>
          <span className="font-mono text-xs text-gray-500 bg-kali-700 px-2 py-0.5 rounded border border-kali-600">
            {filtered.length} APs
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={simulateScan}
            disabled={isScanning}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs border transition-all',
              isScanning
                ? 'bg-cyan-accent/10 text-cyan-accent border-cyan-accent/30 cursor-wait'
                : 'bg-cyan-accent/10 text-cyan-accent border-cyan-accent/30 hover:bg-cyan-accent/20 pulse-cyan'
            )}
          >
            <Radio className={cn('h-3.5 w-3.5', isScanning && 'animate-pulse')} />
            {isScanning ? `Scanning... ${Math.min(100, Math.round(scanProgress))}%` : 'Start Scan'}
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-kali-600 bg-kali-800 p-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
            <input
              type="text" value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by ESSID, BSSID, or vendor..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-kali-700 border border-kali-600 text-sm font-mono text-gray-200 placeholder:text-gray-600 focus:outline-none focus:border-cyan-accent/50 focus:ring-1 focus:ring-cyan-accent/20 transition-all"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <select value={bandFilter} onChange={(e) => setBandFilter(e.target.value)}
              className="px-3 py-2.5 rounded-lg bg-kali-700 border border-kali-600 text-sm font-mono text-gray-200 focus:outline-none focus:border-cyan-accent/50 appearance-none cursor-pointer">
              {bands.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
            <select value={securityFilter} onChange={(e) => setSecurityFilter(e.target.value)}
              className="px-3 py-2.5 rounded-lg bg-kali-700 border border-kali-600 text-sm font-mono text-gray-200 focus:outline-none focus:border-cyan-accent/50 appearance-none cursor-pointer">
              {securityLevels.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Scan Progress */}
      {isScanning && (
        <div className="rounded-xl border border-cyan-accent/30 bg-kali-800 p-4 pulse-cyan">
          <div className="flex items-center gap-2 mb-2">
            <Radio className="h-4 w-4 text-cyan-accent animate-pulse" />
            <span className="font-mono text-sm text-cyan-accent">Scanning 802.11 a/b/g/n/ac/ax bands...</span>
          </div>
          <div className="w-full bg-kali-700 rounded-full h-2 overflow-hidden">
            <div className="bg-cyan-accent h-full rounded-full transition-all duration-300" style={{ width: `${Math.min(100, scanProgress)}%` }} />
          </div>
          <div className="flex justify-between mt-1">
            <span className="font-mono text-[10px] text-gray-500">Channel hopping: 1→6→11→36→149...</span>
            <span className="font-mono text-[10px] text-cyan-accent">{Math.round(scanProgress)}%</span>
          </div>
        </div>
      )}

      {/* AP List */}
      <div className="space-y-3">
        {filtered.map((net) => (
          <div key={net.id}
            className={cn('rounded-xl border bg-kali-800 p-4 transition-all duration-200 cursor-pointer',
              expanded === net.id ? 'border-cyan-accent/40' : 'border-kali-600 hover:border-kali-500')}
            onClick={() => setExpanded(expanded === net.id ? null : net.id)}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0 flex-1">
                {/* Signal strength indicator */}
                <div className={cn('rounded-lg p-2 shrink-0 border', signalBg(net.signal).replace('bg-', 'border-').replace('text-', ''), 'bg-kali-700')}>
                  <Signal className={cn('h-5 w-5', signalColor(net.signal))} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm text-gray-200 font-medium truncate">
                      {net.essid || <span className="text-gray-600 italic">&lt;Hidden SSID&gt;</span>}
                    </span>
                    {net.tags.includes('Hidden') && <WifiOff className="h-3 w-3 text-gray-500 shrink-0" />}
                  </div>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className="font-mono text-xs text-gray-500">{net.bssid}</span>
                    <span className="text-gray-700">|</span>
                    <span className="font-mono text-xs text-cyan-accent">CH {net.channel}</span>
                    <span className="text-gray-700">|</span>
                    <span className={cn('font-mono text-xs font-bold', signalColor(net.signal))}>{net.signal} dBm</span>
                    <span className="text-gray-700">|</span>
                    <span className="font-mono text-xs text-gray-500">{net.band}</span>
                    <span className="text-gray-700">|</span>
                    <span className="font-mono text-xs text-gray-500">{net.vendor}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <div className="hidden sm:flex flex-wrap gap-1">
                  {net.security.map((sec) => (
                    <span key={sec} className={cn('px-1.5 py-0.5 rounded text-[10px] font-mono border', securityBadge(sec))}>{sec}</span>
                  ))}
                </div>
                {expanded === net.id ? <ChevronUp className="h-4 w-4 text-gray-500" /> : <ChevronDown className="h-4 w-4 text-gray-500" />}
              </div>
            </div>

            {/* Expanded detail */}
            {expanded === net.id && (
              <div className="mt-4 pt-4 border-t border-kali-600 space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="bg-kali-700/50 rounded-lg p-3 border border-kali-600">
                    <div className="font-mono text-[10px] text-gray-500 uppercase mb-1">Clients</div>
                    <div className="font-mono text-lg text-gray-200">{net.clients}</div>
                  </div>
                  <div className="bg-kali-700/50 rounded-lg p-3 border border-kali-600">
                    <div className="font-mono text-[10px] text-gray-500 uppercase mb-1">Encryption</div>
                    <div className="font-mono text-sm text-cyan-accent">{net.encryption}</div>
                  </div>
                  <div className="bg-kali-700/50 rounded-lg p-3 border border-kali-600">
                    <div className="font-mono text-[10px] text-gray-500 uppercase mb-1">First Seen</div>
                    <div className="font-mono text-sm text-gray-300">{new Date(net.firstSeen).toLocaleTimeString()}</div>
                  </div>
                  <div className="bg-kali-700/50 rounded-lg p-3 border border-kali-600">
                    <div className="font-mono text-[10px] text-gray-500 uppercase mb-1">Last Seen</div>
                    <div className="font-mono text-sm text-gray-300">{new Date(net.lastSeen).toLocaleTimeString()}</div>
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] text-gray-500 uppercase mb-2">Tags</div>
                  <div className="flex flex-wrap gap-1.5">
                    {net.tags.map((tag) => (
                      <span key={tag} className={cn('px-2 py-0.5 rounded text-xs font-mono border', tagBadge(tag))}>{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-500 font-mono">
                  <ExternalLink className="h-3 w-3" />
                  <span className="text-cyan-accent">airodump-ng</span> <span>captured this AP on {new Date(net.firstSeen).toLocaleDateString()}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Scan History */}
      <div className="rounded-xl border border-kali-600 bg-kali-800 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="h-5 w-5 text-cyan-accent" />
          <h3 className="font-mono text-sm font-bold text-cyan-accent">SCAN HISTORY</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-kali-600">
                <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Time</th>
                <th className="font-mono text-xs text-gray-500 pb-3 pr-4">BSSID</th>
                <th className="font-mono text-xs text-gray-500 pb-3 pr-4">ESSID</th>
                <th className="font-mono text-xs text-gray-500 pb-3 pr-4">CH</th>
                <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Signal</th>
                <th className="font-mono text-xs text-gray-500 pb-3">Security</th>
              </tr>
            </thead>
            <tbody>
              {sampleScanHistory.map((scan, i) => (
                <tr key={i} className="border-b border-kali-700/50">
                  <td className="font-mono text-xs text-gray-500 py-2 pr-4">{new Date(scan.timestamp).toLocaleTimeString()}</td>
                  <td className="font-mono text-xs text-gray-400 py-2 pr-4">{scan.bssid}</td>
                  <td className="font-mono text-xs text-gray-200 py-2 pr-4">{scan.essid || '—'}</td>
                  <td className="font-mono text-xs text-cyan-accent py-2 pr-4">{scan.channel}</td>
                  <td className={cn('font-mono text-xs py-2 pr-4 font-bold', signalColor(scan.signal))}>{scan.signal} dBm</td>
                  <td className="py-2">{scan.security.map((s) => (
                    <span key={s} className={cn('px-1.5 py-0.5 rounded text-[10px] font-mono border mr-1', securityBadge(s))}>{s}</span>
                  ))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
