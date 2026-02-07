'use client';

import { useState } from 'react';
import { Panel } from '@/components/ui/Panel';
import { GlowButton } from '@/components/ui/GlowButton';
import { getModules } from '@/utils/mockSystemFeed';

export default function ModulesPage() {
  const modules = getModules();
  const [selectedModule, setSelectedModule] = useState<string | null>(null);

  const selected = modules.find(m => m.id === selectedModule);

  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-neon-cyan text-glow-intense font-mono uppercase tracking-wider">
          System Modules
        </h1>
        <p className="text-gray-400 font-mono text-sm">
          Modular Component Grid // {modules.length} Modules Active
        </p>
      </div>

      {/* Module Grid */}
      <div className="flex-1 grid grid-cols-3 gap-6">
        {modules.map((module, index) => (
          <div
            key={module.id}
            className="cursor-pointer"
            onClick={() => setSelectedModule(module.id)}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <Panel
              title={module.name.toUpperCase()}
              glowColor={module.status === 'active' ? 'cyan' : 'orange'}
              className="h-full flex flex-col hover:scale-105 transition-transform duration-300"
            >
              <div className="space-y-4">
                {/* Status Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        module.status === 'active'
                          ? 'bg-green-400 pulse'
                          : 'bg-neon-orange pulse'
                      } shadow-[0_0_10px_currentColor]`}
                    />
                    <span className="text-xs font-mono uppercase text-gray-400">
                      {module.status}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-neon-cyan">ID: {module.id}</span>
                </div>

                {/* Description */}
                <p className="text-sm font-mono text-gray-300 leading-relaxed">
                  {module.description}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[rgba(0,240,255,0.2)]">
                  <div className="text-center">
                    <div className="text-xs font-mono text-gray-400">PERF</div>
                    <div className="text-lg font-bold text-neon-cyan font-mono">
                      {module.metrics.performance}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs font-mono text-gray-400">STAB</div>
                    <div className="text-lg font-bold text-green-400 font-mono">
                      {module.metrics.stability}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs font-mono text-gray-400">EFFI</div>
                    <div className="text-lg font-bold text-neon-violet font-mono">
                      {module.metrics.efficiency}
                    </div>
                  </div>
                </div>

                {/* Action */}
                <GlowButton
                  variant="primary"
                  className="w-full mt-2"
                  size="sm"
                >
                  View Details
                </GlowButton>
              </div>
            </Panel>
          </div>
        ))}
      </div>

      {/* Side Panel for Selected Module */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div
            className="relative w-full max-w-3xl max-h-[85vh] bg-cyber-darker border-2 border-neon-cyan shadow-[0_0_50px_rgba(0,240,255,0.5)] p-6 overflow-y-auto overflow-x-hidden animate-[fadeIn_0.2s_ease]"
          >
            <button
              onClick={() => setSelectedModule(null)}
              className="absolute top-4 right-4 text-neon-cyan hover:text-neon-red text-2xl"
              aria-label="Close module panel"
            >
              ✕
            </button>

            <div className="space-y-6 pr-2">
            {/* Header */}
            <div>
              <h2 className="text-2xl font-bold text-neon-cyan text-glow font-mono uppercase">
                {selected.name}
              </h2>
              <div className="flex items-center gap-2 mt-2">
                <div
                  className={`w-3 h-3 rounded-full ${
                    selected.status === 'active' ? 'bg-green-400 pulse' : 'bg-neon-orange pulse'
                  }`}
                />
                <span className="text-sm font-mono text-gray-400 uppercase">
                  {selected.status}
                </span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-sm font-mono text-gray-400 uppercase mb-2">Description</h3>
              <p className="text-sm font-mono text-gray-300 leading-relaxed break-words">
                {selected.description}
              </p>
            </div>

            {/* Capabilities */}
            <div>
              <h3 className="text-sm font-mono text-gray-400 uppercase mb-2">Capabilities</h3>
              <div className="space-y-2">
                {selected.capabilities.map((cap, i) => (
                  <div
                    key={i}
                    className="p-2 border border-neon-cyan bg-[rgba(0,240,255,0.05)] font-mono text-sm text-neon-cyan"
                  >
                    ✓ {cap}
                  </div>
                ))}
              </div>
            </div>

            {/* Metrics Detail */}
            <div>
              <h3 className="text-sm font-mono text-gray-400 uppercase mb-2">Performance Metrics</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-mono text-gray-400">Performance</span>
                    <span className="text-sm font-mono text-neon-cyan">
                      {selected.metrics.performance}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[rgba(255,255,255,0.1)]">
                    <div
                      className="h-full bg-neon-cyan shadow-[0_0_10px_rgba(0,240,255,0.8)]"
                      style={{ width: `${selected.metrics.performance}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-mono text-gray-400">Stability</span>
                    <span className="text-sm font-mono text-green-400">
                      {selected.metrics.stability}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[rgba(255,255,255,0.1)]">
                    <div
                      className="h-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]"
                      style={{ width: `${selected.metrics.stability}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-mono text-gray-400">Efficiency</span>
                    <span className="text-sm font-mono text-neon-violet">
                      {selected.metrics.efficiency}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[rgba(255,255,255,0.1)]">
                    <div
                      className="h-full bg-neon-violet shadow-[0_0_10px_rgba(180,0,255,0.8)]"
                      style={{ width: `${selected.metrics.efficiency}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-[rgba(0,240,255,0.3)]">
              <GlowButton variant="primary" className="w-full" glowing>
                Activate Module
              </GlowButton>
              <GlowButton variant="secondary" className="w-full">
                Configure Settings
              </GlowButton>
              <GlowButton variant="danger" className="w-full">
                Deactivate Module
              </GlowButton>
              <GlowButton
                variant="secondary"
                className="w-full"
                onClick={() => setSelectedModule(null)}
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
