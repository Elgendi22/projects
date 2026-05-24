import { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Scanner from './components/Scanner';
import Monitor from './components/Monitor';
import ToolkitView from './components/ToolkitView';
import Attacks from './components/Attacks';
import Reports from './components/Reports';
import { Terminal, Heart, ExternalLink } from 'lucide-react';
import type { TabId } from './data/types';

function Footer() {
  return (
    <footer className="border-t border-kali-600 bg-kali-950 mt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Terminal className="h-5 w-5 text-cyan-accent" />
            <span className="font-mono text-sm text-gray-400">
              kali-wifi <span className="text-gray-600">|</span>{' '}
              <span className="text-cyan-accent/70">Wireless Network Analysis Toolkit</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-gray-600 flex items-center gap-1">
              Built with <Heart className="h-3 w-3 text-red-400" /> for wireless security auditing
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-gray-500">v2.0.0</span>
            <span className="font-mono text-xs text-gray-500">Kali Linux</span>
            <ExternalLink className="h-3 w-3 text-gray-600" />
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-kali-700 text-center">
          <p className="font-mono text-xs text-gray-700">
            ⚠ Only use on networks you own or have explicit authorization to test. Unauthorized access is illegal.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'scanner':
        return <Scanner />;
      case 'monitor':
        return <Monitor />;
      case 'toolkit':
        return <ToolkitView />;
      case 'attacks':
        return <Attacks />;
      case 'reports':
        return <Reports />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-kali-950 text-gray-200 flex flex-col">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 py-6">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
}
