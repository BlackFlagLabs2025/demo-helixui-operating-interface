'use client';

import { useState } from 'react';
import { GlowButton } from '@/components/ui/GlowButton';

export function RightHub() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [aiAssistant, setAiAssistant] = useState(true);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div
      className={`h-full bg-cyber-darker border-l border-[rgba(0,240,255,0.3)] flex flex-col z-40 transition-all duration-300 ${
        collapsed ? 'w-10' : 'w-64'
      }`}
    >
      {/* Header */}
      <div className="border-b border-[rgba(0,240,255,0.3)] p-4 flex items-center justify-between">
        {!collapsed && (
          <h3 className="text-neon-cyan font-mono text-sm uppercase tracking-wider text-glow">
            Action Hub
          </h3>
        )}
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="text-neon-cyan text-xs font-mono border border-[rgba(0,240,255,0.3)] px-2 py-1 hover:bg-[rgba(0,240,255,0.1)] transition-colors"
          aria-label={collapsed ? 'Expand Action Hub' : 'Collapse Action Hub'}
          title={collapsed ? 'Expand Action Hub' : 'Collapse Action Hub'}
        >
          {collapsed ? '>' : '<'}
        </button>
      </div>

      {/* Content */}
      {!collapsed && (
        <div className="flex-1 p-4 space-y-4">
        {/* Quick Actions */}
        <div className="space-y-3">
          <GlowButton
            variant="primary"
            className="w-full"
            glowing
          >
            Engage Protocol
          </GlowButton>

          <GlowButton
            variant="secondary"
            className="w-full"
            onClick={() => setTerminalOpen(!terminalOpen)}
          >
            {terminalOpen ? 'Close' : 'Quick'} Terminal
          </GlowButton>

          <div className="flex items-center justify-between p-3 border border-[rgba(0,240,255,0.3)] bg-[rgba(15,15,26,0.4)]">
            <span className="text-xs font-mono text-gray-400">AI Assistant</span>
            <button
              onClick={() => setAiAssistant(!aiAssistant)}
              className={`
                w-10 h-5 rounded-full border transition-all duration-300
                ${
                  aiAssistant
                    ? 'bg-neon-cyan border-neon-cyan'
                    : 'bg-transparent border-gray-600'
                }
              `}
            >
              <div
                className={`
                  w-3 h-3 rounded-full bg-cyber-darker transition-transform duration-300
                  ${aiAssistant ? 'translate-x-6' : 'translate-x-1'}
                `}
              />
            </button>
          </div>
        </div>

        {/* Quick Terminal */}
        {terminalOpen && (
          <div className="border border-neon-cyan bg-[rgba(0,0,0,0.8)] p-3 space-y-2 animate-[slideInRight_0.3s_ease]">
            <div className="text-xs font-mono text-green-400">
              <div className="text-gray-400">$ helix-core status</div>
              <div className="mt-1">✓ All systems nominal</div>
              <div>✓ Neural engine: 99.8%</div>
              <div>✓ Protocols: Active</div>
            </div>
            <input
              type="text"
              placeholder="Enter command..."
              className="w-full bg-transparent border-t border-[rgba(0,240,255,0.3)] pt-2 text-xs font-mono text-neon-cyan outline-none"
            />
          </div>
        )}

        {/* System Notifications */}
        <div className="space-y-2">
          <div className="text-xs font-mono text-gray-400 uppercase tracking-wider">
            Notifications
          </div>

          <div className="space-y-2">
            <div className="p-2 border-l-2 border-green-400 bg-[rgba(74,222,128,0.05)] text-xs font-mono">
              <div className="text-green-400 font-bold">SYSTEM</div>
              <div className="text-gray-300">Optimization complete +12%</div>
            </div>

            <div className="p-2 border-l-2 border-neon-cyan bg-[rgba(0,240,255,0.05)] text-xs font-mono">
              <div className="text-neon-cyan font-bold">PROTOCOL</div>
              <div className="text-gray-300">Sigma running smoothly</div>
            </div>

            <div className="p-2 border-l-2 border-neon-orange bg-[rgba(255,102,0,0.05)] text-xs font-mono">
              <div className="text-neon-orange font-bold">WARNING</div>
              <div className="text-gray-300">High neural load detected</div>
            </div>
          </div>
        </div>
        </div>
      )}

      {/* Footer */}
      {!collapsed && (
        <div className="border-t border-[rgba(0,240,255,0.3)] p-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 pulse shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
            <span className="text-xs font-mono text-gray-400">Connected</span>
          </div>
        </div>
      )}
    </div>
  );
}
