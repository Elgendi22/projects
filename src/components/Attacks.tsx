import { useState } from 'react';
import { Zap, Play, Square, AlertTriangle, CheckCircle2, XCircle, Clock, ChevronDown, ChevronUp, Shield, Wifi, Radio, Lock } from 'lucide-react';
import { sampleAttacks } from '../data/sampleData';
import { cn } from '../utils/cn';
import type { AttackType } from '../data/types';

const attackInfo: Record<AttackType, { icon: typeof Zap; description: string; risk: string; mitre: string; preReq: string[] }> = {
  'Deauth': { icon: Wifi, description: 'Forge deauthentication frames to disconnect clients and capture 4-way handshake', risk: 'Medium', mitre: 'T1595.001', preReq: ['Monitor mode', 'Target BSSID', 'aireplay-ng'] },
  'PMKID Capture': { icon: Lock, description: 'Extract PMKID from RSN IE in EAPOL frames without client interaction', risk: 'Low', mitre: 'T1595.001', preReq: ['Monitor mode', 'Target BSSID with PMKID', 'hcxdumptool'] },
  'WPS Pixie': { icon: Shield, description: 'Offline WPS PIN recovery using Pixie Dust attack on weak PRNG', risk: 'Medium', mitre: 'T1110', preReq: ['Monitor mode', 'WPS-enabled AP', 'reaver/pixiewps'] },
  'WPS PIN Brute': { icon: Radio, description: 'Online WPS PIN brute-force attack (10^4 attempts + checksum)', risk: 'High', mitre: 'T1110', preReq: ['Monitor mode', 'WPS-enabled AP', 'reaver/bully'] },
  'WPA Dictionary': { icon: Lock, description: 'Offline dictionary/brute-force against captured WPA handshake', risk: 'Low', mitre: 'T1110.001', preReq: ['Captured handshake', 'Wordlist', 'hashcat/aircrack-ng'] },
  'Evil Twin': { icon: Wifi, description: 'Rogue AP with captive portal to harvest credentials (EAP/PEAP)', risk: 'High', mitre: 'T1557.001', preReq: ['hostapd-wpe', 'DHCP server', 'Monitor mode'] },
  'KARMA': { icon: Radio, description: 'Respond to all probe requests to lure clients to attacker AP', risk: 'High', mitre: 'T1557.001', preReq: ['hostapd/mana-toolkit', 'Monitor mode'] },
  'Beacon Flood': { icon: Wifi, description: 'Flood thousands of fake beacon frames to confuse scanners', risk: 'Medium', mitre: 'T1595.002', preReq: ['Monitor mode', 'mdk4'] },
  'Probe Sniff': { icon: Radio, description: 'Passively collect probe requests to map client movement history', risk: 'Low', mitre: 'T1595.001', preReq: ['Monitor mode', 'airodump-ng/hcxdumptool'] },
  'PMKID Hashcat': { icon: Lock, description: 'Crack PMKID with hashcat mode 22000 (GPU accelerated)', risk: 'Low', mitre: 'T1110.001', preReq: ['PMKID captured', 'hashcat', 'GPU'] },
};

export default function Attacks() {
  const [expanded, setExpanded] = useState<string | null>(null);

  const statusIcons: Record<string, typeof CheckCircle2> = {
    Completed: CheckCircle2,
    Running: Play,
    Failed: XCircle,
    Queued: Clock,
  };

  const statusColors: Record<string, string> = {
    Completed: 'text-green-accent',
    Running: 'text-cyan-accent',
    Failed: 'text-red-accent',
    Queued: 'text-gray-500',
  };

  const activeAttack = sampleAttacks.find((a) => a.status === 'Running');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Zap className="h-6 w-6 text-cyan-accent" />
          <h2 className="font-mono text-lg font-bold text-cyan-accent">ATTACK SESSIONS</h2>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs bg-cyan-accent/10 text-cyan-accent border border-cyan-accent/30 hover:bg-cyan-accent/20 transition-all">
            <Play className="h-3.5 w-3.5" />
            New Attack
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs bg-red-accent/10 text-red-accent border border-red-accent/30 hover:bg-red-accent/20 transition-all">
            <Square className="h-3.5 w-3.5" />
            Stop All
          </button>
        </div>
      </div>

      {/* Active Attack Highlight */}
      {activeAttack && (
        <div className="rounded-xl border border-cyan-accent/30 bg-kali-800 p-5 pulse-cyan">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-3 w-3 rounded-full bg-cyan-accent animate-pulse" />
            <span className="font-mono text-sm text-cyan-accent font-bold">ACTIVE ATTACK</span>
          </div>
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="font-mono text-lg text-gray-200">{activeAttack.type}</span>
              <span className="text-gray-500 font-mono text-sm ml-2">on {activeAttack.target}</span>
            </div>
            <span className="font-mono text-sm text-cyan-accent">{activeAttack.progress}%</span>
          </div>
          <div className="w-full bg-kali-700 rounded-full h-2.5 overflow-hidden mb-2">
            <div className="bg-gradient-to-r from-cyan-accent to-green-accent h-full rounded-full transition-all duration-500" style={{ width: `${activeAttack.progress}%` }} />
          </div>
          <p className="font-mono text-xs text-gray-500">{activeAttack.details}</p>
          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-1.5">
              <Clock className="h-3 w-3 text-gray-500" />
              <span className="font-mono text-xs text-gray-500">Started: {activeAttack.startTime}</span>
            </div>
            <span className="font-mono text-xs text-gray-600">Duration: {activeAttack.duration}</span>
          </div>
        </div>
      )}

      {/* Attack Types Reference */}
      <div className="rounded-xl border border-kali-600 bg-kali-800 p-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="h-5 w-5 text-yellow-accent" />
          <h3 className="font-mono text-sm font-bold text-yellow-accent">ATTACK REFERENCE</h3>
          <span className="font-mono text-xs text-gray-500">MITRE ATT&amp;CK Wi-Fi</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {(Object.keys(attackInfo) as AttackType[]).map((atkType) => {
            const info = attackInfo[atkType];
            const Icon = info.icon;
            return (
              <div key={atkType} className={cn(
                'rounded-lg border p-4 transition-all cursor-pointer',
                expanded === atkType ? 'border-cyan-accent/40 bg-cyan-accent/5' : 'border-kali-600 bg-kali-700/30 hover:border-kali-500'
              )}
              onClick={() => setExpanded(expanded === atkType ? null : atkType)}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-cyan-accent" />
                    <span className="font-mono text-sm text-gray-200">{atkType}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      'font-mono text-[10px] px-1.5 py-0.5 rounded border',
                      info.risk === 'High' ? 'bg-red-accent/10 text-red-accent border-red-accent/20' :
                      info.risk === 'Medium' ? 'bg-orange-accent/10 text-orange-accent border-orange-accent/20' :
                      'bg-green-accent/10 text-green-accent border-green-accent/20'
                    )}>
                      {info.risk} Risk
                    </span>
                    {expanded === atkType ? <ChevronUp className="h-4 w-4 text-gray-500" /> : <ChevronDown className="h-4 w-4 text-gray-500" />}
                  </div>
                </div>
                {expanded === atkType && (
                  <div className="mt-3 pt-3 border-t border-kali-600 space-y-2">
                    <p className="text-xs text-gray-400">{info.description}</p>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-gray-600">MITRE:</span>
                      <span className="font-mono text-xs text-purple-accent">{info.mitre}</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-gray-600">Prerequisites:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {info.preReq.map((pr) => (
                          <span key={pr} className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-kali-600 text-gray-400">{pr}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Attack History */}
      <div className="rounded-xl border border-kali-600 bg-kali-800 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="h-5 w-5 text-cyan-accent" />
          <h3 className="font-mono text-sm font-bold text-cyan-accent">SESSION HISTORY</h3>
        </div>
        <div className="space-y-2">
          {sampleAttacks.map((atk) => {
            const StatusIcon = statusIcons[atk.status] || Clock;
            return (
              <div key={atk.id} className="flex items-start gap-3 p-3 rounded-lg bg-kali-700/30 border border-kali-600 hover:border-cyan-accent/20 transition-all">
                <StatusIcon className={cn('h-4 w-4 mt-0.5 shrink-0', statusColors[atk.status])} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm text-gray-200">{atk.type}</span>
                    <span className={cn(
                      'px-1.5 py-0.5 rounded text-[10px] font-mono border',
                      atk.status === 'Running' ? 'bg-cyan-accent/10 text-cyan-accent border-cyan-accent/20' :
                      atk.status === 'Completed' ? 'bg-green-accent/10 text-green-accent border-green-accent/20' :
                      atk.status === 'Failed' ? 'bg-red-accent/10 text-red-accent border-red-accent/20' :
                      'bg-gray-400/10 text-gray-400 border-gray-400/20'
                    )}>
                      {atk.status}
                    </span>
                  </div>
                  <div className="font-mono text-xs text-gray-500 truncate mt-0.5">{atk.target}</div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="font-mono text-[10px] text-gray-600">{atk.id}</span>
                    <span className="font-mono text-[10px] text-gray-600">{atk.startTime}</span>
                    <span className="font-mono text-[10px] text-gray-600">{atk.duration}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
