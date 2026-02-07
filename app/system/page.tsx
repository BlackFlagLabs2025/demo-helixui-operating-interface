'use client';

import { Panel } from '@/components/ui/Panel';
import { MetricDisplay } from '@/components/ui/MetricDisplay';
import { GlowButton } from '@/components/ui/GlowButton';
import { useHelixFeed } from '@/hooks/useHelixFeed';

export default function SystemPage() {
  const { metrics } = useHelixFeed({ updateInterval: 1000 });

  return (
    <div className="h-full space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-neon-cyan text-glow-intense font-mono uppercase tracking-wider">
          System Analytics
        </h1>
        <p className="text-gray-400 font-mono text-sm">
          Real-time Performance Monitoring // Neural Engine Diagnostics
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-6 h-[calc(100%-120px)]">
        {/* CPU & GPU */}
        <Panel title="PROCESSING UNITS" glowColor="cyan">
          <div className="space-y-6">
            <MetricDisplay
              label="CPU Utilization"
              value={metrics.cpu}
              unit="%"
              max={100}
              color="cyan"
              showBar
            />
            <MetricDisplay
              label="GPU Utilization"
              value={metrics.gpu}
              unit="%"
              max={100}
              color="violet"
              showBar
            />

            {/* CPU Graph Visualization */}
            <div className="pt-4 border-t border-[rgba(0,240,255,0.3)]">
              <div className="text-xs font-mono text-gray-400 uppercase mb-3">CPU Load Graph</div>
              <div className="h-32 flex items-end gap-1">
                {Array.from({ length: 40 }).map((_, i) => {
                  const height = Math.random() * 100;
                  return (
                    <div
                      key={i}
                      className="flex-1 bg-neon-cyan shadow-[0_0_5px_rgba(0,240,255,0.6)] transition-all duration-300"
                      style={{ height: `${height}%` }}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </Panel>

        {/* Neural Engine */}
        <Panel title="NEURAL ENGINE" glowColor="magenta">
          <div className="space-y-6">
            <MetricDisplay
              label="Neural Load"
              value={metrics.neuralEngine}
              unit="%"
              max={100}
              color="magenta"
              showBar
            />
            <MetricDisplay
              label="Memory Usage"
              value={metrics.memory}
              unit="%"
              max={100}
              color="orange"
              showBar
            />

            {/* Neural Activity Pulse */}
            <div className="pt-4 border-t border-[rgba(255,0,255,0.3)]">
              <div className="text-xs font-mono text-gray-400 uppercase mb-3">Neural Activity</div>
              <div className="relative h-32 border border-[rgba(255,0,255,0.3)] overflow-hidden">
                <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
                  <polyline
                    points="0,50 20,30 40,60 60,20 80,70 100,40 120,65 140,35 160,55 180,25 200,75 220,45 240,60 260,30 280,70 300,40 320,65 340,35 360,55 380,45 400,50"
                    fill="none"
                    stroke="#ff00ff"
                    strokeWidth="2"
                    className="pulse"
                  />
                </svg>
              </div>
            </div>
          </div>
        </Panel>

        {/* Network & I/O */}
        <Panel title="NETWORK & I/O" glowColor="green">
          <div className="space-y-6">
            <MetricDisplay
              label="Network I/O"
              value={metrics.networkIO}
              unit=" MB/s"
              color="green"
              showBar={false}
            />

            {/* Network Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 border border-green-400 bg-[rgba(74,222,128,0.05)]">
                <div className="text-xs font-mono text-gray-400">LATENCY</div>
                <div className="text-2xl font-bold text-green-400 font-mono">0.04ms</div>
              </div>
              <div className="p-3 border border-neon-cyan bg-[rgba(0,240,255,0.05)]">
                <div className="text-xs font-mono text-gray-400">BANDWIDTH</div>
                <div className="text-2xl font-bold text-neon-cyan font-mono">10.2 Gbps</div>
              </div>
            </div>

            {/* Connection Status */}
            <div className="space-y-2 pt-4 border-t border-[rgba(74,222,128,0.3)]">
              <div className="flex items-center justify-between p-2 border-l-2 border-green-400 bg-[rgba(74,222,128,0.05)]">
                <span className="text-xs font-mono text-gray-300">Quantum Tunnel</span>
                <span className="text-xs font-mono text-green-400">ACTIVE</span>
              </div>
              <div className="flex items-center justify-between p-2 border-l-2 border-green-400 bg-[rgba(74,222,128,0.05)]">
                <span className="text-xs font-mono text-gray-300">Secure Channel</span>
                <span className="text-xs font-mono text-green-400">CONNECTED</span>
              </div>
              <div className="flex items-center justify-between p-2 border-l-2 border-neon-cyan bg-[rgba(0,240,255,0.05)]">
                <span className="text-xs font-mono text-gray-300">Neural Link</span>
                <span className="text-xs font-mono text-neon-cyan">SYNCED</span>
              </div>
            </div>
          </div>
        </Panel>

        {/* Memory Clusters */}
        <Panel title="MEMORY CLUSTERS" glowColor="violet">
          <div className="space-y-4">
            {/* Memory Grid Visualization */}
            <div className="grid grid-cols-8 gap-1 p-4 border border-[rgba(180,0,255,0.3)] bg-[rgba(180,0,255,0.05)]">
              {Array.from({ length: 64 }).map((_, i) => {
                const active = Math.random() > 0.3;
                return (
                  <div
                    key={i}
                    className={`aspect-square ${
                      active
                        ? 'bg-neon-violet shadow-[0_0_5px_rgba(180,0,255,0.8)]'
                        : 'bg-gray-700'
                    } transition-all duration-300`}
                  />
                );
              })}
            </div>

            {/* Memory Stats */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-400">Total Memory</span>
                <span className="text-sm font-mono text-neon-violet">128 GB</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-400">Used</span>
                <span className="text-sm font-mono text-neon-cyan">{metrics.memory} GB</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-400">Available</span>
                <span className="text-sm font-mono text-green-400">{128 - metrics.memory} GB</span>
              </div>
            </div>

            {/* Optimize Button */}
            <div className="pt-4 border-t border-[rgba(180,0,255,0.3)]">
              <GlowButton variant="secondary" className="w-full" glowing>
                Optimize System
              </GlowButton>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}
