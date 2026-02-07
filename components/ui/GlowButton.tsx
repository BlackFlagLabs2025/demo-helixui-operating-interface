import { ReactNode, ButtonHTMLAttributes } from 'react';

interface GlowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg';
  glowing?: boolean;
}

export function GlowButton({
  children,
  variant = 'primary',
  size = 'md',
  glowing = false,
  className = '',
  ...props
}: GlowButtonProps) {
  const variants = {
    primary: 'border-neon-cyan text-neon-cyan hover:bg-[rgba(0,240,255,0.1)] hover:shadow-[0_0_20px_rgba(0,240,255,0.6)]',
    secondary: 'border-neon-violet text-neon-violet hover:bg-[rgba(180,0,255,0.1)] hover:shadow-[0_0_20px_rgba(180,0,255,0.6)]',
    danger: 'border-neon-red text-neon-red hover:bg-[rgba(255,0,85,0.1)] hover:shadow-[0_0_20px_rgba(255,0,85,0.6)]',
    success: 'border-green-400 text-green-400 hover:bg-[rgba(74,222,128,0.1)] hover:shadow-[0_0_20px_rgba(74,222,128,0.6)]',
  };

  const sizes = {
    sm: 'px-3 py-1 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      className={`
        relative font-mono uppercase tracking-wider
        border-2 backdrop-blur-sm
        transition-all duration-300
        ${variants[variant]}
        ${sizes[size]}
        ${glowing ? 'animate-pulse' : ''}
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      {...props}
    >
      <span className="relative z-10">{children}</span>

      {/* Animated border glow */}
      <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-current to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-current to-transparent"></div>
        <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-transparent via-current to-transparent"></div>
        <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-current to-transparent"></div>
      </div>
    </button>
  );
}
