'use client';

import { useState, useRef, useEffect } from 'react';
import { Panel } from '@/components/ui/Panel';
import { getTerminalCommands, executeTerminalCommand } from '@/utils/mockSystemFeed';

interface TerminalLine {
  type: 'input' | 'output';
  content: string;
  timestamp: Date;
}

export default function TerminalPage() {
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      type: 'output',
      content: 'Helix Terminal v3.7.2 - Neural Interface Active\nType /help for available commands\n',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const availableCommands = getTerminalCommands().map(c => c.cmd);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  useEffect(() => {
    // Auto-focus input
    inputRef.current?.focus();
  }, []);

  const handleCommand = (cmd: string) => {
    if (!cmd.trim()) return;

    // Add command to history
    setCommandHistory(prev => [...prev, cmd]);
    setHistoryIndex(-1);

    // Add command to terminal
    const newLines: TerminalLine[] = [
      ...lines,
      { type: 'input', content: cmd, timestamp: new Date() },
    ];

    // Execute command
    let output = '';
    if (cmd === '/help') {
      output = 'Available Commands:\n' + availableCommands.join('\n') + '\n\nType any command to execute.';
    } else {
      output = executeTerminalCommand(cmd);
    }

    newLines.push({ type: 'output', content: output, timestamp: new Date() });

    setLines(newLines);
    setInput('');
    setSuggestions([]);
  };

  const handleInputChange = (value: string) => {
    setInput(value);

    // Generate suggestions
    if (value.startsWith('/')) {
      const matches = availableCommands.filter(cmd =>
        cmd.toLowerCase().startsWith(value.toLowerCase())
      );
      setSuggestions(matches.slice(0, 5));
    } else {
      setSuggestions([]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = Math.min(commandHistory.length - 1, historyIndex + 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === 'Tab' && suggestions.length > 0) {
      e.preventDefault();
      setInput(suggestions[0]);
      setSuggestions([]);
    }
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-neon-cyan text-glow-intense font-mono uppercase tracking-wider">
          Neural Terminal
        </h1>
        <p className="text-gray-400 font-mono text-sm">
          AI-Enhanced Command Interface // Quantum Processing Enabled
        </p>
      </div>

      {/* Terminal Panel */}
      <div className="flex-1 flex gap-6">
        <Panel title="TERMINAL" glowColor="cyan" noPadding className="flex-1 flex flex-col">
          {/* Terminal Output */}
          <div className="flex-1 overflow-auto p-4 font-mono text-sm space-y-2">
            {lines.map((line, index) => (
              <div key={index} className="leading-relaxed">
                {line.type === 'input' ? (
                  <div className="flex items-start gap-2">
                    <span className="text-neon-cyan">$</span>
                    <span className="text-green-400">{line.content}</span>
                  </div>
                ) : (
                  <pre className="text-gray-300 whitespace-pre-wrap pl-4">
                    {line.content}
                  </pre>
                )}
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-[rgba(0,240,255,0.3)] p-4">
            {/* Suggestions */}
            {suggestions.length > 0 && (
              <div className="mb-2 space-y-1">
                {suggestions.map((suggestion, index) => (
                  <div
                    key={index}
                    className="text-xs font-mono text-gray-400 hover:text-neon-cyan cursor-pointer"
                    onClick={() => {
                      setInput(suggestion);
                      setSuggestions([]);
                      inputRef.current?.focus();
                    }}
                  >
                    → {suggestion}
                  </div>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="flex items-center gap-2">
              <span className="text-neon-cyan font-mono">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => handleInputChange(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Enter command..."
                className="flex-1 bg-transparent border-none outline-none text-green-400 font-mono text-sm"
              />
              <div className="w-2 h-4 bg-green-400 animate-pulse" />
            </div>
          </div>
        </Panel>

        {/* Command Reference */}
        <Panel title="COMMAND REFERENCE" glowColor="violet" className="w-80">
          <div className="space-y-3">
            <div className="text-xs font-mono text-gray-400 uppercase">Quick Commands</div>

            <div className="space-y-2">
              {availableCommands.map((cmd, index) => (
                <button
                  key={index}
                  onClick={() => handleCommand(cmd)}
                  className="w-full text-left p-2 border border-[rgba(180,0,255,0.3)] bg-[rgba(180,0,255,0.05)] hover:bg-[rgba(180,0,255,0.15)] transition-colors duration-200 font-mono text-xs text-neon-violet"
                >
                  {cmd}
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-[rgba(180,0,255,0.3)] space-y-2 text-xs font-mono text-gray-400">
              <div className="flex items-center gap-2">
                <span className="text-neon-cyan">↑/↓</span>
                <span>Command history</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-neon-cyan">TAB</span>
                <span>Auto-complete</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-neon-cyan">ENTER</span>
                <span>Execute command</span>
              </div>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}
