'use client';

import { useState } from 'react';
import { Panel } from '@/components/ui/Panel';
import { GlowButton } from '@/components/ui/GlowButton';
import { getProtocols } from '@/utils/mockSystemFeed';
import { getRiskColor, getRiskBorderColor, getStatusColor } from '@/utils/helixAnimations';

export default function ProtocolsPage() {
  const protocols = getProtocols();
  const [selectedProtocol, setSelectedProtocol] = useState<string | null>(null);
  const [executing, setExecuting] = useState(false);

  const selected = protocols.find(p => p.name === selectedProtocol);

  const handleRunProtocol = () => {
    setExecuting(true);
    setTimeout(() => {
      setExecuting(false);
    }, 3000);
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-neon-cyan text-glow-intense font-mono uppercase tracking-wider">
          Protocol Suite
        </h1>
        <p className="text-gray-400 font-mono text-sm">
          Advanced Operational Scripts // {protocols.length} Protocols Available
        </p>
      </div>

      {/* Protocol Grid */}
      <div className="flex-1 grid grid-cols-2 gap-4 overflow-auto">
        {protocols.map((protocol, index) => (
          <div
            key={protocol.name}
            onClick={() => setSelectedProtocol(protocol.name)}
            className="cursor-pointer"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <Panel
              title={protocol.name.toUpperCase()}
              glowColor={
                protocol.risk === 'critical'
                  ? 'red'
                  : protocol.risk === 'high'
                  ? 'magenta'
                  : protocol.risk === 'medium'
                  ? 'orange'
                  : 'cyan'
              }
              className="h-full hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="space-y-3">
                {/* Status and Risk */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        protocol.status === 'running'
                          ? 'bg-neon-cyan pulse'
                          : protocol.status === 'completed'
                          ? 'bg-green-400'
                          : protocol.status === 'failed'
                          ? 'bg-neon-red pulse'
                          : 'bg-gray-500'
                      } shadow-[0_0_10px_currentColor]`}
                    />
                    <span className={`text-xs font-mono uppercase ${getStatusColor(protocol.status)}`}>
                      {protocol.status}
                    </span>
                  </div>
                  <div className={`px-2 py-1 border ${getRiskBorderColor(protocol.risk)} text-xs font-mono uppercase ${getRiskColor(protocol.risk)}`}>
                    RISK: {protocol.risk}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm font-mono text-gray-300 leading-relaxed line-clamp-3">
                  {protocol.description}
                </p>

                {/* Action */}
                <GlowButton
                  variant={protocol.risk === 'critical' ? 'danger' : 'primary'}
                  size="sm"
                  className="w-full"
                >
                  View Details
                </GlowButton>
              </div>
            </Panel>
          </div>
        ))}
      </div>

      {/* Detail Panel */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div
            className="relative w-full max-w-4xl max-h-[85vh] bg-cyber-darker border-2 border-neon-cyan shadow-[0_0_50px_rgba(0,240,255,0.5)] p-6 overflow-y-auto overflow-x-hidden animate-[fadeIn_0.2s_ease]"
          >
            <button
              onClick={() => setSelectedProtocol(null)}
              className="absolute top-4 right-4 text-neon-cyan hover:text-neon-red text-2xl"
              aria-label="Close protocol panel"
            >
              ✕
            </button>

            <div className="space-y-6 pr-2">
            {/* Header */}
            <div>
              <h2 className="text-2xl font-bold text-neon-cyan text-glow font-mono uppercase">
                {selected.name}
              </h2>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      selected.status === 'running' ? 'bg-neon-cyan pulse' : 'bg-gray-500'
                    }`}
                  />
                  <span className={`text-sm font-mono uppercase ${getStatusColor(selected.status)}`}>
                    {selected.status}
                  </span>
                </div>
                <div className={`px-3 py-1 border ${getRiskBorderColor(selected.risk)} text-sm font-mono uppercase ${getRiskColor(selected.risk)}`}>
                  RISK: {selected.risk}
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-sm font-mono text-gray-400 uppercase mb-2">Protocol Description</h3>
              <p className="text-sm font-mono text-gray-300 leading-relaxed break-words">
                {selected.description}
              </p>
            </div>

            {/* Execution Preview */}
            {executing && (
              <div className="p-4 border border-neon-cyan bg-[rgba(0,240,255,0.05)] space-y-2">
                <div className="text-sm font-mono text-neon-cyan font-bold">EXECUTION IN PROGRESS</div>
                <div className="font-mono text-xs text-gray-300 space-y-1">
                  <div>Initializing protocol...</div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-[rgba(255,255,255,0.1)]">
                      <div className="h-full bg-neon-cyan shadow-[0_0_10px_rgba(0,240,255,0.8)] animate-[slideInLeft_2s_ease]" style={{ width: '60%' }} />
                    </div>
                    <span className="text-neon-cyan">60%</span>
                  </div>
                  <div>Establishing encrypted channels...</div>
                  <div>Quantum verification in progress...</div>
                </div>
              </div>
            )}

            {/* Technical Specs */}
            <div className="p-4 border border-[rgba(0,240,255,0.3)] bg-[rgba(0,0,0,0.3)] font-mono text-xs space-y-1 text-gray-300">
              <div className="flex justify-between">
                <span className="text-gray-400">Protocol ID:</span>
                <span className="text-neon-cyan">{selected.name.toLowerCase().replace(/\s/g, '-')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Version:</span>
                <span className="text-neon-cyan">3.7.2</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Last Updated:</span>
                <span className="text-neon-cyan">2025-12-01</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Execution Time:</span>
                <span className="text-neon-cyan">~2.4 min</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Success Rate:</span>
                <span className="text-green-400">98.7%</span>
              </div>
            </div>

            {/* Warning for High Risk */}
            {(selected.risk === 'high' || selected.risk === 'critical') && (
              <div className="p-4 border-l-4 border-neon-red bg-[rgba(255,0,85,0.1)]">
                <div className="text-neon-red font-mono text-sm font-bold mb-2">⚠ WARNING</div>
                <div className="text-gray-300 font-mono text-xs break-words">
                  This protocol carries {selected.risk} operational risk. Execution may result in
                  system instability, data loss, or unintended consequences. Proceed with extreme caution.
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-[rgba(0,240,255,0.3)]">
              <GlowButton
                variant={selected.risk === 'critical' ? 'danger' : 'primary'}
                className="w-full"
                glowing={!executing}
                disabled={executing}
                onClick={handleRunProtocol}
              >
                {executing ? 'Executing...' : 'Run Protocol'}
              </GlowButton>
              <GlowButton variant="secondary" className="w-full">
                Simulate Execution
              </GlowButton>
              <GlowButton variant="secondary" className="w-full">
                View Logs
              </GlowButton>
              <GlowButton
                variant="secondary"
                className="w-full"
                onClick={() => setSelectedProtocol(null)}
              >
                Close Panel
              </GlowButton>
            </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
