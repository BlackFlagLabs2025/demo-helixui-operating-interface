// Animation utilities for Helix Protocol UI

export const animations = {
  // Scanning line animation
  scanLine: 'scan 2s linear infinite',

  // Holographic flicker
  flicker: 'flicker 3s linear infinite',

  // Pulse for orbs and active elements
  pulse: 'pulse 2s ease-in-out infinite',

  // Glitch effect
  glitch: 'glitch 0.3s ease',

  // Matrix rain
  matrixRain: 'matrix-rain 4s linear infinite',

  // Fade in
  fadeIn: 'fadeIn 0.5s ease-in',

  // Slide in from left
  slideInLeft: 'slideInLeft 0.5s ease-out',

  // Slide in from right
  slideInRight: 'slideInRight 0.5s ease-out',

  // Glow pulse
  glowPulse: 'glowPulse 2s ease-in-out infinite',
};

export const transitions = {
  fast: 'all 0.2s ease',
  normal: 'all 0.3s ease',
  slow: 'all 0.5s ease',

  // Cyberpunk-specific transitions
  cyberFast: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
  cyberNormal: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  cyberSlow: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
};

export const glowEffects = {
  cyan: '0 0 10px rgba(0, 240, 255, 0.6), 0 0 20px rgba(0, 240, 255, 0.4)',
  magenta: '0 0 10px rgba(255, 0, 255, 0.6), 0 0 20px rgba(255, 0, 255, 0.4)',
  violet: '0 0 10px rgba(180, 0, 255, 0.6), 0 0 20px rgba(180, 0, 255, 0.4)',
  red: '0 0 10px rgba(255, 0, 85, 0.6), 0 0 20px rgba(255, 0, 85, 0.4)',
  orange: '0 0 10px rgba(255, 102, 0, 0.6), 0 0 20px rgba(255, 102, 0, 0.4)',

  // Intense versions
  cyanIntense: '0 0 10px rgba(0, 240, 255, 0.8), 0 0 20px rgba(0, 240, 255, 0.6), 0 0 30px rgba(0, 240, 255, 0.4)',
  magentaIntense: '0 0 10px rgba(255, 0, 255, 0.8), 0 0 20px rgba(255, 0, 255, 0.6), 0 0 30px rgba(255, 0, 255, 0.4)',
  violetIntense: '0 0 10px rgba(180, 0, 255, 0.8), 0 0 20px rgba(180, 0, 255, 0.6), 0 0 30px rgba(180, 0, 255, 0.4)',
};

// Trigger glitch effect on an element
export function triggerGlitch(element: HTMLElement | null) {
  if (!element) return;

  element.classList.add('glitch');
  setTimeout(() => {
    element.classList.remove('glitch');
  }, 300);
}

// Generate random matrix-like characters
export function generateMatrixChar(): string {
  const chars = 'ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  return chars[Math.floor(Math.random() * chars.length)];
}

// Get status color based on status type
export function getStatusColor(status: string): string {
  switch (status) {
    case 'active':
    case 'online':
    case 'running':
      return 'text-neon-cyan';
    case 'complete':
    case 'completed':
    case 'success':
      return 'text-green-400';
    case 'warning':
    case 'standby':
      return 'text-neon-orange';
    case 'critical':
    case 'failed':
    case 'error':
      return 'text-neon-red';
    case 'idle':
    case 'disabled':
      return 'text-gray-500';
    default:
      return 'text-neon-cyan';
  }
}

// Get risk color based on risk level
export function getRiskColor(risk: string): string {
  switch (risk) {
    case 'low':
      return 'text-green-400';
    case 'medium':
      return 'text-neon-orange';
    case 'high':
      return 'text-neon-magenta';
    case 'critical':
      return 'text-neon-red';
    default:
      return 'text-neon-cyan';
  }
}

// Get risk border color
export function getRiskBorderColor(risk: string): string {
  switch (risk) {
    case 'low':
      return 'border-green-400';
    case 'medium':
      return 'border-neon-orange';
    case 'high':
      return 'border-neon-magenta';
    case 'critical':
      return 'border-neon-red';
    default:
      return 'border-neon-cyan';
  }
}

// Generate random ID
export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

// Format number with leading zeros
export function padNumber(num: number, size: number): string {
  let s = num.toString();
  while (s.length < size) s = '0' + s;
  return s;
}

// Random delay for staggered animations
export function randomDelay(max: number = 1000): number {
  return Math.floor(Math.random() * max);
}

// Cyber text effect (adds random uppercase/lowercase)
export function cyberText(text: string): string {
  return text
    .split('')
    .map(char => (Math.random() > 0.5 ? char.toUpperCase() : char.toLowerCase()))
    .join('');
}

// Generate progress bar HTML
export function generateProgressBar(percentage: number, color: string = 'cyan'): string {
  const filled = Math.floor(percentage / 5);
  const empty = 20 - filled;
  const bar = '█'.repeat(filled) + '░'.repeat(empty);
  return `[${bar}] ${percentage}%`;
}

// Animate counter from 0 to target
export function animateCounter(
  element: HTMLElement,
  target: number,
  duration: number = 1000,
  suffix: string = ''
) {
  const start = 0;
  const startTime = Date.now();

  const update = () => {
    const elapsed = Date.now() - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const current = Math.floor(start + (target - start) * progress);

    element.textContent = current + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  };

  requestAnimationFrame(update);
}

// Typewriter effect
export function typewriter(
  element: HTMLElement,
  text: string,
  speed: number = 50,
  callback?: () => void
) {
  let i = 0;
  element.textContent = '';

  const type = () => {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else if (callback) {
      callback();
    }
  };

  type();
}
