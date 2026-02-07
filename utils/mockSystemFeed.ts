// Mock system data generator for Helix Protocol UI

export interface SystemEvent {
  id: string;
  timestamp: number;
  type: 'process' | 'network' | 'neural' | 'protocol' | 'security';
  message: string;
  status: 'active' | 'complete' | 'warning' | 'critical';
}

export interface SystemMetrics {
  cpu: number;
  gpu: number;
  neuralEngine: number;
  memory: number;
  networkIO: number;
  uptime: number;
}

export interface ProtocolStatus {
  name: string;
  status: 'idle' | 'running' | 'completed' | 'failed';
  risk: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  executionTime?: number;
}

const processMessages = [
  'Synaptic Stream Calibration...',
  'Quantum Thread Expansion...',
  'Memory Node Realignment...',
  'Protocol Sigma Running...',
  'Neural Network Synchronization...',
  'Holographic Index Rebuild...',
  'Cipher Matrix Optimization...',
  'Flux Capacitor Stabilization...',
  'Ghost Layer Rendering...',
  'Quantum Entanglement Check...',
  'AI Core Self-Diagnostic...',
  'Neural Pathway Defragmentation...',
  'Protocol Stack Validation...',
  'Distributed Node Sync...',
  'Crypto Mesh Verification...',
];

const networkMessages = [
  'Secure Channel Established',
  'Quantum Tunnel Active',
  'Encrypted Pipeline Online',
  'Neural Link Synchronized',
  'Distributed Mesh Connected',
  'P2P Node Discovery Complete',
  'Blockchain Validation Passed',
  'Satellite Uplink Secured',
];

const neuralMessages = [
  'Neural Engine Stable',
  'AI Core Optimization Complete',
  'Synaptic Weight Adjustment',
  'Pattern Recognition Enhanced',
  'Machine Learning Model Updated',
  'Neural Network Pruned',
  'Cognitive Function Optimized',
  'Decision Tree Balanced',
];

const protocolMessages = [
  'Protocol Sigma Initialized',
  'Protocol Helion Active',
  'Protocol Ghostline Engaged',
  'Protocol Redshift Running',
  'Protocol Orion Standby',
  'Protocol ArcNet Online',
  'Protocol Nexus Synchronized',
  'Protocol Phantom Executing',
];

const securityMessages = [
  'Firewall Status: Active',
  'Intrusion Detection: Clear',
  'Encryption Keys Rotated',
  'Access Control Verified',
  'Threat Assessment: Minimal',
  'Security Audit Passed',
  'Zero-Day Protection Active',
  'Quantum Encryption Enabled',
];

const terminalCommands = [
  { cmd: '/scan system', output: 'System scan initiated...\nCPU: Optimal\nGPU: Optimal\nNeural Engine: Online\nMemory: 67% utilized\nAll systems nominal.' },
  { cmd: '/protocol init sigma', output: 'Initializing Protocol Sigma...\n[████████████████████] 100%\nProtocol Sigma activated.\nExecution mode: STEALTH\nEstimated completion: 2.4 minutes' },
  { cmd: '/diagnose helix-core', output: 'Running diagnostics on Helix Core...\n✓ Neural pathways: Healthy\n✓ Quantum threads: Stable\n✓ Synaptic connections: 99.8% efficiency\n✓ Core temperature: 34°C\nDiagnostic complete. No issues detected.' },
  { cmd: '/status network', output: 'Network Status Report:\nActive connections: 47\nLatency: 0.04ms\nBandwidth: 10.2 Gbps\nEncryption: Quantum-grade\nSecurity: Maximum' },
  { cmd: '/analytics neural', output: 'Neural Analytics:\nProcessing power: 847 TFLOPS\nActive neurons: 2.3M\nLearning rate: 0.0001\nAccuracy: 98.7%\nTraining cycles: 15,482' },
  { cmd: '/optimize performance', output: 'Performance optimization initiated...\nClearing cache...\nDefragmenting memory nodes...\nBalancing quantum threads...\nOptimization complete.\n+12% performance gain achieved.' },
];

export function generateSystemEvent(): SystemEvent {
  const types: SystemEvent['type'][] = ['process', 'network', 'neural', 'protocol', 'security'];
  const type = types[Math.floor(Math.random() * types.length)];

  let message = '';
  let status: SystemEvent['status'] = 'active';

  switch (type) {
    case 'process':
      message = processMessages[Math.floor(Math.random() * processMessages.length)];
      status = Math.random() > 0.7 ? 'complete' : 'active';
      break;
    case 'network':
      message = networkMessages[Math.floor(Math.random() * networkMessages.length)];
      status = 'complete';
      break;
    case 'neural':
      message = neuralMessages[Math.floor(Math.random() * neuralMessages.length)];
      status = 'active';
      break;
    case 'protocol':
      message = protocolMessages[Math.floor(Math.random() * protocolMessages.length)];
      status = Math.random() > 0.8 ? 'warning' : 'active';
      break;
    case 'security':
      message = securityMessages[Math.floor(Math.random() * securityMessages.length)];
      status = 'complete';
      break;
  }

  return {
    id: Math.random().toString(36).substring(7),
    timestamp: Date.now(),
    type,
    message,
    status,
  };
}

export function generateSystemMetrics(): SystemMetrics {
  return {
    cpu: Math.floor(Math.random() * 30) + 40, // 40-70%
    gpu: Math.floor(Math.random() * 25) + 50, // 50-75%
    neuralEngine: Math.floor(Math.random() * 20) + 75, // 75-95%
    memory: Math.floor(Math.random() * 30) + 60, // 60-90%
    networkIO: Math.floor(Math.random() * 500) + 100, // 100-600 Mbps
    uptime: Date.now(),
  };
}

export function getProtocols(): ProtocolStatus[] {
  return [
    {
      name: 'Protocol Sigma',
      status: 'running',
      risk: 'medium',
      description: 'Advanced neural encryption and stealth communication protocol. Enables undetectable data transmission through quantum-encrypted channels.',
    },
    {
      name: 'Protocol Helion',
      status: 'idle',
      risk: 'low',
      description: 'Solar-powered distributed computing framework. Optimizes energy consumption across neural network nodes.',
    },
    {
      name: 'Protocol Ghostline',
      status: 'idle',
      risk: 'high',
      description: 'Phantom network layer for anonymous routing. Creates untraceable pathways through the digital infrastructure.',
    },
    {
      name: 'Protocol Redshift',
      status: 'idle',
      risk: 'critical',
      description: 'Temporal data manipulation protocol. WARNING: Alters timestamp signatures and data chronology.',
    },
    {
      name: 'Protocol Orion',
      status: 'completed',
      risk: 'low',
      description: 'Constellation-based distributed storage system. Spreads encrypted data fragments across multiple secure nodes.',
    },
    {
      name: 'Protocol ArcNet',
      status: 'running',
      risk: 'medium',
      description: 'Adaptive routing and connectivity network. Automatically finds optimal paths through degraded infrastructure.',
    },
    {
      name: 'Protocol Nexus',
      status: 'idle',
      risk: 'medium',
      description: 'Multi-dimensional data bridging protocol. Links disparate systems through universal translation layers.',
    },
    {
      name: 'Protocol Phantom',
      status: 'idle',
      risk: 'high',
      description: 'Deep infiltration and reconnaissance protocol. Designed for undetected system penetration and data extraction.',
    },
    {
      name: 'Protocol Eclipse',
      status: 'idle',
      risk: 'critical',
      description: 'Total network blackout protocol. Emergency measure that severs all external connections and goes dark.',
    },
    {
      name: 'Protocol Zenith',
      status: 'idle',
      risk: 'low',
      description: 'Peak performance optimization suite. Pushes all systems to maximum efficiency for critical operations.',
    },
    {
      name: 'Protocol Cipher',
      status: 'idle',
      risk: 'medium',
      description: 'Quantum-resistant encryption protocol. Implements post-quantum cryptographic algorithms for future-proof security.',
    },
    {
      name: 'Protocol Void',
      status: 'idle',
      risk: 'critical',
      description: 'Data annihilation protocol. Irreversibly destroys all traces of specified information across all systems.',
    },
  ];
}

export function getTerminalCommands() {
  return terminalCommands;
}

export function executeTerminalCommand(cmd: string): string {
  const command = terminalCommands.find(c => c.cmd === cmd);
  if (command) {
    return command.output;
  }

  // Default response for unknown commands
  return `Command not recognized: ${cmd}\nType /help for available commands.`;
}

export function formatUptime(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days}d ${hours % 24}h`;
  if (hours > 0) return `${hours}h ${minutes % 60}m`;
  if (minutes > 0) return `${minutes}m ${seconds % 60}s`;
  return `${seconds}s`;
}

export function getModules() {
  return [
    {
      id: 'quantum-router',
      name: 'Quantum Router',
      status: 'active',
      description: 'Routes data through quantum-encrypted pathways for maximum security and speed.',
      capabilities: ['Quantum Encryption', 'Multi-path Routing', 'Load Balancing'],
      metrics: { performance: 94, stability: 98, efficiency: 91 },
    },
    {
      id: 'neural-indexer',
      name: 'Neural Indexer',
      status: 'active',
      description: 'AI-powered data indexing and retrieval system with semantic understanding.',
      capabilities: ['Semantic Search', 'Pattern Recognition', 'Auto-categorization'],
      metrics: { performance: 89, stability: 95, efficiency: 87 },
    },
    {
      id: 'cipher-engine',
      name: 'Cipher Engine',
      status: 'standby',
      description: 'Advanced cryptographic processor supporting multiple encryption algorithms.',
      capabilities: ['AES-256', 'RSA-4096', 'Quantum-Resistant', 'Homomorphic Encryption'],
      metrics: { performance: 96, stability: 99, efficiency: 93 },
    },
    {
      id: 'ghost-renderer',
      name: 'Ghost Layer Renderer',
      status: 'active',
      description: 'Renders invisible network layers for stealth operations and analysis.',
      capabilities: ['Stealth Mode', 'Traffic Obfuscation', 'Signature Masking'],
      metrics: { performance: 91, stability: 88, efficiency: 85 },
    },
    {
      id: 'flux-stabilizer',
      name: 'Flux Stabilizer',
      status: 'active',
      description: 'Maintains system stability during high-load and quantum fluctuation events.',
      capabilities: ['Auto-balancing', 'Surge Protection', 'Anomaly Detection'],
      metrics: { performance: 97, stability: 99, efficiency: 95 },
    },
    {
      id: 'protocol-compiler',
      name: 'Protocol Compiler',
      status: 'standby',
      description: 'Compiles and optimizes custom protocols for execution in the Helix environment.',
      capabilities: ['Protocol Synthesis', 'Code Optimization', 'Security Validation'],
      metrics: { performance: 88, stability: 92, efficiency: 90 },
    },
  ];
}
