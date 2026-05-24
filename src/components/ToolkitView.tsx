import { useState } from 'react';
import { Wrench, Search, Copy, Check, Terminal, Shield, Zap } from 'lucide-react';
import { toolkitTools } from '../data/sampleData';
import { cn } from '../utils/cn';
import type { ToolCategory } from '../data/types';

const categoryColors: Record<ToolCategory, string> = {
  Scanning: 'border-blue-400/30 text-blue-400 bg-blue-400/5',
  Capturing: 'border-cyan-accent/30 text-cyan-accent bg-cyan-accent/5',
  Cracking: 'border-red-accent/30 text-red-accent bg-red-accent/5',
  Attacking: 'border-orange-accent/30 text-orange-accent bg-orange-accent/5',
  Analysis: 'border-purple-accent/30 text-purple-accent bg-purple-accent/5',
  Evasion: 'border-yellow-accent/30 text-yellow-accent bg-yellow-accent/5',
  Forensics: 'border-green-accent/30 text-green-accent bg-green-accent/5',
};

export default function ToolkitView() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ToolCategory | 'All'>('All');
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [expandedTool, setExpandedTool] = useState<string | null>(null);

  const categories: (ToolCategory | 'All')[] = ['All', 'Scanning', 'Capturing', 'Cracking', 'Attacking', 'Analysis', 'Evasion', 'Forensics'];

  const filtered = toolkitTools.filter((tool) => {
    const matchSearch = tool.name.toLowerCase().includes(search.toLowerCase()) ||
      tool.description.toLowerCase().includes(search.toLowerCase()) ||
      tool.package.toLowerCase().includes(search.toLowerCase());
    const matchCategory = categoryFilter === 'All' || tool.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  const copyCommand = (cmd: string, name: string) => {
    navigator.clipboard.writeText(cmd).catch(() => {});
    setCopiedCmd(name);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Wrench className="h-6 w-6 text-cyan-accent" />
          <h2 className="font-mono text-lg font-bold text-cyan-accent">WIRELESS TOOLKIT</h2>
          <span className="font-mono text-xs text-gray-500 bg-kali-700 px-2 py-0.5 rounded border border-kali-600">
            {filtered.length} tools
          </span>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="rounded-xl border border-kali-600 bg-kali-800 p-4 space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
          <input
            type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by tool name, package, or description..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-kali-700 border border-kali-600 text-sm font-mono text-gray-200 placeholder:text-gray-600 focus:outline-none focus:border-cyan-accent/50 focus:ring-1 focus:ring-cyan-accent/20 transition-all"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={cn(
                'px-3 py-1.5 rounded-lg font-mono text-xs transition-all border',
                categoryFilter === cat
                  ? 'bg-cyan-accent/15 text-cyan-accent border-cyan-accent/30'
                  : 'text-gray-500 hover:text-gray-300 bg-kali-700 border-kali-600'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Tool Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map((tool) => (
          <div
            key={tool.name}
            className={cn(
              'rounded-xl border bg-kali-800 p-5 transition-all group',
              expandedTool === tool.name
                ? 'border-cyan-accent/40'
                : 'border-kali-600 hover:border-cyan-accent/30'
            )}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-cyan-accent" />
                <button
                  onClick={() => setExpandedTool(expandedTool === tool.name ? null : tool.name)}
                  className="font-mono text-sm font-bold text-gray-200 hover:text-cyan-accent transition-colors text-left"
                >
                  {tool.name}
                </button>
              </div>
              <div className="flex items-center gap-2">
                {tool.requiresRoot && (
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-red-accent/10 text-red-accent border border-red-accent/20" title="Requires root">
                    root
                  </span>
                )}
                {tool.requiresMonitor && (
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-cyan-accent/10 text-cyan-accent border border-cyan-accent/20" title="Requires monitor mode">
                    mon
                  </span>
                )}
                <span className={cn('px-2 py-0.5 rounded text-xs font-mono border', categoryColors[tool.category])}>
                  {tool.category}
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-400 mb-3">{tool.description}</p>

            {/* Command */}
            <div className="relative group/cmd">
              <div className="bg-kali-950 rounded-lg p-3 border border-kali-600 font-mono text-xs text-cyan-accent/80 overflow-x-auto">
                <span className="text-gray-500">$ </span>
                {tool.command}
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); copyCommand(tool.command, tool.name); }}
                className="absolute top-2 right-2 p-1.5 rounded bg-kali-700 border border-kali-600 opacity-0 group-hover/cmd:opacity-100 transition-opacity hover:border-cyan-accent/30"
                title="Copy command"
              >
                {copiedCmd === tool.name ? (
                  <Check className="h-3 w-3 text-cyan-accent" />
                ) : (
                  <Copy className="h-3 w-3 text-gray-400" />
                )}
              </button>
            </div>

            {/* Expanded details */}
            {expandedTool === tool.name && (
              <div className="mt-3 pt-3 border-t border-kali-600 space-y-2">
                <div className="flex items-center gap-2">
                  <Shield className="h-3 w-3 text-gray-500" />
                  <span className="font-mono text-xs text-gray-500">Package:</span>
                  <code className="font-mono text-xs text-purple-accent bg-purple-accent/10 px-1.5 py-0.5 rounded">
                    apt install {tool.package}
                  </code>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-3 w-3 text-gray-500" />
                  <span className="font-mono text-xs text-gray-500">Manual:</span>
                  <code className="font-mono text-xs text-gray-400">{tool.manPage}</code>
                </div>
              </div>
            )}

            {/* Quick install hint */}
            <div className="mt-3 flex items-center gap-1">
              <code className="font-mono text-[10px] text-gray-600">
                apt install {tool.package}
              </code>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
