import React, { useState } from 'react';
import { ViteHmrDashboard } from './ViteHmrDashboard';

interface Day1Module7CodeWalkthroughProps {
  onPrev: () => void;
  onNextModule: () => void;
}

interface CodeLineExplanation {
  lineNum: number;
  code: string;
  category: 'import' | 'interface' | 'config' | 'server' | 'resolve' | 'export';
  summary: string;
  deepDive: string;
  runtimeEffect: string;
}

export const Day1Module7CodeWalkthrough: React.FC<Day1Module7CodeWalkthroughProps> = ({
  onPrev,
  onNextModule
}) => {
  // Walkthrough viewer state
  const [activeLine, setActiveLine] = useState<number>(3);
  const [visitedLines, setVisitedLines] = useState<Set<number>>(new Set([1, 2, 3]));
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const standaloneSourceCode = `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 07: Vite Tooling & Lightning Hot Module Replacement (HMR)
// Extends Modules 1-6: Real-time HMR engine serving our Student Portals!
// ============================================================================

export interface ViteConfigSimulation {
  plugins: string[];
  server: {
    port: number;
    open: boolean;
    cors: boolean;
  };
  resolve: {
    alias: Record<string, string>;
  };
}

export const standardViteConfig: ViteConfigSimulation = {
  plugins: ['@vitejs/plugin-react'],
  server: {
    port: 5171,
    open: true,
    cors: true
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  }
};

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5171,
    open: true
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  }
});
`;

  // Line-by-line detailed explanation dictionary
  const codeLines: CodeLineExplanation[] = [
    {
      lineNum: 1,
      code: "import { defineConfig } from 'vite';",
      category: 'import',
      summary: 'Import defineConfig helper from Vite core',
      deepDive: 'defineConfig provides TypeScript IntelliSense and type checking inside vite.config.ts without needing JSDoc annotations.',
      runtimeEffect: 'Initializes Vite configuration type checker in editor.'
    },
    {
      lineNum: 2,
      code: "import react from '@vitejs/plugin-react';",
      category: 'import',
      summary: 'Import official React Fast Refresh plugin',
      deepDive: 'Enables JSX transformation via Babel/esbuild and powers seamless React Hot Module Replacement (HMR).',
      runtimeEffect: 'Injects Fast Refresh runtime hook into client HTML.'
    },
    {
      lineNum: 3,
      code: "// 1. Config Interface",
      category: 'interface',
      summary: 'Header comment for config contract',
      deepDive: 'TypeScript contract governing valid Vite configuration options.',
      runtimeEffect: 'Comments stripped during build.'
    },
    {
      lineNum: 4,
      code: "export interface ViteConfigSimulation {",
      category: 'interface',
      summary: 'Declare ViteConfigSimulation interface',
      deepDive: 'Defines schema for plugins, dev server parameters, and path alias resolvers.',
      runtimeEffect: 'Contract registered in compiler AST.'
    },
    {
      lineNum: 5,
      code: "  plugins: string[];",
      category: 'interface',
      summary: 'Active Vite plugins array',
      deepDive: 'Vite plugins extend Rollup plugin interface with dev-server-specific hooks.',
      runtimeEffect: 'Registers transformation pipeline.'
    },
    {
      lineNum: 6,
      code: "  server: {",
      category: 'server',
      summary: 'Development server options block',
      deepDive: 'Controls local HTTP port, browser auto-opening, and CORS security headers.',
      runtimeEffect: 'Configures Node.js connect-based dev server.'
    },
    {
      lineNum: 7,
      code: "    port: number;",
      category: 'server',
      summary: 'Local dev server port number (e.g. 5171)',
      deepDive: 'Specifies the TCP port Vite listens on. Falls back to next available port if occupied.',
      runtimeEffect: 'Binds socket to localhost:5171.'
    },
    {
      lineNum: 8,
      code: "    open: boolean;",
      category: 'server',
      summary: 'Auto-launch default browser on startup',
      deepDive: 'Instructs Vite CLI to launch Chrome/Edge automatically upon boot.',
      runtimeEffect: 'Invokes OS open command.'
    },
    {
      lineNum: 9,
      code: "    cors: boolean;",
      category: 'server',
      summary: 'Enable Cross-Origin Resource Sharing headers',
      deepDive: 'Permits API testing across different origins without browser CORS blocks.',
      runtimeEffect: 'Adds Access-Control-Allow-Origin headers to responses.'
    },
    {
      lineNum: 10,
      code: "  };",
      category: 'server',
      summary: 'Close server options block',
      deepDive: 'Finalizes server block.',
      runtimeEffect: 'Server options locked.'
    },
    {
      lineNum: 11,
      code: "  resolve: {",
      category: 'resolve',
      summary: 'Module resolution configuration block',
      deepDive: 'Customizes how import specifiers are translated to filesystem paths.',
      runtimeEffect: 'Configures module resolver.'
    },
    {
      lineNum: 12,
      code: "    alias: Record<string, string>;",
      category: 'resolve',
      summary: 'Path alias mapping dictionary',
      deepDive: 'Maps shorthand aliases like @ to absolute directories like /src.',
      runtimeEffect: 'Translates imports at compile time.'
    },
    {
      lineNum: 13,
      code: "  };",
      category: 'resolve',
      summary: 'Close resolve options block',
      deepDive: 'Resolution configuration complete.',
      runtimeEffect: 'Resolver locked.'
    },
    {
      lineNum: 14,
      code: "}",
      category: 'interface',
      summary: 'Close ViteConfigSimulation interface',
      deepDive: 'Schema definition finalized.',
      runtimeEffect: 'Zero runtime byte footprint.'
    },
    {
      lineNum: 15,
      code: "// 2. Workshop Configuration Object",
      category: 'config',
      summary: 'Header comment for running configuration',
      deepDive: 'Matches the exact configuration powering this workshop app.',
      runtimeEffect: 'Comments stripped.'
    },
    {
      lineNum: 16,
      code: "export const standardViteConfig: ViteConfigSimulation = {",
      category: 'config',
      summary: 'Declare typed configuration object',
      deepDive: 'Instantiates Vite configuration strictly conforming to the interface.',
      runtimeEffect: 'Object allocated in memory.'
    },
    {
      lineNum: 17,
      code: "  plugins: ['@vitejs/plugin-react'],",
      category: 'config',
      summary: 'Enable React JSX and HMR plugin',
      deepDive: 'Transforms React 18 JSX into optimized JavaScript in real time.',
      runtimeEffect: 'Registers JSX transpiler.'
    },
    {
      lineNum: 18,
      code: "  server: {",
      category: 'server',
      summary: 'Server settings for SJBIT environment',
      deepDive: 'Tailored for local student machines in computer labs.',
      runtimeEffect: 'Server settings instantiated.'
    },
    {
      lineNum: 19,
      code: "    port: 5171,",
      category: 'server',
      summary: 'Active port 5171',
      deepDive: 'Runs concurrently with existing background processes without collision.',
      runtimeEffect: 'Locks port to 5171.'
    },
    {
      lineNum: 20,
      code: "    open: true,",
      category: 'server',
      summary: 'Launch browser flag enabled',
      deepDive: 'Opens default browser tab automatically.',
      runtimeEffect: 'Spawns browser process.'
    },
    {
      lineNum: 21,
      code: "    cors: true",
      category: 'server',
      summary: 'CORS enabled for simulated student REST APIs',
      deepDive: 'Supports API calls across simulated cloud endpoints.',
      runtimeEffect: 'Enables cross-origin headers.'
    },
    {
      lineNum: 22,
      code: "  },",
      category: 'server',
      summary: 'Close server settings',
      deepDive: 'Server settings finalized.',
      runtimeEffect: 'Server options ready.'
    },
    {
      lineNum: 23,
      code: "  resolve: {",
      category: 'resolve',
      summary: 'Path alias settings',
      deepDive: 'Establishes clean import conventions across all workshop days.',
      runtimeEffect: 'Alias dictionary defined.'
    },
    {
      lineNum: 24,
      code: "    alias: { '@': '/src' }",
      category: 'resolve',
      summary: 'Map @ to /src directory',
      deepDive: 'Enables clean imports like import { Student } from "@/types".',
      runtimeEffect: 'Alias resolution active.'
    },
    {
      lineNum: 25,
      code: "  }",
      category: 'resolve',
      summary: 'Close resolve settings',
      deepDive: 'Alias configuration locked.',
      runtimeEffect: 'Resolution locked.'
    },
    {
      lineNum: 26,
      code: "};",
      category: 'config',
      summary: 'Close standardViteConfig definition',
      deepDive: 'Configuration complete.',
      runtimeEffect: 'Exported config.'
    },
    {
      lineNum: 27,
      code: "export default defineConfig({ ... });",
      category: 'export',
      summary: 'Export default Vite configuration function',
      deepDive: 'Read by Vite CLI during npm run dev and npm run build.',
      runtimeEffect: 'Master configuration exported for build system.'
    },
    {
      lineNum: 28,
      code: "console.log('Vite Active Port:', standardViteConfig.server.port);",
      category: 'export',
      summary: 'Log active port to developer console',
      deepDive: 'Verifies active configuration during startup.',
      runtimeEffect: 'Outputs port status in console.'
    }
  ];

  const handleSelectLine = (num: number) => {
    setActiveLine(num);
    const updated = new Set(visitedLines);
    updated.add(num);
    setVisitedLines(updated);
    if (updated.size >= 12 && !isCompleted) {
      setIsCompleted(true);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(standaloneSourceCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const activeLineData = codeLines.find(l => l.lineNum === activeLine) || codeLines[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%', boxSizing: 'border-box' }}>
      
      {/* Header Banner */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '24px 30px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em', backgroundColor: '#fff7ed', padding: '4px 10px', borderRadius: '6px' }}>
              Day 1 &bull; Module 07 Interactive Code Lab
            </span>
            <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; vite.config.ts &amp; Lightning HMR</span>
          </div>
          <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>
            Vite Tooling &amp; HMR: Line-by-Line Code Inspector
          </h2>
          <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
            Click each line on the left to inspect Vite configuration rules, Fast Refresh plugins, and test live HMR on the right.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button
            onClick={handleCopyCode}
            style={{
              padding: '9px 16px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              backgroundColor: copied ? '#ecfdf5' : '#ffffff',
              color: copied ? '#065f46' : '#334155',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            {copied ? '✅ Code Copied!' : '📋 Copy Standalone Code'}
          </button>
        </div>
      </div>

      {/* Two-Column Lab Workspace */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(460px, 1fr))',
        gap: '24px',
        alignItems: 'start'
      }}>
        
        {/* LEFT COLUMN: Interactive Code Viewer */}
        <div style={{
          backgroundColor: '#0f172a',
          borderRadius: '16px',
          padding: '20px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #334155', paddingBottom: '12px' }}>
            <span style={{ fontSize: '13px', color: '#38bdf8', fontWeight: 700, fontFamily: 'monospace' }}>
              📁 vite.config.ts (28 Lines)
            </span>
            <span style={{ fontSize: '11px', color: '#94a3b8', backgroundColor: '#1e293b', padding: '3px 8px', borderRadius: '4px' }}>
              Lines Explored: {visitedLines.size} / {codeLines.length}
            </span>
          </div>

          {/* Code Scroll Area */}
          <div style={{
            fontFamily: 'Consolas, Monaco, monospace',
            fontSize: '12.5px',
            lineHeight: '1.6',
            maxHeight: '460px',
            overflowY: 'auto',
            paddingRight: '6px'
          }}>
            {codeLines.map((line) => {
              const isSelected = activeLine === line.lineNum;
              const isVisited = visitedLines.has(line.lineNum);
              return (
                <div
                  key={line.lineNum}
                  onClick={() => handleSelectLine(line.lineNum)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '3px 8px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    backgroundColor: isSelected ? 'rgba(246, 147, 34, 0.35)' : 'transparent',
                    borderLeft: isSelected ? '3px solid #f69322' : '3px solid transparent',
                    color: isSelected ? '#ffffff' : isVisited ? '#e2e8f0' : '#94a3b8',
                    transition: 'all 0.1s ease'
                  }}
                >
                  <span style={{
                    width: '32px',
                    color: isSelected ? '#f69322' : '#64748b',
                    fontSize: '11px',
                    userSelect: 'none',
                    textAlign: 'right',
                    paddingRight: '12px'
                  }}>
                    {line.lineNum}
                  </span>
                  <span style={{
                    whiteSpace: 'pre',
                    color: line.code.startsWith('//')
                      ? '#64748b'
                      : line.code.includes('interface') || line.code.includes('const')
                      ? '#f43f5e'
                      : line.code.includes('export') || line.code.includes('import')
                      ? '#38bdf8'
                      : isSelected ? '#ffffff' : '#cbd5e1'
                  }}>
                    {line.code}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Deep Dive Card for Selected Line */}
          <div style={{
            backgroundColor: '#1e293b',
            borderRadius: '12px',
            padding: '16px 20px',
            border: '1px solid #334155',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Line {activeLineData.lineNum} Analysis &bull; {activeLineData.category.toUpperCase()}
              </span>
              <span style={{ fontSize: '11px', color: '#a3e635', backgroundColor: 'rgba(163, 230, 53, 0.1)', padding: '2px 8px', borderRadius: '4px' }}>
                Vite Engine Verified
              </span>
            </div>

            <h4 style={{ fontSize: '14.5px', fontWeight: 800, color: '#f8fafc', margin: 0 }}>
              {activeLineData.summary}
            </h4>

            <p style={{ fontSize: '13px', color: '#cbd5e1', lineHeight: '1.5', margin: 0 }}>
              {activeLineData.deepDive}
            </p>

            <div style={{
              backgroundColor: '#0f172a',
              borderRadius: '6px',
              padding: '8px 12px',
              borderLeft: '3px solid #2563eb',
              fontSize: '12px',
              color: '#f8fafc'
            }}>
              <strong style={{ color: '#38bdf8' }}>Runtime Effect:</strong> {activeLineData.runtimeEffect}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Live Output Sandbox */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Live Component Render */}
          <ViteHmrDashboard />

          {/* Module 7 Mastery Milestone */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            padding: '20px 24px',
            border: '1px solid #e2e8f0',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a' }}>
                Module 07 Code Lab Mastery
              </span>
              <span style={{ fontSize: '12px', fontWeight: 700, color: isCompleted ? '#059669' : '#f69322' }}>
                {isCompleted ? '🏆 Milestone Achieved!' : `${visitedLines.size}/12 Lines Inspected`}
              </span>
            </div>

            <div style={{ height: '6px', borderRadius: '3px', backgroundColor: '#f1f5f9', overflow: 'hidden' }}>
              <div style={{
                height: '100%',
                width: `${Math.min(100, (visitedLines.size / 12) * 100)}%`,
                backgroundColor: isCompleted ? '#10b981' : '#f69322',
                transition: 'width 0.3s ease'
              }} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
              <button
                onClick={onPrev}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#ffffff',
                  color: '#475569',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                &larr; Back to Module 07 Concept
              </button>

              <button
                onClick={onNextModule}
                style={{
                  padding: '8px 20px',
                  borderRadius: '8px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)',
                  color: '#ffffff',
                  fontSize: '13px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px rgba(246, 147, 34, 0.25)'
                }}
              >
                Next Module (Module 08) &rarr;
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
