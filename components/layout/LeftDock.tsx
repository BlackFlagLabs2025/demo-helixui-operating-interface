'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HelixLogo } from '@/components/ui/HelixLogo';

const navItems = [
  { icon: '⬢', label: 'Home', path: '/' },
  { icon: '⬣', label: 'Modules', path: '/modules' },
  { icon: '⌘', label: 'Terminal', path: '/terminal' },
  { icon: '◉', label: 'System', path: '/system' },
  { icon: '⬡', label: 'Protocols', path: '/protocols' },
  { icon: '◊', label: 'Interface', path: '/interface' },
];

export function LeftDock() {
  const pathname = usePathname();

  return (
    <div className="w-20 h-full bg-cyber-darker border-r border-[rgba(0,240,255,0.3)] flex flex-col items-center py-6 z-50">
      {/* Logo */}
      <div className="mb-8 cursor-pointer hover:scale-110 transition-transform duration-300">
        <HelixLogo size={48} className="flicker" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-4">
        {navItems.map((item) => {
          const isActive = pathname === item.path;

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`
                group relative w-14 h-14 flex items-center justify-center
                border transition-all duration-300
                ${
                  isActive
                    ? 'border-neon-cyan bg-[rgba(0,240,255,0.1)] shadow-[0_0_20px_rgba(0,240,255,0.6)]'
                    : 'border-[rgba(0,240,255,0.2)] hover:border-neon-cyan hover:bg-[rgba(0,240,255,0.05)]'
                }
              `}
              title={item.label}
            >
              <span
                className={`
                  text-2xl transition-all duration-300
                  ${isActive ? 'text-neon-cyan text-glow scale-110' : 'text-gray-500 group-hover:text-neon-cyan'}
                `}
              >
                {item.icon}
              </span>

              {/* Active indicator */}
              {isActive && (
                <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-1 h-8 bg-neon-cyan shadow-[0_0_10px_rgba(0,240,255,0.8)]" />
              )}

              {/* Tooltip */}
              <div className="absolute left-full ml-4 px-3 py-1 bg-cyber-panel border border-neon-cyan text-neon-cyan text-xs font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                {item.label}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-cyber-panel border-l border-b border-neon-cyan rotate-45" />
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Status indicator */}
      <div className="mt-auto">
        <div className="w-3 h-3 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)] pulse" />
      </div>
    </div>
  );
}
