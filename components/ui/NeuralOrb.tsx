'use client';

export function NeuralOrb({ size = 120, className = '' }: { size?: number; className?: string }) {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pulse"
      >
        <defs>
          <radialGradient id="orbGradient">
            <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#b400ff" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#ff00ff" stopOpacity="0.1" />
          </radialGradient>
          <filter id="orbGlow">
            <feGaussianBlur stdDeviation="8" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer rings */}
        <circle
          cx="100"
          cy="100"
          r="90"
          stroke="#00f0ff"
          strokeWidth="1"
          fill="none"
          opacity="0.3"
          className="pulse"
        />
        <circle
          cx="100"
          cy="100"
          r="70"
          stroke="#b400ff"
          strokeWidth="1"
          fill="none"
          opacity="0.4"
        />

        {/* Main orb */}
        <circle
          cx="100"
          cy="100"
          r="50"
          fill="url(#orbGradient)"
          filter="url(#orbGlow)"
        />

        {/* Inner core */}
        <circle
          cx="100"
          cy="100"
          r="30"
          fill="#00f0ff"
          opacity="0.6"
          filter="url(#orbGlow)"
        />

        {/* Energy particles */}
        <circle cx="100" cy="50" r="3" fill="#00f0ff" opacity="0.8" className="pulse" />
        <circle cx="150" cy="100" r="3" fill="#b400ff" opacity="0.8" className="pulse" style={{ animationDelay: '0.3s' }} />
        <circle cx="100" cy="150" r="3" fill="#ff00ff" opacity="0.8" className="pulse" style={{ animationDelay: '0.6s' }} />
        <circle cx="50" cy="100" r="3" fill="#00f0ff" opacity="0.8" className="pulse" style={{ animationDelay: '0.9s' }} />

        {/* Rotating ring */}
        <circle
          cx="100"
          cy="100"
          r="60"
          stroke="#00f0ff"
          strokeWidth="2"
          fill="none"
          strokeDasharray="5 10"
          opacity="0.5"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 100 100"
            to="360 100 100"
            dur="10s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>
    </div>
  );
}
