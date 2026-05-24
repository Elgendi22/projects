import { useState } from 'react';
import { Activity, Users, Monitor as MonitorIcon, Signal, Wifi } from 'lucide-react';
import { sampleNetworks, sampleClients } from '../data/sampleData';
import { cn } from '../utils/cn';

const signalColor = (dBm: number) => {
  if (dBm >= -50) return 'text-signal-strong';
  if (dBm >= -65) return 'text-signal-good';
  if (dBm >= -75) return 'text-signal-fair';
  if (dBm >= -85) return 'text-signal-weak';
  return 'text-signal-none';
};

const signalBgBar = (dBm: number) => {
  if (dBm >= -50) return 'bg-signal-strong';
  if (dBm >= -65) return 'bg-signal-good';
  if (dBm >= -75) return 'bg-signal-fair';
  if (dBm >= -85) return 'bg-signal-weak';
  return 'bg-signal-none';
};

export default function Monitor() {
  const [selectedAp, setSelectedAp] = useState<string | null>(null);
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [packetCount, setPacketCount] = useState(0);

  const connectedClients = sampleClients.filter((c) => c.associatedBssid !== '');
  const unassociatedClients = sampleClients.filter((c) => c.associatedBssid === '');

  const apClients = selectedAp 
    ? sampleClients.filter((c) => c.associatedBssid === selectedAp)
    : [];

  const toggleMonitor = () => {
    if (!isMonitoring) {
      setIsMonitoring(true);
      setPacketCount(0);
      const interval = setInterval(() => {
        setPacketCount((prev) => {
          if (prev > 99999) {
            clearInterval(interval);
            return prev;
          }
          return prev + Math.floor(Math.random() * 500);
        });
      }, 200);
    } else {
      setIsMonitoring(false);
    }
  };

  const spectrumData = [35, 62, 48, 75, 55, 82, 68, 45, 72, 58, 40, 65, 52, 78, 60, 44, 70, 55, 80, 48];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <MonitorIcon className="h-6 w-6 text-cyan-accent" />
          <h2 className="font-mono text-lg font-bold text-cyan-accent">LIVE MONITOR</h2>
          <div className={cn(
            'flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-xs border',
            isMonitoring ? 'bg-green-accent/10 text-green-accent border-green-accent/20' : 'bg-gray-400/10 text-gray-400 border-gray-400/20'
          )}>
            <div className={cn('h-2 w-2 rounded-full', isMonitoring ? 'bg-green-accent animate-pulse' : 'bg-gray-500')} />
            {isMonitoring ? 'LIVE' : 'IDLE'}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="font-mono text-xs text-gray-500 bg-kali-700 px-3 py-1.5 rounded-lg border border-kali-600">
            <span className="text-gray-500">Packets:</span>{' '}
            <span className="text-cyan-accent font-bold">{packetCount.toLocaleString()}</span>
          </div>
          <button
            onClick={toggleMonitor}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs border transition-all',
              isMonitoring
                ? 'bg-red-accent/10 text-red-accent border-red-accent/30 hover:bg-red-accent/20'
                : 'bg-green-accent/10 text-green-accent border-green-accent/20 hover:bg-green-accent/20'
            )}
          >
            <Activity className={cn('h-3.5 w-3.5', isMonitoring && 'animate-pulse')} />
            {isMonitoring ? 'Stop Capture' : 'Start Capture'}
          </button>
        </div>
      </div>

      {/* Spectrum Analyzer */}
      <div className="rounded-xl border border-kali-600 bg-kali-800 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="h-5 w-5 text-cyan-accent" />
          <h3 className="font-mono text-sm font-bold text-cyan-accent">SPECTRUM ANALYZER</h3>
          <span className="font-mono text-xs text-gray-500">2.4 GHz Band</span>
        </div>
        <div className="flex items-end justify-between h-32 gap-1 px-1">
          {spectrumData.map((val, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full rounded-t-sm transition-all duration-300 bg-cyan-accent/60 hover:bg-cyan-accent"
                style={{ height: `${val}%` }}
              />
              {i % 4 === 0 && (
                <span className="font-mono text-[10px] text-gray-600 mt-1">{2400 + i * 5} MHz</span>
              )}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-4">
            {[
              { label: 'CH 1', start: 0, end: 3 },
              { label: 'CH 6', start: 4, end: 7 },
              { label: 'CH 11', start: 8, end: 11 },
            ].map((ch) => (
              <div key={ch.label} className="flex items-center gap-1.5">
                <div className="h-3 w-16 rounded border border-cyan-accent/30 bg-cyan-accent/5 relative">
                  <div className="absolute inset-0 bg-cyan-accent/20 rounded" 
                    style={{ left: `${ch.start * 5}%`, width: `${(ch.end - ch.start + 1) * 5}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] text-gray-500">{ch.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AP List */}
        <div className="rounded-xl border border-kali-600 bg-kali-800 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Wifi className="h-5 w-5 text-cyan-accent" />
            <h3 className="font-mono text-sm font-bold text-cyan-accent">ACCESS POINTS</h3>
            <span className="font-mono text-xs text-gray-500">({sampleNetworks.length})</span>
          </div>
          <div className="space-y-2 max-h-[500px] overflow-y-auto">
            {sampleNetworks.map((net) => (
              <div
                key={net.id}
                onClick={() => setSelectedAp(selectedAp === net.bssid ? null : net.bssid)}
                className={cn(
                  'p-3 rounded-lg border cursor-pointer transition-all',
                  selectedAp === net.bssid
                    ? 'bg-cyan-accent/10 border-cyan-accent/40'
                    : 'bg-kali-700/30 border-kali-600 hover:border-kali-500'
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <Signal className={cn('h-4 w-4 shrink-0', signalColor(net.signal))} />
                    <span className="font-mono text-sm text-gray-200 truncate">
                      {net.essid || <span className="text-gray-600">&lt;Hidden&gt;</span>}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-xs text-gray-500">{net.clients} clients</span>
                    <span className={cn('font-mono text-xs font-bold', signalColor(net.signal))}>
                      {net.signal} dBm
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 mt-1">
                  <span className="font-mono text-xs text-gray-500">{net.bssid}</span>
                  <span className="font-mono text-xs text-cyan-accent">CH {net.channel}</span>
                  <span className="font-mono text-xs text-gray-500">{net.band}</span>
                </div>
                {/* Signal bar visualization */}
                <div className="mt-2 w-full bg-kali-700 rounded-full h-1 overflow-hidden">
                  <div
                    className={cn('h-full rounded-full transition-all', signalBgBar(net.signal))}
                    style={{ width: `${Math.min(100, Math.abs(net.signal) / 100 * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Client details */}
        <div className="rounded-xl border border-kali-600 bg-kali-800 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Users className="h-5 w-5 text-cyan-accent" />
            <h3 className="font-mono text-sm font-bold text-cyan-accent">
              {selectedAp ? `CLIENTS — ${sampleNetworks.find((n) => n.bssid === selectedAp)?.essid || selectedAp}` : 'CLIENT LIST'}
            </h3>
          </div>

          {selectedAp ? (
            <div className="space-y-2 max-h-[500px] overflow-y-auto">
              {apClients.length > 0 ? apClients.map((client) => (
                <div key={client.id} className="p-3 rounded-lg bg-kali-700/30 border border-kali-600">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm text-gray-200">{client.mac}</span>
                    <span className={cn('font-mono text-xs font-bold', signalColor(client.signal))}>{client.signal} dBm</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-mono text-xs text-gray-500">{client.vendor}</span>
                    <span className="text-gray-700">•</span>
                    <span className="font-mono text-xs text-gray-500">{client.packets.toLocaleString()} packets</span>
                  </div>
                  {client.probes.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      <span className="font-mono text-[10px] text-gray-600">Probes:</span>
                      {client.probes.map((p) => (
                        <span key={p} className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-kali-600 text-gray-400">{p}</span>
                      ))}
                    </div>
                  )}
                </div>
              )) : (
                <div className="text-center py-8 text-gray-600 font-mono text-sm">
                  No clients connected to this AP
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3 max-h-[500px] overflow-y-auto">
              {/* Connected Clients */}
              <div>
                <div className="font-mono text-xs text-green-accent mb-2 flex items-center gap-1">
                  <div className="h-2 w-2 rounded-full bg-green-accent" /> Connected ({connectedClients.length})
                </div>
                <div className="space-y-1.5">
                  {connectedClients.map((client) => (
                    <div key={client.id} className="flex items-center justify-between p-2 rounded bg-kali-700/20 text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-mono text-gray-300 truncate">{client.mac}</span>
                        <span className="text-gray-700">→</span>
                        <span className="font-mono text-gray-500 truncate">{client.essid}</span>
                      </div>
                      <span className={cn('font-mono shrink-0', signalColor(client.signal))}>{client.signal} dBm</span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Unassociated Clients */}
              {unassociatedClients.length > 0 && (
                <div>
                  <div className="font-mono text-xs text-orange-accent mb-2 flex items-center gap-1 mt-3">
                    <div className="h-2 w-2 rounded-full bg-orange-accent" /> Unassociated ({unassociatedClients.length})
                  </div>
                  <div className="space-y-1.5">
                    {unassociatedClients.map((client) => (
                      <div key={client.id} className="flex items-center justify-between p-2 rounded bg-kali-700/20 text-xs">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-mono text-gray-300">{client.mac}</span>
                          <span className="font-mono text-gray-600">{client.vendor}</span>
                        </div>
                        <div className="flex gap-1 flex-wrap max-w-[200px] justify-end">
                          {client.probes.slice(0, 3).map((p) => (
                            <span key={p} className="font-mono text-[10px] px-1 py-0.5 rounded bg-kali-600 text-gray-400 truncate max-w-[80px]">{p}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
