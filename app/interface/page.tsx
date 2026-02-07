'use client';

import { useEffect, useState } from 'react';
import { Panel } from '@/components/ui/Panel';
import { GlowButton } from '@/components/ui/GlowButton';

export default function InterfacePage() {
  const [neonColor, setNeonColor] = useState('cyan');
  const [gridDensity, setGridDensity] = useState(50);
  const [glowIntensity, setGlowIntensity] = useState(70);
  const [terminalFont, setTerminalFont] = useState('mono');

  const colorMap: Record<string, { hex: string; rgb: string }> = {
    cyan: { hex: '#00f0ff', rgb: '0, 240, 255' },
    magenta: { hex: '#ff00ff', rgb: '255, 0, 255' },
    violet: { hex: '#b400ff', rgb: '180, 0, 255' },
    red: { hex: '#ff0055', rgb: '255, 0, 85' },
    orange: { hex: '#ff6600', rgb: '255, 102, 0' },
    green: { hex: '#4ade80', rgb: '74, 222, 128' },
  };

  const applySettings = (settings: {
    neonColor: string;
    gridDensity: number;
    glowIntensity: number;
    terminalFont: string;
  }) => {
    const root = document.documentElement;
    const selected = colorMap[settings.neonColor] ?? colorMap.cyan;
    const gridSize = Math.max(10, 100 - settings.gridDensity / 2);
    const gridAlpha = Math.min(0.6, Math.max(0.05, settings.gridDensity / 200));
    const glowScale = Math.max(0, Math.min(1, settings.glowIntensity / 100));

    root.style.setProperty('--neon-cyan', selected.hex);
    root.style.setProperty('--cyber-border', `rgba(${selected.rgb}, ${gridAlpha})`);
    root.style.setProperty('--cyber-glow', `rgba(${selected.rgb}, ${Math.min(0.8, gridAlpha * 2)})`);
    root.style.setProperty('--grid-size', `${gridSize}px`);
    root.style.setProperty('--grid-color', `rgba(${selected.rgb}, ${gridAlpha})`);
    root.style.setProperty(
      '--glow-intensity',
      `0 0 ${10 * glowScale}px var(--neon-cyan), 0 0 ${20 * glowScale}px var(--neon-cyan)`
    );
    root.style.setProperty(
      '--glow-intense',
      `0 0 ${10 * glowScale}px var(--neon-cyan), 0 0 ${20 * glowScale}px var(--neon-cyan), 0 0 ${30 * glowScale}px var(--neon-cyan)`
    );
    root.style.setProperty(
      '--font-mono',
      settings.terminalFont === 'sans' ? 'var(--font-geist-sans)' : 'var(--font-geist-mono)'
    );
  };

  useEffect(() => {
    const saved = window.localStorage.getItem('helix-interface-settings');
    if (!saved) return;
    try {
      const parsed = JSON.parse(saved);
      if (parsed.neonColor) setNeonColor(parsed.neonColor);
      if (typeof parsed.gridDensity === 'number') setGridDensity(parsed.gridDensity);
      if (typeof parsed.glowIntensity === 'number') setGlowIntensity(parsed.glowIntensity);
      if (parsed.terminalFont) setTerminalFont(parsed.terminalFont);
      applySettings({
        neonColor: parsed.neonColor ?? neonColor,
        gridDensity: typeof parsed.gridDensity === 'number' ? parsed.gridDensity : gridDensity,
        glowIntensity: typeof parsed.glowIntensity === 'number' ? parsed.glowIntensity : glowIntensity,
        terminalFont: parsed.terminalFont ?? terminalFont,
      });
    } catch {
      // Ignore invalid saved settings
    }
  }, []);

  useEffect(() => {
    applySettings({ neonColor, gridDensity, glowIntensity, terminalFont });
  }, [neonColor, gridDensity, glowIntensity, terminalFont]);

  return (
    <div className="h-full space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-neon-cyan text-glow-intense font-mono uppercase tracking-wider">
          Interface Control
        </h1>
        <p className="text-gray-400 font-mono text-sm">
          UI Personalization Panel // Customize Your Neural Experience
        </p>
      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-2 gap-6 h-[calc(100%-120px)]">
        {/* Color Theme */}
        <Panel title="NEON COLOR THEME" glowColor="cyan">
          <div className="space-y-4">
            <p className="text-sm font-mono text-gray-400">
              Select your primary interface color
            </p>

            <div className="grid grid-cols-3 gap-3">
              {[
                { name: 'Cyan', value: 'cyan', color: 'bg-neon-cyan' },
                { name: 'Magenta', value: 'magenta', color: 'bg-neon-magenta' },
                { name: 'Violet', value: 'violet', color: 'bg-neon-violet' },
                { name: 'Red', value: 'red', color: 'bg-neon-red' },
                { name: 'Orange', value: 'orange', color: 'bg-neon-orange' },
                { name: 'Green', value: 'green', color: 'bg-green-400' },
              ].map((theme) => (
                <button
                  key={theme.value}
                  onClick={() => setNeonColor(theme.value)}
                  className={`
                    p-4 border-2 transition-all duration-300
                    ${
                      neonColor === theme.value
                        ? 'border-white scale-105 shadow-[0_0_20px_rgba(255,255,255,0.5)]'
                        : 'border-[rgba(255,255,255,0.3)] hover:border-white'
                    }
                  `}
                >
                  <div className={`w-full h-12 ${theme.color} shadow-[0_0_10px_currentColor] mb-2`} />
                  <div className="text-xs font-mono text-gray-300">{theme.name}</div>
                </button>
              ))}
            </div>

            {/* Preview */}
            <div className="pt-4 border-t border-[rgba(0,240,255,0.3)]">
              <div className="text-xs font-mono text-gray-400 mb-2">PREVIEW</div>
              <div className={`p-4 border-2 border-${neonColor === 'cyan' ? 'neon-cyan' : neonColor === 'magenta' ? 'neon-magenta' : neonColor === 'violet' ? 'neon-violet' : neonColor === 'red' ? 'neon-red' : neonColor === 'orange' ? 'neon-orange' : 'green-400'} bg-[rgba(0,0,0,0.3)]`}>
                <div className={`text-${neonColor === 'cyan' ? 'neon-cyan' : neonColor === 'magenta' ? 'neon-magenta' : neonColor === 'violet' ? 'neon-violet' : neonColor === 'red' ? 'neon-red' : neonColor === 'orange' ? 'neon-orange' : 'green-400'} font-mono text-glow`}>
                  HELIX PROTOCOL UI
                </div>
              </div>
            </div>
          </div>
        </Panel>

        {/* Grid Density */}
        <Panel title="GRID DENSITY" glowColor="violet">
          <div className="space-y-4">
            <p className="text-sm font-mono text-gray-400">
              Adjust background grid density
            </p>

            {/* Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-400">Density</span>
                <span className="text-lg font-mono text-neon-violet">{gridDensity}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={gridDensity}
                onChange={(e) => setGridDensity(parseInt(e.target.value))}
                className="w-full h-2 bg-[rgba(255,255,255,0.1)] appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #b400ff 0%, #b400ff ${gridDensity}%, rgba(255,255,255,0.1) ${gridDensity}%, rgba(255,255,255,0.1) 100%)`,
                }}
              />
            </div>

            {/* Preview */}
            <div className="pt-4 border-t border-[rgba(180,0,255,0.3)]">
              <div className="text-xs font-mono text-gray-400 mb-2">PREVIEW</div>
              <div
                className="h-32 border border-neon-violet bg-cyber-darker"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(0, 240, 255, ${gridDensity / 200}) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(0, 240, 255, ${gridDensity / 200}) 1px, transparent 1px)
                  `,
                  backgroundSize: `${100 - gridDensity / 2}px ${100 - gridDensity / 2}px`,
                }}
              />
            </div>
          </div>
        </Panel>

        {/* Glow Intensity */}
        <Panel title="GLOW INTENSITY" glowColor="magenta">
          <div className="space-y-4">
            <p className="text-sm font-mono text-gray-400">
              Control holographic glow effects
            </p>

            {/* Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-400">Intensity</span>
                <span className="text-lg font-mono text-neon-magenta">{glowIntensity}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={glowIntensity}
                onChange={(e) => setGlowIntensity(parseInt(e.target.value))}
                className="w-full h-2 appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #ff00ff 0%, #ff00ff ${glowIntensity}%, rgba(255,255,255,0.1) ${glowIntensity}%, rgba(255,255,255,0.1) 100%)`,
                }}
              />
            </div>

            {/* Preview */}
            <div className="pt-4 border-t border-[rgba(255,0,255,0.3)]">
              <div className="text-xs font-mono text-gray-400 mb-2">PREVIEW</div>
              <div className="flex items-center justify-center p-8 border border-neon-magenta bg-[rgba(0,0,0,0.3)]">
                <div
                  className="w-24 h-24 rounded-full bg-neon-magenta"
                  style={{
                    boxShadow: `0 0 ${glowIntensity / 5}px rgba(255, 0, 255, ${glowIntensity / 100}), 0 0 ${glowIntensity / 2}px rgba(255, 0, 255, ${glowIntensity / 200})`,
                  }}
                />
              </div>
            </div>
          </div>
        </Panel>

        {/* Terminal Font */}
        <Panel title="TERMINAL FONT" glowColor="orange">
          <div className="space-y-4">
            <p className="text-sm font-mono text-gray-400">
              Choose your terminal font style
            </p>

            <div className="space-y-2">
              {[
                { name: 'Geist Mono', value: 'mono', class: 'font-mono' },
                { name: 'Geist Sans', value: 'sans', class: 'font-sans' },
              ].map((font) => (
                <button
                  key={font.value}
                  onClick={() => setTerminalFont(font.value)}
                  className={`
                    w-full p-4 border-2 text-left transition-all duration-300
                    ${
                      terminalFont === font.value
                        ? 'border-neon-orange bg-[rgba(255,102,0,0.1)] shadow-[0_0_20px_rgba(255,102,0,0.3)]'
                        : 'border-[rgba(255,102,0,0.3)] hover:border-neon-orange'
                    }
                  `}
                >
                  <div className={`${font.class} text-neon-orange mb-1`}>{font.name}</div>
                  <div className={`${font.class} text-xs text-gray-400`}>
                    The quick brown fox jumps over the lazy dog 0123456789
                  </div>
                </button>
              ))}
            </div>

            {/* Preview */}
            <div className="pt-4 border-t border-[rgba(255,102,0,0.3)]">
              <div className="text-xs font-mono text-gray-400 mb-2">TERMINAL PREVIEW</div>
              <div className="p-4 border border-neon-orange bg-[rgba(0,0,0,0.8)]">
                <div className={`${terminalFont === 'mono' ? 'font-mono' : 'font-sans'} text-green-400 space-y-1`}>
                  <div>$ helix-core status</div>
                  <div className="text-neon-cyan">✓ All systems nominal</div>
                  <div className="text-neon-cyan">✓ Neural engine: 99.8%</div>
                </div>
              </div>
            </div>

            {/* Font Preview */}
            <div className="pt-4 border-t border-[rgba(255,102,0,0.3)]">
              <div className="text-xs font-mono text-gray-400 mb-2">FONT PREVIEW</div>
              <div className="p-4 border border-neon-orange bg-[rgba(0,0,0,0.3)]">
                <div className={`${terminalFont === 'mono' ? 'font-mono' : 'font-sans'} text-neon-orange text-lg`}>
                  The quick brown fox jumps over the lazy dog 0123456789
                </div>
                <div className={`${terminalFont === 'mono' ? 'font-mono' : 'font-sans'} text-gray-400 text-xs mt-2`}>
                  Live preview of selected font
                </div>
              </div>
            </div>
          </div>
        </Panel>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <GlowButton
          variant="primary"
          className="flex-1"
          onClick={() => {
            const settings = { neonColor, gridDensity, glowIntensity, terminalFont };
            window.localStorage.setItem('helix-interface-settings', JSON.stringify(settings));
            applySettings(settings);
          }}
        >
          Save Changes
        </GlowButton>
        <GlowButton
          variant="secondary"
          className="flex-1"
          onClick={() => {
            const defaults = {
              neonColor: 'cyan',
              gridDensity: 50,
              glowIntensity: 70,
              terminalFont: 'mono',
            };
            setNeonColor(defaults.neonColor);
            setGridDensity(defaults.gridDensity);
            setGlowIntensity(defaults.glowIntensity);
            setTerminalFont(defaults.terminalFont);
            window.localStorage.setItem('helix-interface-settings', JSON.stringify(defaults));
            applySettings(defaults);
          }}
        >
          Reset to Default
        </GlowButton>
      </div>
    </div>
  );
}
