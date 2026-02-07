'use client';

import { useEffect, useState } from 'react';
import { formatUptime } from '@/utils/mockSystemFeed';
import { useHelixFeed } from '@/hooks/useHelixFeed';

export function TopBar() {
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const [mounted, setMounted] = useState(false);
  const { metrics } = useHelixFeed({ updateInterval: 2000 });

  useEffect(() => {
    setMounted(true);
    setCurrentTime(new Date());
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const uptime = mounted ? formatUptime(Date.now() - metrics.uptime) : '0s';

  return (
    <div className="h-12 bg-cyber-darker border-b border-[rgba(0,240,255,0.3)] flex items-center justify-between px-6 z-40">
      {/* Left section */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="text-gray-400 text-xs font-mono">HELIX OS</span>
          <span className="text-neon-cyan text-xs font-mono">v3.7.2</span>
        </div>

        <div className="h-4 w-px bg-[rgba(0,240,255,0.3)]" />

        <div className="flex items-center gap-2">
          <span className="text-gray-400 text-xs font-mono">UPTIME</span>
          <span className="text-green-400 text-xs font-mono">{uptime}</span>
        </div>
      </div>

      {/* Center section */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-neon-cyan pulse shadow-[0_0_10px_rgba(0,240,255,0.8)]" />
          <span className="text-neon-cyan text-xs font-mono uppercase">AI Core: Active</span>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="text-gray-400">CPU</span>
            <span className="text-neon-cyan">{mounted ? metrics.cpu : '--'}%</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-gray-400">GPU</span>
            <span className="text-neon-violet">{mounted ? metrics.gpu : '--'}%</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-gray-400">NET</span>
            <span className="text-green-400">{mounted ? metrics.networkIO : '--'} MB/s</span>
          </div>
        </div>

        <div className="h-4 w-px bg-[rgba(0,240,255,0.3)]" />

        <div className="text-neon-cyan text-xs font-mono">
          {currentTime ? currentTime.toLocaleTimeString('en-US', { hour12: false }) : '--:--:--'}
        </div>
      </div>
    </div>
  );
}
