import { useState } from 'react';
import { FileText, Download, Copy, Check, Terminal, Shield, AlertTriangle, Wifi, Lock, Signal, Activity } from 'lucide-react';
import { sampleNetworks, sampleHandshakes, sampleAttacks, sampleClients } from '../data/sampleData';
import { cn } from '../utils/cn';

type ReportSection = 'summary' | 'aps' | 'clients' | 'handshakes' | 'attacks' | 'full';

const sectionLabels: Record<ReportSection, string> = {
  summary: 'Executive Summary',
  aps: 'Access Points',
  clients: 'Client Analysis',
  handshakes: 'Handshake Collection',
  attacks: 'Attack Sessions',
  full: 'Full Report',
};

export default function Reports() {
  const [activeSection, setActiveSection] = useState<ReportSection>('summary');
  const [copied, setCopied] = useState(false);

  const totalAPs = sampleNetworks.length;
  const openAPs = sampleNetworks.filter((n) => n.security.some((s) => s === 'Open')).length;
  const wepAPs = sampleNetworks.filter((n) => n.security.some((s) => s === 'WEP')).length;
  const wpa2APs = sampleNetworks.filter((n) => n.security.some((s) => s === 'WPA2')).length;
  const wpa3APs = sampleNetworks.filter((n) => n.security.some((s) => s === 'WPA3' || s === 'WPA3-Enterprise')).length;
  const enterpriseAPs = sampleNetworks.filter((n) => n.security.some((s) => s.includes('Enterprise'))).length;
  const handshakesTotal = sampleHandshakes.length;
  const crackableHandshakes = sampleHandshakes.filter((h) => h.crackable).length;
  const crackedHandshakes = sampleHandshakes.filter((h) => h.cracked).length;
  const totalClients = sampleClients.length;
  const attacksCompleted = sampleAttacks.filter((a) => a.status === 'Completed').length;
  const attacksFailed = sampleAttacks.filter((a) => a.status === 'Failed').length;

  const generateReportText = () => {
    const lines: string[] = [];
    lines.push('='.repeat(60));
    lines.push('  KALI LINUX Wi-Fi PENETRATION TEST REPORT');
    lines.push('='.repeat(60));
    lines.push('');
    lines.push(`Date: ${new Date().toUTCString()}`);
    lines.push(`Tool: kali-wifi v2.0`);
    lines.push(`Interface: wlan0mon (Monitor Mode)`);
    lines.push('');
    lines.push('-'.repeat(60));
    lines.push('  EXECUTIVE SUMMARY');
    lines.push('-'.repeat(60));
    lines.push(`  Total APs Discovered: ${totalAPs}`);
    lines.push(`  High-Risk (Open/WEP): ${openAPs + wepAPs}`);
    lines.push(`  WPA2 Secured: ${wpa2APs}`);
    lines.push(`  WPA3/Enterprise: ${wpa3APs + enterpriseAPs}`);
    lines.push(`  Handshakes Captured: ${handshakesTotal}`);
    lines.push(`  Cracked: ${crackedHandshakes} | Crackable: ${crackableHandshakes}`);
    lines.push(`  Clients Observed: ${totalClients}`);
    lines.push('');
    lines.push('-'.repeat(60));
    lines.push('  ACCESS POINT DETAIL');
    lines.push('-'.repeat(60));
    for (const net of sampleNetworks) {
      lines.push(`  ${net.essid || '<Hidden>'} [${net.bssid}]`);
      lines.push(`    Channel: ${net.channel} | Band: ${net.band} | Signal: ${net.signal} dBm`);
      lines.push(`    Security: ${net.security.join(', ')} | Encryption: ${net.encryption}`);
      lines.push(`    Vendor: ${net.vendor} | Clients: ${net.clients}`);
      lines.push('');
    }
    lines.push('-'.repeat(60));
    lines.push('  HANDSHAKE COLLECTION');
    lines.push('-'.repeat(60));
    for (const hs of sampleHandshakes) {
      lines.push(`  ${hs.essid} [${hs.bssid}] - ${hs.type}`);
      lines.push(`    Captured: ${hs.captured} | Frames: ${hs.frameCount} | Crackable: ${hs.crackable}`);
      if (hs.cracked) lines.push(`    CRACKED: ${hs.password}`);
      lines.push('');
    }
    lines.push('='.repeat(60));
    lines.push('  END OF REPORT');
    lines.push('='.repeat(60));
    return lines.join('\n');
  };

  const copyReport = () => {
    navigator.clipboard.writeText(generateReportText()).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sections: ReportSection[] = ['summary', 'aps', 'clients', 'handshakes', 'attacks', 'full'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <FileText className="h-6 w-6 text-cyan-accent" />
          <h2 className="font-mono text-lg font-bold text-cyan-accent">PENTEST REPORT GENERATOR</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={copyReport}
            className="flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs bg-cyan-accent/10 text-cyan-accent border border-cyan-accent/30 hover:bg-cyan-accent/20 transition-all"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied!' : 'Copy Report'}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs bg-green-accent/10 text-green-accent border border-green-accent/20 hover:bg-green-accent/20 transition-all">
            <Download className="h-3.5 w-3.5" />
            Export .txt
          </button>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="flex flex-wrap gap-2">
        {sections.map((sec) => (
          <button
            key={sec}
            onClick={() => setActiveSection(sec)}
            className={cn(
              'px-4 py-2 rounded-lg font-mono text-xs transition-all border',
              activeSection === sec
                ? 'bg-cyan-accent/15 text-cyan-accent border-cyan-accent/30'
                : 'text-gray-500 bg-kali-800 border-kali-600 hover:border-kali-500'
            )}
          >
            {sectionLabels[sec]}
          </button>
        ))}
      </div>

      {/* Summary Section */}
      {activeSection === 'summary' && (
        <div className="rounded-xl border border-kali-600 bg-kali-800 p-6">
          <h3 className="font-mono text-sm font-bold text-cyan-accent mb-4 flex items-center gap-2">
            <Shield className="h-4 w-4" /> EXECUTIVE SUMMARY
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Total APs', value: totalAPs, color: 'text-cyan-accent', bg: 'bg-cyan-accent/5 border-cyan-accent/20', icon: Wifi },
              { label: 'High Risk APs', value: openAPs + wepAPs, color: 'text-red-accent', bg: 'bg-red-accent/5 border-red-accent/20', icon: AlertTriangle },
              { label: 'Cracked HS', value: crackedHandshakes, color: 'text-green-accent', bg: 'bg-green-accent/5 border-green-accent/20', icon: Lock },
              { label: 'Clients', value: totalClients, color: 'text-purple-accent', bg: 'bg-purple-accent/5 border-purple-accent/20', icon: Signal },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.label} className={cn('rounded-lg border p-4', card.bg)}>
                  <Icon className={cn('h-5 w-5 mb-2', card.color)} />
                  <div className={cn('text-2xl font-bold font-mono', card.color)}>{card.value}</div>
                  <div className="text-xs text-gray-500 mt-1">{card.label}</div>
                </div>
              );
            })}
          </div>

          {/* Security Breakdown */}
          <div className="space-y-4">
            <h4 className="font-mono text-xs text-gray-500 uppercase">Security Posture</h4>
            <div className="space-y-3">
              {[
                { label: 'Open Networks', count: openAPs, total: totalAPs, color: 'bg-red-accent' },
                { label: 'WEP (Crackable)', count: wepAPs, total: totalAPs, color: 'bg-orange-accent' },
                { label: 'WPA/WPA2', count: wpa2APs, total: totalAPs, color: 'bg-yellow-accent' },
                { label: 'WPA3/Enterprise', count: wpa3APs + enterpriseAPs, total: totalAPs, color: 'bg-green-accent' },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-xs text-gray-400">{item.label}</span>
                    <span className="font-mono text-xs text-gray-500">{item.count} / {item.total}</span>
                  </div>
                  <div className="w-full bg-kali-700 rounded-full h-2 overflow-hidden">
                    <div className={cn('h-full rounded-full', item.color)} style={{ width: `${(item.count / item.total) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 p-4 rounded-lg bg-kali-700/30 border border-kali-600">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-red-accent" />
                <span className="font-mono text-xs text-red-accent">KEY FINDINGS</span>
              </div>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-xs text-gray-400">
                  <span className="text-red-accent shrink-0">•</span>
                  <span><strong className="text-gray-300">{openAPs} open networks</strong> detected — clients are vulnerable to sniffing, MITM, and session hijacking.</span>
                </li>
                <li className="flex items-start gap-2 text-xs text-gray-400">
                  <span className="text-red-accent shrink-0">•</span>
                  <span><strong className="text-gray-300">{wepAPs} WEP-encrypted network(s)</strong> — WEP is cryptographically broken and crackable in minutes.</span>
                </li>
                <li className="flex items-start gap-2 text-xs text-gray-400">
                  <span className="text-yellow-accent shrink-0">•</span>
                  <span><strong className="text-gray-300">{crackableHandshakes} crackable handshake(s)</strong> captured — ready for offline dictionary attack.</span>
                </li>
                <li className="flex items-start gap-2 text-xs text-gray-400">
                  <span className="text-green-accent shrink-0">•</span>
                  <span><strong className="text-gray-300">{crackedHandshakes} password(s) recovered</strong> — {sampleHandshakes.filter((h) => h.cracked).map((h) => h.password).join(', ')}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* AP Section */}
      {activeSection === 'aps' && (
        <div className="rounded-xl border border-kali-600 bg-kali-800 p-6">
          <h3 className="font-mono text-sm font-bold text-cyan-accent mb-4 flex items-center gap-2">
            <Wifi className="h-4 w-4" /> ACCESS POINT INVENTORY
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-kali-600">
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">BSSID</th>
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">ESSID</th>
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">CH</th>
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Band</th>
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Signal</th>
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Security</th>
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Vendor</th>
                  <th className="font-mono text-xs text-gray-500 pb-3">Clients</th>
                </tr>
              </thead>
              <tbody>
                {sampleNetworks.map((net) => (
                  <tr key={net.id} className="border-b border-kali-700/50 hover:bg-kali-700/20">
                    <td className="font-mono text-xs text-gray-400 py-2 pr-4">{net.bssid}</td>
                    <td className="font-mono text-xs text-gray-200 py-2 pr-4">{net.essid || '—'}</td>
                    <td className="font-mono text-xs text-cyan-accent py-2 pr-4">{net.channel}</td>
                    <td className="font-mono text-xs text-gray-400 py-2 pr-4">{net.band}</td>
                    <td className="font-mono text-xs text-gray-400 py-2 pr-4">{net.signal} dBm</td>
                    <td className="py-2 pr-4">
                      <div className="flex flex-wrap gap-1">
                        {net.security.map((s) => (
                          <span key={s} className={cn(
                            'px-1.5 py-0.5 rounded text-[10px] font-mono border',
                            s === 'Open' || s === 'WEP' ? 'bg-red-accent/10 text-red-accent border-red-accent/20' :
                            s === 'WPA3' ? 'bg-green-accent/10 text-green-accent border-green-accent/20' :
                            'bg-cyan-accent/10 text-cyan-accent border-cyan-accent/20'
                          )}>{s}</span>
                        ))}
                      </div>
                    </td>
                    <td className="font-mono text-xs text-gray-500 py-2 pr-4">{net.vendor}</td>
                    <td className="font-mono text-xs text-gray-400 py-2">{net.clients}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Clients Section */}
      {activeSection === 'clients' && (
        <div className="rounded-xl border border-kali-600 bg-kali-800 p-6">
          <h3 className="font-mono text-sm font-bold text-cyan-accent mb-4 flex items-center gap-2">
            <Signal className="h-4 w-4" /> CLIENT ANALYSIS
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-kali-600">
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">MAC Address</th>
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Vendor</th>
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Associated AP</th>
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Signal</th>
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Packets</th>
                  <th className="font-mono text-xs text-gray-500 pb-3">Probe Requests</th>
                </tr>
              </thead>
              <tbody>
                {sampleClients.map((client) => (
                  <tr key={client.id} className="border-b border-kali-700/50 hover:bg-kali-700/20">
                    <td className="font-mono text-xs text-gray-300 py-2 pr-4">{client.mac}</td>
                    <td className="font-mono text-xs text-gray-400 py-2 pr-4">{client.vendor}</td>
                    <td className="font-mono text-xs text-gray-400 py-2 pr-4">{client.essid || '—'}</td>
                    <td className="font-mono text-xs text-gray-400 py-2 pr-4">{client.signal} dBm</td>
                    <td className="font-mono text-xs text-gray-400 py-2 pr-4">{client.packets.toLocaleString()}</td>
                    <td className="py-2">
                      <div className="flex flex-wrap gap-1">
                        {client.probes.map((p) => (
                          <span key={p} className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-kali-600 text-gray-400">{p}</span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Handshakes Section */}
      {activeSection === 'handshakes' && (
        <div className="rounded-xl border border-kali-600 bg-kali-800 p-6">
          <h3 className="font-mono text-sm font-bold text-cyan-accent mb-4 flex items-center gap-2">
            <Lock className="h-4 w-4" /> HANDSHAKE COLLECTION
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-kali-600">
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">BSSID</th>
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">ESSID</th>
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Type</th>
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Captured</th>
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Frames</th>
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Size</th>
                  <th className="font-mono text-xs text-gray-500 pb-3">Result</th>
                </tr>
              </thead>
              <tbody>
                {sampleHandshakes.map((hs) => (
                  <tr key={hs.id} className="border-b border-kali-700/50 hover:bg-kali-700/20">
                    <td className="font-mono text-xs text-gray-400 py-2 pr-4">{hs.bssid}</td>
                    <td className="font-mono text-xs text-gray-200 py-2 pr-4">{hs.essid}</td>
                    <td className="py-2 pr-4">
                      <span className={cn('font-mono text-xs px-2 py-0.5 rounded border',
                        hs.type === 'WPA3' ? 'bg-green-accent/10 text-green-accent border-green-accent/20' :
                        hs.type === 'WPA2' ? 'bg-cyan-accent/10 text-cyan-accent border-cyan-accent/20' :
                        'bg-yellow-accent/10 text-yellow-accent border-yellow-accent/20'
                      )}>{hs.type}</span>
                    </td>
                    <td className="font-mono text-xs text-gray-400 py-2 pr-4">{hs.captured}</td>
                    <td className="font-mono text-xs text-gray-400 py-2 pr-4">{hs.frameCount}</td>
                    <td className="font-mono text-xs text-gray-400 py-2 pr-4">{hs.size}</td>
                    <td className="py-2">
                      {hs.cracked ? (
                        <span className="font-mono text-xs text-green-accent font-bold">{hs.password}</span>
                      ) : hs.crackable ? (
                        <span className="font-mono text-xs text-yellow-accent">Crackable</span>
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
      )}

      {/* Attacks Section */}
      {activeSection === 'attacks' && (
        <div className="rounded-xl border border-kali-600 bg-kali-800 p-6">
          <h3 className="font-mono text-sm font-bold text-cyan-accent mb-4 flex items-center gap-2">
            <Activity className="h-4 w-4" /> ATTACK SESSION LOG
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-kali-600">
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">ID</th>
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Type</th>
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Target</th>
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Status</th>
                  <th className="font-mono text-xs text-gray-500 pb-3 pr-4">Time</th>
                  <th className="font-mono text-xs text-gray-500 pb-3">Duration</th>
                </tr>
              </thead>
              <tbody>
                {sampleAttacks.map((atk) => (
                  <tr key={atk.id} className="border-b border-kali-700/50 hover:bg-kali-700/20">
                    <td className="font-mono text-xs text-gray-500 py-2 pr-4">{atk.id}</td>
                    <td className="font-mono text-xs text-gray-200 py-2 pr-4">{atk.type}</td>
                    <td className="font-mono text-xs text-gray-400 py-2 pr-4 max-w-[200px] truncate">{atk.target}</td>
                    <td className="py-2 pr-4">
                      <span className={cn('font-mono text-xs px-2 py-0.5 rounded border',
                        atk.status === 'Completed' ? 'bg-green-accent/10 text-green-accent border-green-accent/20' :
                        atk.status === 'Running' ? 'bg-cyan-accent/10 text-cyan-accent border-cyan-accent/20' :
                        atk.status === 'Failed' ? 'bg-red-accent/10 text-red-accent border-red-accent/20' :
                        'bg-gray-400/10 text-gray-400 border-gray-400/20'
                      )}>{atk.status}</span>
                    </td>
                    <td className="font-mono text-xs text-gray-400 py-2 pr-4">{atk.startTime}</td>
                    <td className="font-mono text-xs text-gray-400 py-2">{atk.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Full Report */}
      {activeSection === 'full' && (
        <div className="rounded-xl border border-kali-600 bg-kali-800 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-kali-700 border-b border-kali-600">
            <Terminal className="h-3.5 w-3.5 text-gray-500" />
            <span className="font-mono text-xs text-gray-500">report.txt</span>
          </div>
          <pre className="p-6 font-mono text-xs text-gray-300 overflow-x-auto whitespace-pre leading-relaxed">
            {generateReportText()}
          </pre>
        </div>
      )}
    </div>
  );
}
