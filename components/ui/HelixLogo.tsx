export function HelixLogo({ className = '', size = 40 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="helixGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00f0ff" />
          <stop offset="50%" stopColor="#b400ff" />
          <stop offset="100%" stopColor="#ff00ff" />
        </linearGradient>
      </defs>

      {/* Outer ring */}
      <circle
        cx="50"
        cy="50"
        r="45"
        stroke="url(#helixGradient)"
        strokeWidth="2"
        fill="none"
        filter="url(#glow)"
        opacity="0.6"
      />

      {/* Inner helix structure */}
      <path
        d="M 30 20 Q 50 30, 70 20 T 70 50 T 30 80"
        stroke="url(#helixGradient)"
        strokeWidth="3"
        fill="none"
        filter="url(#glow)"
      />
      <path
        d="M 70 20 Q 50 30, 30 20 T 30 50 T 70 80"
        stroke="url(#helixGradient)"
        strokeWidth="3"
        fill="none"
        filter="url(#glow)"
        opacity="0.7"
      />

      {/* Center nodes */}
      <circle cx="50" cy="30" r="4" fill="#00f0ff" filter="url(#glow)" />
      <circle cx="50" cy="50" r="5" fill="#b400ff" filter="url(#glow)" />
      <circle cx="50" cy="70" r="4" fill="#ff00ff" filter="url(#glow)" />

      {/* Corner accents */}
      <path d="M 15 15 L 25 15 L 25 25" stroke="#00f0ff" strokeWidth="2" fill="none" opacity="0.8" />
      <path d="M 85 15 L 75 15 L 75 25" stroke="#00f0ff" strokeWidth="2" fill="none" opacity="0.8" />
      <path d="M 15 85 L 25 85 L 25 75" stroke="#00f0ff" strokeWidth="2" fill="none" opacity="0.8" />
      <path d="M 85 85 L 75 85 L 75 75" stroke="#00f0ff" strokeWidth="2" fill="none" opacity="0.8" />
    </svg>
  );
}
