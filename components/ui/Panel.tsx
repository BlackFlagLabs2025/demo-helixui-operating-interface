import { ReactNode } from 'react';

interface PanelProps {
  children: ReactNode;
  title?: string;
  className?: string;
  glowColor?: 'cyan' | 'magenta' | 'violet' | 'red' | 'orange' | 'green';
  noPadding?: boolean;
}

export function Panel({ children, title, className = '', glowColor = 'cyan', noPadding = false }: PanelProps) {
  const glowColors = {
    cyan: 'hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]',
    magenta: 'hover:shadow-[0_0_20px_rgba(255,0,255,0.4)]',
    violet: 'hover:shadow-[0_0_20px_rgba(180,0,255,0.4)]',
    red: 'hover:shadow-[0_0_20px_rgba(255,0,85,0.4)]',
    orange: 'hover:shadow-[0_0_20px_rgba(255,102,0,0.4)]',
    green: 'hover:shadow-[0_0_20px_rgba(74,222,128,0.4)]',
  };

  const borderColors = {
    cyan: 'border-[rgba(0,240,255,0.3)]',
    magenta: 'border-[rgba(255,0,255,0.3)]',
    violet: 'border-[rgba(180,0,255,0.3)]',
    red: 'border-[rgba(255,0,85,0.3)]',
    orange: 'border-[rgba(255,102,0,0.3)]',
    green: 'border-[rgba(74,222,128,0.3)]',
  };

  return (
    <div
      className={`
        relative bg-[rgba(15,15,26,0.6)] backdrop-blur-sm
        border ${borderColors[glowColor]}
        transition-all duration-300
        ${glowColors[glowColor]}
        ${className}
      `}
    >
      {/* Corner decorations */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-neon-cyan opacity-60"></div>
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-neon-cyan opacity-60"></div>
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-neon-cyan opacity-60"></div>
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-neon-cyan opacity-60"></div>

      {title && (
        <div className="border-b border-[rgba(0,240,255,0.2)] px-4 py-2">
          <h3 className="text-neon-cyan font-mono text-sm uppercase tracking-wider text-glow">
            {title}
          </h3>
        </div>
      )}

      <div className={noPadding ? '' : 'p-4'}>
        {children}
      </div>
    </div>
  );
}
