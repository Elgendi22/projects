import type { WirelessNetwork, Client, Handshake, AttackSession, Tool, ScanResult } from './types';

export const sampleNetworks: WirelessNetwork[] = [
  {
    id: 'NET-001', bssid: 'AA:BB:CC:11:22:33', essid: 'CorpNet-Secure', channel: 6,
    band: '2.4 GHz', signal: -38, security: ['WPA2', 'WPS'], encryption: 'CCMP',
    vendor: 'Cisco Systems', clients: 12, firstSeen: '2026-01-10T08:15:00', lastSeen: '2026-01-10T14:22:00',
    tags: ['Corporate', 'WPS'],
  },
  {
    id: 'NET-002', bssid: 'BB:CC:DD:22:33:44', essid: 'Starbucks WiFi', channel: 1,
    band: '2.4 GHz', signal: -62, security: ['Open'], encryption: 'None',
    vendor: 'Aruba Networks', clients: 24, firstSeen: '2026-01-10T06:00:00', lastSeen: '2026-01-10T14:20:00',
    tags: ['Guest'],
  },
  {
    id: 'NET-003', bssid: 'CC:DD:EE:33:44:55', essid: 'NETGEAR87', channel: 11,
    band: '2.4 GHz', signal: -71, security: ['WPA2'], encryption: 'CCMP',
    vendor: 'Netgear', clients: 3, firstSeen: '2026-01-10T07:30:00', lastSeen: '2026-01-10T14:18:00',
    tags: ['IoT'],
  },
  {
    id: 'NET-004', bssid: 'DD:EE:FF:44:55:66', essid: 'AcmeCorp-5G', channel: 36,
    band: '5 GHz', signal: -45, security: ['WPA3', 'WPA3-Enterprise'], encryption: 'CCMP-256',
    vendor: 'Ubiquiti Networks', clients: 8, firstSeen: '2026-01-10T08:00:00', lastSeen: '2026-01-10T14:25:00',
    tags: ['Corporate', 'WPA3'],
  },
  {
    id: 'NET-005', bssid: 'EE:FF:00:55:66:77', essid: 'Linksys1234', channel: 3,
    band: '2.4 GHz', signal: -84, security: ['WEP'], encryption: 'WEP-40',
    vendor: 'Linksys', clients: 0, firstSeen: '2026-01-10T09:00:00', lastSeen: '2026-01-10T14:10:00',
    tags: ['IoT'],
  },
  {
    id: 'NET-006', bssid: 'FF:00:11:66:77:88', essid: 'Office-Guest', channel: 6,
    band: '2.4 GHz', signal: -55, security: ['WPA2'], encryption: 'CCMP',
    vendor: 'TP-Link', clients: 5, firstSeen: '2026-01-10T08:30:00', lastSeen: '2026-01-10T14:21:00',
    tags: ['Guest'],
  },
  {
    id: 'NET-007', bssid: '00:11:22:77:88:99', essid: '', channel: 9,
    band: '2.4 GHz', signal: -78, security: ['WPA2'], encryption: 'CCMP',
    vendor: 'D-Link', clients: 1, firstSeen: '2026-01-10T10:00:00', lastSeen: '2026-01-10T14:15:00',
    tags: ['Hidden'],
  },
  {
    id: 'NET-008', bssid: '11:22:33:88:99:AA', essid: 'BankCorp-Enterprise', channel: 149,
    band: '5 GHz', signal: -42, security: ['WPA2-Enterprise'], encryption: 'CCMP',
    vendor: 'Cisco Systems', clients: 31, firstSeen: '2026-01-10T06:30:00', lastSeen: '2026-01-10T14:28:00',
    tags: ['Corporate', 'Enterprise'],
  },
  {
    id: 'NET-009', bssid: '22:33:44:99:AA:BB', essid: 'HomeMesh_5G', channel: 44,
    band: '5 GHz', signal: -51, security: ['WPA2'], encryption: 'CCMP',
    vendor: 'ASUS', clients: 6, firstSeen: '2026-01-10T08:45:00', lastSeen: '2026-01-10T14:19:00',
    tags: ['Mesh'],
  },
  {
    id: 'NET-010', bssid: '33:44:55:AA:BB:CC', essid: 'FreeWiFi', channel: 1,
    band: '2.4 GHz', signal: -89, security: ['Open'], encryption: 'None',
    vendor: 'TP-Link', clients: 2, firstSeen: '2026-01-10T11:00:00', lastSeen: '2026-01-10T14:26:00',
    tags: ['Rogue'],
  },
];

export const sampleClients: Client[] = [
  { id: 'CL-001', mac: 'AA:00:11:22:33:44', associatedBssid: 'AA:BB:CC:11:22:33', essid: 'CorpNet-Secure', vendor: 'Apple', signal: -35, probes: ['CorpNet-Secure', 'Office WiFi'], packets: 45230, lastSeen: '2026-01-10T14:22:00' },
  { id: 'CL-002', mac: 'BB:00:11:22:33:45', associatedBssid: 'AA:BB:CC:11:22:33', essid: 'CorpNet-Secure', vendor: 'Samsung', signal: -48, probes: ['CorpNet-Secure'], packets: 32100, lastSeen: '2026-01-10T14:20:00' },
  { id: 'CL-003', mac: 'CC:00:11:22:33:46', associatedBssid: 'BB:CC:DD:22:33:44', essid: 'Starbucks WiFi', vendor: 'Intel', signal: -55, probes: ['Starbucks WiFi', 'Hotel-WiFi', 'Airport-Free'], packets: 18900, lastSeen: '2026-01-10T14:19:00' },
  { id: 'CL-004', mac: 'DD:00:11:22:33:47', associatedBssid: 'DD:EE:FF:44:55:66', essid: 'AcmeCorp-5G', vendor: 'Apple', signal: -40, probes: ['AcmeCorp-5G', 'AcmeCorp'], packets: 67100, lastSeen: '2026-01-10T14:25:00' },
  { id: 'CL-005', mac: 'EE:00:11:22:33:48', associatedBssid: '11:22:33:88:99:AA', essid: 'BankCorp-Enterprise', vendor: 'Dell', signal: -38, probes: ['BankCorp-Enterprise'], packets: 89300, lastSeen: '2026-01-10T14:27:00' },
  { id: 'CL-006', mac: 'FF:00:11:22:33:49', associatedBssid: 'AA:BB:CC:11:22:33', essid: 'CorpNet-Secure', vendor: 'Google', signal: -52, probes: ['CorpNet-Secure', 'Home-Network'], packets: 28700, lastSeen: '2026-01-10T14:21:00' },
  { id: 'CL-007', mac: '00:11:22:33:44:50', associatedBssid: '22:33:44:99:AA:BB', essid: 'HomeMesh_5G', vendor: 'Sony', signal: -44, probes: ['HomeMesh_5G'], packets: 15400, lastSeen: '2026-01-10T14:18:00' },
  { id: 'CL-008', mac: '11:22:33:44:55:51', associatedBssid: '', essid: '', vendor: 'Samsung', signal: -90, probes: ['CorpNet-Secure', 'Office-Guest', 'Starbucks WiFi'], packets: 3200, lastSeen: '2026-01-10T14:16:00' },
];

export const sampleHandshakes: Handshake[] = [
  { id: 'HS-001', bssid: 'AA:BB:CC:11:22:33', essid: 'CorpNet-Secure', type: 'WPA2', captured: '2026-01-10T09:35:00', frameCount: 4, size: '18.2 KB', crackable: true, cracked: false },
  { id: 'HS-002', bssid: 'CC:DD:EE:33:44:55', essid: 'NETGEAR87', type: 'WPA2', captured: '2026-01-10T10:15:00', frameCount: 4, size: '16.8 KB', crackable: true, cracked: true, password: 'netgear2020!' },
  { id: 'HS-003', bssid: 'EE:FF:00:55:66:77', essid: 'Linksys1234', type: 'WPA', captured: '2026-01-10T11:00:00', frameCount: 2, size: '12.1 KB', crackable: false, cracked: false },
  { id: 'HS-004', bssid: 'DD:EE:FF:44:55:66', essid: 'AcmeCorp-5G', type: 'WPA3', captured: '2026-01-10T12:30:00', frameCount: 0, size: '4.3 KB', crackable: false, cracked: false },
  { id: 'HS-005', bssid: 'FF:00:11:66:77:88', essid: 'Office-Guest', type: 'WPA2', captured: '2026-01-10T13:45:00', frameCount: 4, size: '20.5 KB', crackable: true, cracked: false },
];

export const sampleAttacks: AttackSession[] = [
  { id: 'ATK-001', type: 'Deauth', target: 'AA:BB:CC:11:22:33 (CorpNet-Secure)', status: 'Completed', progress: 100, startTime: '2026-01-10T09:30:00', duration: '12s', details: '100 deauth frames sent to broadcast. 3 clients disconnected. 4-way handshake captured.' },
  { id: 'ATK-002', type: 'PMKID Capture', target: 'CC:DD:EE:33:44:55 (NETGEAR87)', status: 'Completed', progress: 100, startTime: '2026-01-10T10:10:00', duration: '45s', details: 'PMKID captured successfully. RSN IE contains PMKID. Ready for hashcat mode 22000.' },
  { id: 'ATK-003', type: 'WPA Dictionary', target: 'CC:DD:EE:33:44:55 (NETGEAR87)', status: 'Completed', progress: 100, startTime: '2026-01-10T10:20:00', duration: '3m 42s', details: 'Dictionary attack using rockyou.txt + best64.rule. Password found: netgear2020!' },
  { id: 'ATK-004', type: 'WPS Pixie', target: 'AA:BB:CC:11:22:33 (CorpNet-Secure)', status: 'Running', progress: 67, startTime: '2026-01-10T14:00:00', duration: '4m 15s', details: 'PixieWPS attack in progress. E-S1 and E-S2 nonces recovered. Computing DH shared secret...' },
  { id: 'ATK-005', type: 'Evil Twin', target: 'BB:CC:DD:22:33:44 (Starbucks WiFi)', status: 'Queued', progress: 0, startTime: '—', duration: '—', details: 'Configured: hostapd-wpe with redirect to captive portal. Awaiting manual start.' },
  { id: 'ATK-006', type: 'Beacon Flood', target: 'All (Channel 6)', status: 'Failed', progress: 23, startTime: '2026-01-10T13:00:00', duration: '8s', details: 'Monitor mode lost on wlan0mon. Interface reset. Re-run airmon-ng start wlan0.' },
];

export const toolkitTools: Tool[] = [
  { name: 'airmon-ng', package: 'aircrack-ng', category: 'Scanning', description: 'Enable/disable monitor mode on wireless interfaces', command: 'sudo airmon-ng start wlan0', manPage: 'man airmon-ng', requiresRoot: true, requiresMonitor: false },
  { name: 'airodump-ng', package: 'aircrack-ng', category: 'Scanning', description: 'Packet capture and raw 802.11 frame analysis', command: 'sudo airodump-ng -w capture --output-format pcap wlan0mon', manPage: 'man airodump-ng', requiresRoot: true, requiresMonitor: true },
  { name: 'wash', package: 'reaver', category: 'Scanning', description: 'Scan for WPS-enabled access points', command: 'sudo wash -i wlan0mon -C -s', manPage: 'man wash', requiresRoot: true, requiresMonitor: true },
  { name: 'Kismet', package: 'kismet', category: 'Scanning', description: 'Wireless network detector, sniffer, and IDS', command: 'sudo kismet -c wlan0mon', manPage: 'man kismet', requiresRoot: true, requiresMonitor: true },
  { name: 'bettercap', package: 'bettercap', category: 'Scanning', description: 'Swiss army knife for network attacks and monitoring', command: 'sudo bettercap -iface wlan0mon -eval "wifi.recon on"', manPage: 'man bettercap', requiresRoot: true, requiresMonitor: true },
  { name: 'aireplay-ng', package: 'aircrack-ng', category: 'Attacking', description: 'Inject frames for deauth, fake auth, ARP replay', command: 'sudo aireplay-ng -0 10 -a AA:BB:CC:11:22:33 wlan0mon', manPage: 'man aireplay-ng', requiresRoot: true, requiresMonitor: true },
  { name: 'aircrack-ng', package: 'aircrack-ng', category: 'Cracking', description: 'WPA/WPA2/WEP key cracking using captured handshakes', command: 'sudo aircrack-ng -w rockyou.txt -b AA:BB:CC:11:22:33 capture-01.cap', manPage: 'man aircrack-ng', requiresRoot: false, requiresMonitor: false },
  { name: 'hashcat', package: 'hashcat', category: 'Cracking', description: 'GPU-accelerated password recovery (WPA mode 22000)', command: 'hashcat -m 22000 -a 0 hash.hc22000 rockyou.txt -r rules/best64.rule', manPage: 'man hashcat', requiresRoot: false, requiresMonitor: false },
  { name: 'hcxdumptool', package: 'hcxtools', category: 'Capturing', description: 'Capture PMKID and handshakes without client interaction', command: 'sudo hcxdumptool -i wlan0mon -o capture.pcapng --enable_status=1', manPage: 'man hcxdumptool', requiresRoot: true, requiresMonitor: true },
  { name: 'hcxpcapngtool', package: 'hcxtools', category: 'Analysis', description: 'Convert pcap captures to hashcat format', command: 'hcxpcapngtool -o hash.hc22000 -E wordlist capture.pcapng', manPage: 'man hcxpcapngtool', requiresRoot: false, requiresMonitor: false },
  { name: 'reaver', package: 'reaver', category: 'Attacking', description: 'Brute force WPS PIN (Pixie Dust attack supported)', command: 'sudo reaver -i wlan0mon -b AA:BB:CC:11:22:33 -K 1 -vv', manPage: 'man reaver', requiresRoot: true, requiresMonitor: true },
  { name: 'PixieWPS', package: 'pixiewps', category: 'Attacking', description: 'Offline WPS PIN recovery via Pixie Dust attack', command: 'sudo pixiewps -e <E-S1> -E <E-S2> -s <E-Hash1> -S <E-Hash2> -a <AuthKey> -n <E-Nonce>', manPage: 'man pixiewps', requiresRoot: false, requiresMonitor: false },
  { name: 'hostapd-wpe', package: 'hostapd-wpe', category: 'Attacking', description: 'Rogue AP with credential harvesting (EAP/PEAP/MSCHAPv2)', command: 'sudo hostapd-wpe /etc/hostapd-wpe/hostapd-wpe.conf', manPage: 'man hostapd-wpe', requiresRoot: true, requiresMonitor: false },
  { name: 'mdk4', package: 'mdk4', category: 'Attacking', description: '802.11 exploitation: beacon flood, deauth flood, SSID confusion', command: 'sudo mdk4 wlan0mon b -a -c 6 -s 1000', manPage: 'man mdk4', requiresRoot: true, requiresMonitor: true },
  { name: 'Wireshark', package: 'wireshark', category: 'Analysis', description: 'Deep packet inspection with 802.11 protocol dissectors', command: 'sudo wireshark -k -i wlan0mon', manPage: 'man wireshark', requiresRoot: true, requiresMonitor: true },
  { name: 'tshark', package: 'tshark', category: 'Analysis', description: 'CLI packet analyzer (Wireshark backend)', command: 'tshark -r capture-01.cap -Y "wlan.fc.type_subtype == 0x08" -T fields -e wlan.ssid', manPage: 'man tshark', requiresRoot: false, requiresMonitor: false },
  { name: 'wifite', package: 'wifite', category: 'Attacking', description: 'Automated wireless auditor — multi-attack orchestration', command: 'sudo wifite --kill --random-mac --pmkid --dict rockyou.txt', manPage: 'man wifite', requiresRoot: true, requiresMonitor: true },
  { name: 'bully', package: 'bully', category: 'Attacking', description: 'WPS brute force attack tool (replacement for reaver)', command: 'sudo bully wlan0mon -b AA:BB:CC:11:22:33 -v 3', manPage: 'man bully', requiresRoot: true, requiresMonitor: true },
  { name: 'airgraph-ng', package: 'aircrack-ng', category: 'Analysis', description: 'Client-AP relationship graphing from airodump CSV', command: 'airgraph-ng -i airodump-01.csv -o graph.png -g CAPR', manPage: 'man airgraph-ng', requiresRoot: false, requiresMonitor: false },
  { name: 'cowpatty', package: 'cowpatty', category: 'Cracking', description: 'Offline dictionary attack against WPA/WPA2 PSK', command: 'cowpatty -r capture.pcap -f rockyou.txt -s "CorpNet-Secure"', manPage: 'man cowpatty', requiresRoot: false, requiresMonitor: false },
];

export const sampleScanHistory: ScanResult[] = [
  { networkId: 'NET-001', timestamp: '2026-01-10T14:20:00', bssid: 'AA:BB:CC:11:22:33', essid: 'CorpNet-Secure', channel: 6, signal: -38, security: ['WPA2', 'WPS'] },
  { networkId: 'NET-002', timestamp: '2026-01-10T14:20:00', bssid: 'BB:CC:DD:22:33:44', essid: 'Starbucks WiFi', channel: 1, signal: -62, security: ['Open'] },
  { networkId: 'NET-004', timestamp: '2026-01-10T14:20:00', bssid: 'DD:EE:FF:44:55:66', essid: 'AcmeCorp-5G', channel: 36, signal: -45, security: ['WPA3', 'WPA3-Enterprise'] },
  { networkId: 'NET-005', timestamp: '2026-01-10T14:20:00', bssid: 'EE:FF:00:55:66:77', essid: 'Linksys1234', channel: 3, signal: -84, security: ['WEP'] },
  { networkId: 'NET-008', timestamp: '2026-01-10T14:20:00', bssid: '11:22:33:88:99:AA', essid: 'BankCorp-Enterprise', channel: 149, signal: -42, security: ['WPA2-Enterprise'] },
  { networkId: 'NET-010', timestamp: '2026-01-10T14:20:00', bssid: '33:44:55:AA:BB:CC', essid: 'FreeWiFi', channel: 1, signal: -89, security: ['Open'] },
];
