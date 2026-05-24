import { Wifi, WifiOff, Shield, Signal, Zap, Users, Lock, Cpu } from 'lucide-react';
import { sampleNetworks, sampleClients, sampleHandshakes, sampleAttacks } from '../data/sampleData';
import { cn } from '../utils/cn';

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

const signalBars = (dBm: number) => {
  if (dBm >= -50) return 4;
  if (dBm >= -65) return 3;
  if (dBm >= -75) return 2;
  if (dBm >= -85) return 1;
  return 0;
};

const securityBadge = (sec: string) => {
  if (sec.includes('WEP')) return 'bg-red-accent/10 text-red-accent border-red-accent/30';
  if (sec.includes('Open')) return 'bg-red-accent/10 text-red-accent border-red-accent/30';
  if (sec.includes('WPA3')) return 'bg-green-accent/10 text-green-accent border-green-accent/20';
  if (sec.includes('Enterprise')) return 'bg-purple-accent/10 text-purple-accent border-purple-accent/20';
  if (sec.includes('WPA2')) return 'bg-yellow-accent/10 text-yellow-accent border-yellow-accent/20';
  if (sec.includes('WPA')) return 'bg-orange-accent/10 text-orange-accent border-orange-accent/20';
  return 'bg-gray-400/10 text-gray-400 border-gray-400/20';
};

export default function Dashboard() {
  const totalAPs = sampleNetworks.length;
  const totalClients = sampleClients.length;
  const openNetworks = sampleNetworks.filter((n) => n.security.some((s) => s === 'Open')).length;
  const wepNetworks = sampleNetworks.filter((n) => n.security.some((s) => s === 'WEP')).length;
  const handshakesCaptured = sampleHandshakes.filter((h) => h.frameCount >= 4).length;
  const activeAttacks = sampleAttacks.filter((a) => a.status === 'Running').length;
  const crackedCount = sampleHandshakes.filter((h) => h.cracked).length;

  const stats = [
    { label: 'Access Points', value: totalAPs, icon: Wifi, color: 'text-cyan-accent', bg: 'border-cyan-accent/20 bg-cyan-accent/5' },
    { label: 'Clients Detected', value: totalClients, icon: Users, color: 'text-blue-400', bg: 'border-blue-400/20 bg-blue-400/5' },
    { label: 'Open/WEP Networks', value: openNetworks + wepNetworks, icon: Shield, color: 'text-red-accent', bg: 'border-red-accent/20 bg-red-accent/5' },
    { label: 'Handshakes', value: handshakesCaptured, icon: Lock, color: 'text-yellow-accent', bg: 'border-yellow-accent/20 bg-yellow-accent/5' },
    { label: 'Active Attacks', value: activeAttacks, icon: Zap, color: 'text-orange-accent', bg: 'border-orange-accent/20 bg-orange-accent/5' },
    { label: 'Cracked', value: crackedCount, icon: Cpu, color: 'text-green-accent', bg: 'border-green-accent/20 bg-green-accent/5' },
  ];

  const topNetworks = [...sampleNetworks].sort((a, b) => b.signal - a.signal).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Terminal Header */}
      <div className="rounded-xl border border-kali-600 bg-kali-800 overflow-hidden scanline-effect relative">
        <div className="flex items-center gap-2 px-4 py-2.5 bg-kali-700 border-b border-kali-600 relative z-10">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-500/80" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <div className="h-3 w-3 rounded-full bg-green-500/80" />
          </div>
          <span className="font-mono text-xs text-gray-500 ml-2">root@kali:~/wifi#</span>
        </div>
        <div className="p-4 font-mono text-sm relative z-10">
          <div className="text-gray-500"># iwconfig wlan0mon</div>
          <div className="text-cyan-accent mt-1">
            wlan0mon  IEEE 802.11  <span className="text-green-accent">Mode:Monitor</span>  Frequency:2.437 GHz  Channel:6
          </div>
          <div className="text-gray-500 mt-2"># airodump-ng --band abg -w capture wlan0mon</div>
          <div className="mt-1">
            <span className="text-cyan-accent">BSSID</span>              <span className="text-gray-500">PWR</span>  <span className="text-cyan-accent">CH</span>  <span className="text-gray-500">ENC</span>      <span className="text-cyan-accent">ESSID</span>
          </div>
          {topNetworks.slice(0, 3).map((net) => (
            <div key={net.id} className="text-gray-400">
              {net.bssid}  <span className={signalColor(net.signal)}>{net.signal}</span>  <span className="text-green-accent">{String(net.channel).padStart(2)}</span>  {net.security.join('/').padEnd(10)} <span className="text-cyan-accent">{net.essid || '&lt;hidden&gt;'}</span>
            </div>
          ))}
          <div className="flex items-center mt-3">
            <span className="text-red-accent"># </span>
            <span className="text-cyan-accent cursor-blink">█</span>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className={cn('rounded-xl border p-4 transition-all hover:scale-[1.02]', stat.bg, 'bg-kali-800')}>
              <Icon className={cn('h-5 w-5 mb-2', stat.color)} />
              <div className={cn('text-2xl font-bold font-mono', stat.color)}>{stat.value}</div>
              <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Networks */}
        <div className="rounded-xl border border-kali-600 bg-kali-800 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Signal className="h-5 w-5 text-cyan-accent" />
            <h3 className="font-mono text-sm font-bold text-cyan-accent">TOP NETWORKS BY SIGNAL</h3>
          </div>
          <div className="space-y-3">
            {topNetworks.map((net) => (
              <div key={net.id} className="flex items-center gap-3 p-3 rounded-lg bg-kali-700/50 border border-kali-600 hover:border-cyan-accent/30 transition-all">
                {/* Signal Bars */}
                <div className="flex items-end gap-0.5 h-6 shrink-0">
                  {[1, 2, 3, 4].map((bar) => (
                    <div
                      key={bar}
                      className={cn(
                        'w-1.5 rounded-t transition-all',
                        bar <= signalBars(net.signal) ? signalBg(net.signal) : 'bg-kali-600'
                      )}
                      style={{ height: `${bar * 6}px` }}
                    />
                  ))}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm text-gray-200 truncate">{net.essid || '&lt;Hidden SSID&gt;'}</span>
                    {net.tags.includes('Hidden') && <WifiOff className="h-3 w-3 text-gray-500 shrink-0" />}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="font-mono text-xs text-gray-500">{net.bssid}</span>
                    <span className="text-gray-700">•</span>
                    <span className="font-mono text-xs text-gray-500">CH {net.channel}</span>
                    <span className="text-gray-700">•</span>
                    <span className={cn('font-mono text-xs font-bold', signalColor(net.signal))}>{net.signal} dBm</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 justify-end">
                  {net.security.map((sec) => (
                    <span key={sec} className={cn('px-1.5 py-0.5 rounded text-[10px] font-mono border', securityBadge(sec))}>
                      {sec}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Attack Sessions */}
        <div className="rounded-xl border border-kali-600 bg-kali-800 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="h-5 w-5 text-cyan-accent" />
            <h3 className="font-mono text-sm font-bold text-cyan-accent">ATTACK SESSIONS</h3>
          </div>
          <div className="space-y-3">
            {sampleAttacks.map((atk) => (
              <div key={atk.id} className="p-3 rounded-lg bg-kali-700/50 border border-kali-600 hover:border-cyan-accent/30 transition-all">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      'px-1.5 py-0.5 rounded text-[10px] font-mono border',
                      atk.status === 'Running' ? 'bg-green-accent/10 text-green-accent border-green-accent/20' :
                      atk.status === 'Completed' ? 'bg-cyan-accent/10 text-cyan-accent border-cyan-accent/20' :
                      atk.status === 'Failed' ? 'bg-red-accent/10 text-red-accent border-red-accent/20' :
                      'bg-gray-400/10 text-gray-400 border-gray-400/20'
                    )}>
                      {atk.status}
                    </span>
                    <span className="font-mono text-xs text-gray-400">{atk.type}</span>
                  </div>
                  <span className="font-mono text-xs text-gray-500">{atk.duration}</span>
                </div>
                <div className="font-mono text-xs text-gray-500 truncate">{atk.target}</div>
                {atk.status === 'Running' && (
                  <div className="mt-2 w-full bg-kali-700 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-cyan-accent h-full rounded-full transition-all duration-500" style={{ width: `${atk.progress}%` }} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Handshake Collection */}
      <div className="rounded-xl border border-kali-600 bg-kali-800 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Lock className="h-5 w-5 text-cyan-accent" />
          <h3 className="font-mono text-sm font-bold text-cyan-accent">HANDSHAKE COLLECTION</h3>
          <span className="font-mono text-xs text-gray-500">({sampleHandshakes.length} captures)</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-kali-600">
                <th className="font-mono text-xs text-gray-500 pb-3 pr-4">BSSID</th>
                <th className="font-mono text-xs text-gray-500 pb-3 pr-4">ESSID</th>
                <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Type</th>
                <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Frames</th>
                <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Size</th>
                <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Status</th>
                <th className="font-mono text-xs text-gray-500 pb-3">Cracked</th>
              </tr>
            </thead>
            <tbody>
              {sampleHandshakes.map((hs) => (
                <tr key={hs.id} className="border-b border-kali-700/50 hover:bg-kali-700/30 transition-colors">
                  <td className="font-mono text-xs text-gray-400 py-3 pr-4">{hs.bssid}</td>
                  <td className="font-mono text-xs text-gray-200 py-3 pr-4">{hs.essid}</td>
                  <td className="py-3 pr-4">
                    <span className={cn(
                      'font-mono text-xs px-2 py-0.5 rounded border',
                      hs.type === 'WPA3' ? 'bg-green-accent/10 text-green-accent border-green-accent/20' :
                      hs.type === 'WPA2' ? 'bg-cyan-accent/10 text-cyan-accent border-cyan-accent/20' :
                      'bg-yellow-accent/10 text-yellow-accent border-yellow-accent/20'
                    )}>
                      {hs.type}
                    </span>
                  </td>
                  <td className="font-mono text-xs text-gray-400 py-3 pr-4">{hs.frameCount}</td>
                  <td className="font-mono text-xs text-gray-400 py-3 pr-4">{hs.size}</td>
                  <td className="py-3 pr-4">
                    <span className={cn(
                      'font-mono text-xs px-2 py-0.5 rounded border',
                      hs.crackable ? 'bg-green-accent/10 text-green-accent border-green-accent/20' : 'bg-red-accent/10 text-red-accent border-red-accent/20'
                    )}>
                      {hs.crackable ? 'Crackable' : 'Not Crackable'}
                    </span>
                  </td>
                  <td className="py-3">
                    {hs.cracked ? (
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-xs text-green-accent">✓</span>
                        <span className="font-mono text-xs text-green-accent/80">{hs.password}</span>
                      </div>
                    ) : (
                      <span className="font-mono text-xs text-gray-600">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
