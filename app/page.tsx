'use client';

import { Panel } from '@/components/ui/Panel';
import { GlowButton } from '@/components/ui/GlowButton';
import { NeuralOrb } from '@/components/ui/NeuralOrb';
import { useHelixFeed } from '@/hooks/useHelixFeed';
import { getStatusColor } from '@/utils/helixAnimations';

export default function Home() {
  const { events, metrics } = useHelixFeed({ maxEvents: 20, updateInterval: 3000 });

  return (
    <div className="h-full space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-neon-cyan text-glow-intense font-mono uppercase tracking-wider">
          Helix OS Core
        </h1>
        <p className="text-gray-400 font-mono text-sm">
          Neural Operating System // Version 3.7.2 // Build 47821
        </p>
      </div>

      {/* Three-panel layout */}
      <div className="grid grid-cols-3 gap-6 h-[calc(100%-120px)]">
        {/* Panel 1 - AI Core Monitor */}
        <Panel title="AI CORE MONITOR" glowColor="cyan" className="flex flex-col">
          <div className="flex-1 flex flex-col items-center justify-center space-y-6">
            <NeuralOrb size={140} />

            <div className="text-center space-y-2">
              <div className="text-neon-cyan font-mono text-lg font-bold text-glow">
                Neural Engine Stable
              </div>
              <div className="text-gray-400 font-mono text-sm">
                Latency: <span className="text-green-400">0.04ms</span>
              </div>
              <div className="text-gray-400 font-mono text-sm">
                Processing: <span className="text-neon-cyan">{metrics.neuralEngine}%</span>
              </div>
            </div>

            <GlowButton variant="primary" size="lg" glowing>
              Engage Neural Sync
            </GlowButton>

            {/* Status indicators */}
            <div className="grid grid-cols-2 gap-4 w-full mt-4">
              <div className="text-center p-3 border border-green-400 bg-[rgba(74,222,128,0.05)]">
                <div className="text-xs font-mono text-gray-400 uppercase">Synaptic</div>
                <div className="text-lg font-bold text-green-400 font-mono">99.8%</div>
              </div>
              <div className="text-center p-3 border border-neon-cyan bg-[rgba(0,240,255,0.05)]">
                <div className="text-xs font-mono text-gray-400 uppercase">Quantum</div>
                <div className="text-lg font-bold text-neon-cyan font-mono">STABLE</div>
              </div>
            </div>
          </div>
        </Panel>

        {/* Panel 2 - Active Processes */}
        <Panel title="ACTIVE PROCESSES" glowColor="violet" className="flex flex-col">
          <div className="flex-1 overflow-auto space-y-2 custom-scrollbar">
            {events.slice(0, 15).map((event, index) => (
              <div
                key={event.id}
                className="p-3 border-l-2 border-neon-violet bg-[rgba(180,0,255,0.05)] hover:bg-[rgba(180,0,255,0.1)] transition-colors duration-200"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          event.status === 'active'
                            ? 'bg-neon-cyan pulse'
                            : event.status === 'complete'
                            ? 'bg-green-400'
                            : event.status === 'warning'
                            ? 'bg-neon-orange pulse'
                            : 'bg-neon-red pulse'
                        }`}
                      />
                      <span className="text-xs font-mono text-gray-400 uppercase">
                        {event.type}
                      </span>
                    </div>
                    <div className={`text-sm font-mono ${getStatusColor(event.status)}`}>
                      {event.message}
                    </div>
                  </div>
                  <div className="text-xs font-mono text-gray-500">
                    {new Date(event.timestamp).toLocaleTimeString('en-US', {
                      hour12: false,
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit'
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-[rgba(180,0,255,0.3)] flex justify-between items-center">
            <span className="text-xs font-mono text-gray-400">
              {events.length} active processes
            </span>
            <GlowButton variant="secondary" size="sm">
              View All
            </GlowButton>
          </div>
        </Panel>

        {/* Panel 3 - Directive Console */}
        <Panel title="DIRECTIVE CONSOLE" glowColor="magenta" className="flex flex-col">
          <div className="flex-1 overflow-auto space-y-3 font-mono text-sm custom-scrollbar">
            <div className="text-green-400">
              <div className="text-gray-400">[{new Date().toLocaleTimeString('en-US', { hour12: false })}]</div>
              <div className="mt-1">$ helix-core initialized successfully</div>
            </div>

            <div className="text-neon-cyan">
              <div className="text-gray-400">[{new Date(Date.now() - 5000).toLocaleTimeString('en-US', { hour12: false })}]</div>
              <div className="mt-1">$ loading neural network modules...</div>
              <div className="ml-2 text-gray-300">✓ Quantum router online</div>
              <div className="ml-2 text-gray-300">✓ Cipher engine standby</div>
              <div className="ml-2 text-gray-300">✓ Neural indexer active</div>
            </div>

            <div className="text-neon-violet">
              <div className="text-gray-400">[{new Date(Date.now() - 10000).toLocaleTimeString('en-US', { hour12: false })}]</div>
              <div className="mt-1">$ protocol-sigma status: RUNNING</div>
              <div className="ml-2 text-gray-300">Stealth mode: ENGAGED</div>
              <div className="ml-2 text-gray-300">Encryption: QUANTUM-GRADE</div>
            </div>

            <div className="text-neon-orange">
              <div className="text-gray-400">[{new Date(Date.now() - 15000).toLocaleTimeString('en-US', { hour12: false })}]</div>
              <div className="mt-1">⚠ High neural load detected</div>
              <div className="ml-2 text-gray-300">Optimization recommended</div>
            </div>

            <div className="text-green-400">
              <div className="text-gray-400">[{new Date(Date.now() - 20000).toLocaleTimeString('en-US', { hour12: false })}]</div>
              <div className="mt-1">$ system diagnostics complete</div>
              <div className="ml-2 text-gray-300">All systems nominal</div>
            </div>

            <div className="text-neon-cyan">
              <div className="text-gray-400">[{new Date(Date.now() - 25000).toLocaleTimeString('en-US', { hour12: false })}]</div>
              <div className="mt-1">$ security sweep initiated</div>
              <div className="ml-2 text-gray-300">No threats detected</div>
            </div>

            <div className="text-gray-400">
              <div>[{new Date(Date.now() - 30000).toLocaleTimeString('en-US', { hour12: false })}]</div>
              <div className="mt-1">$ awaiting directives...</div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[rgba(255,0,255,0.3)]">
            <div className="flex items-center gap-2">
              <span className="text-neon-magenta font-mono">$</span>
              <input
                type="text"
                placeholder="Enter directive..."
                className="flex-1 bg-transparent border-none outline-none text-neon-magenta font-mono text-sm"
              />
              <div className="w-2 h-4 bg-neon-magenta animate-pulse" />
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}
