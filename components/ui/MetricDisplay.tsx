'use client';

interface MetricDisplayProps {
  label: string;
  value: number | string;
  unit?: string;
  max?: number;
  color?: 'cyan' | 'magenta' | 'violet' | 'red' | 'orange' | 'green';
  showBar?: boolean;
}

export function MetricDisplay({
  label,
  value,
  unit = '',
  max = 100,
  color = 'cyan',
  showBar = false,
}: MetricDisplayProps) {
  const colorClasses = {
    cyan: 'text-neon-cyan',
    magenta: 'text-neon-magenta',
    violet: 'text-neon-violet',
    red: 'text-neon-red',
    orange: 'text-neon-orange',
    green: 'text-green-400',
  };

  const barColors = {
    cyan: 'bg-neon-cyan',
    magenta: 'bg-neon-magenta',
    violet: 'bg-neon-violet',
    red: 'bg-neon-red',
    orange: 'bg-neon-orange',
    green: 'bg-green-400',
  };

  const numericValue = typeof value === 'number' ? value : parseFloat(value) || 0;
  const percentage = max > 0 ? (numericValue / max) * 100 : 0;

  return (
    <div className="space-y-1">
      <div className="flex justify-between items-baseline">
        <span className="text-gray-400 text-xs font-mono uppercase tracking-wider">
          {label}
        </span>
        <span className={`font-mono text-lg font-bold ${colorClasses[color]} text-glow`}>
          {value}{unit}
        </span>
      </div>

      {showBar && (
        <div className="w-full h-1 bg-[rgba(255,255,255,0.1)] relative overflow-hidden">
          <div
            className={`h-full ${barColors[color]} transition-all duration-500 shadow-[0_0_10px_currentColor]`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
          {/* Animated scan line */}
          <div
            className={`absolute top-0 left-0 h-full w-1 ${barColors[color]} opacity-50`}
            style={{
              animation: 'scan-horizontal 2s linear infinite',
            }}
          />
        </div>
      )}
    </div>
  );
}

// Additional CSS for scan-horizontal animation (add to globals.css if needed)
