import React, { useState } from 'react';
import { SemverDependencyInspector } from './SemverDependencyInspector';

interface Day1Module6CodeWalkthroughProps {
  onPrev: () => void;
  onNextModule: () => void;
}

interface CodeLineExplanation {
  lineNum: number;
  code: string;
  category: 'interface' | 'function' | 'manifest' | 'scripts' | 'dependencies' | 'devDependencies';
  summary: string;
  deepDive: string;
  runtimeEffect: string;
}

export const Day1Module6CodeWalkthrough: React.FC<Day1Module6CodeWalkthroughProps> = ({
  onPrev,
  onNextModule
}) => {
  // Walkthrough viewer state
  const [activeLine, setActiveLine] = useState<number>(3);
  const [visitedLines, setVisitedLines] = useState<Set<number>>(new Set([1, 2, 3]));
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const standaloneSourceCode = `import React from 'react';

// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 06: Node.js & npm Package Management: package.json & SemVer
// Extends Modules 1-5: The manifest & build engine powering our Student Portal!
// ============================================================================

export interface DependencyManifest {
  name: string;
  version: string;
  dependencies: Record<string, string>;
  devDependencies: Record<string, string>;
  scripts: Record<string, string>;
}

export function parseSemVer(versionString: string): { major: number; minor: number; patch: number; prefix: string } {
  const prefix = versionString.startsWith('^') ? '^' : versionString.startsWith('~') ? '~' : '';
  const clean = versionString.replace(/^[\^~]/, '');
  const [major, minor, patch] = clean.split('.').map(Number);
  return { major, minor, patch, prefix };
}

export const sampleManifest: DependencyManifest = {
  name: "sjbit-advanced-frontend-day1",
  version: "1.0.0",
  scripts: {
    "dev": "vite --open",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  dependencies: {
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  devDependencies: {
    "@types/react": "^18.3.5",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "typescript": "^5.5.3",
    "vite": "^5.4.2"
  }
};
`;

  // Line-by-line detailed explanation dictionary
  const codeLines: CodeLineExplanation[] = [
    {
      lineNum: 1,
      code: "import React from 'react';",
      category: 'interface',
      summary: 'Import React runtime from production dependencies',
      deepDive: 'Resolved by Node.js module resolution from node_modules/react as specified in package.json dependencies.',
      runtimeEffect: 'Hooks component into React virtual DOM reconciler.'
    },
    {
      lineNum: 2,
      code: "// 1. Manifest Contract",
      category: 'interface',
      summary: 'Header comment introducing the manifest contract',
      deepDive: 'package.json is typed as a strict TypeScript interface to prevent malformed configuration.',
      runtimeEffect: 'Comments stripped during build.'
    },
    {
      lineNum: 3,
      code: "export interface DependencyManifest {",
      category: 'interface',
      summary: 'Declare DependencyManifest interface contract',
      deepDive: 'Provides strong typing for package names, versions, dependencies, and lifecycle scripts.',
      runtimeEffect: 'Contract registered in TypeScript AST.'
    },
    {
      lineNum: 4,
      code: "  name: string;",
      category: 'interface',
      summary: 'Project package identifier',
      deepDive: 'Must follow npm naming rules (lowercase, URL-safe, hyphens allowed).',
      runtimeEffect: 'Used as project package identifier.'
    },
    {
      lineNum: 5,
      code: "  version: string;",
      category: 'interface',
      summary: 'Project SemVer version number',
      deepDive: 'Follows SemVer MAJOR.MINOR.PATCH format (e.g. "1.0.0").',
      runtimeEffect: 'Published version indicator.'
    },
    {
      lineNum: 6,
      code: "  dependencies: Record<string, string>;",
      category: 'dependencies',
      summary: 'Production runtime dependencies dictionary',
      deepDive: 'Mapped to packages like React and ReactDOM required in end-user browsers.',
      runtimeEffect: 'Included in production build chunk.'
    },
    {
      lineNum: 7,
      code: "  devDependencies: Record<string, string>;",
      category: 'devDependencies',
      summary: 'Development build tools dictionary',
      deepDive: 'Contains TypeScript, Vite, and linters. Stripped from final browser bundles.',
      runtimeEffect: 'Used only on developer machine or CI server.'
    },
    {
      lineNum: 8,
      code: "  scripts: Record<string, string>;",
      category: 'scripts',
      summary: 'CLI lifecycle execution scripts dictionary',
      deepDive: 'Maps user commands like "dev" and "build" to terminal commands.',
      runtimeEffect: 'Invoked via npm run <command>.'
    },
    {
      lineNum: 9,
      code: "}",
      category: 'interface',
      summary: 'Close DependencyManifest interface',
      deepDive: 'Finalizes the package.json schema.',
      runtimeEffect: 'Zero runtime byte footprint.'
    },
    {
      lineNum: 10,
      code: "// 2. SemVer Parsing Engine",
      category: 'function',
      summary: 'Header comment for SemVer parser',
      deepDive: 'Mathematical breakdown of version strings into MAJOR, MINOR, and PATCH numbers.',
      runtimeEffect: 'Comments stripped.'
    },
    {
      lineNum: 11,
      code: "export function parseSemVer(versionString: string) {",
      category: 'function',
      summary: 'Declare pure function parseSemVer',
      deepDive: 'Splits raw version strings (e.g. "^18.3.1") into prefix and numeric components.',
      runtimeEffect: 'Pure algorithmic utility function.'
    },
    {
      lineNum: 12,
      code: "  const prefix = versionString.startsWith('^') ? '^' : versionString.startsWith('~') ? '~' : '';",
      category: 'function',
      summary: 'Extract SemVer range operator (^, ~, or exact)',
      deepDive: 'Detects whether the package permits minor or patch auto-updates.',
      runtimeEffect: 'Calculates version prefix.'
    },
    {
      lineNum: 13,
      code: "  const clean = versionString.replace(/^[\\^~]/, '');",
      category: 'function',
      summary: 'Strip prefix symbol using Regex',
      deepDive: 'Removes the non-numeric prefix characters so numbers can be parsed cleanly.',
      runtimeEffect: 'Produces pure "18.3.1" numeric string.'
    },
    {
      lineNum: 14,
      code: "  const [major, minor, patch] = clean.split('.').map(Number);",
      category: 'function',
      summary: 'Destructure major, minor, and patch into numbers',
      deepDive: 'Converts "18", "3", and "1" into numeric types using Array.map(Number).',
      runtimeEffect: 'Prepares numeric version components.'
    },
    {
      lineNum: 15,
      code: "  return { major, minor, patch, prefix };",
      category: 'function',
      summary: 'Return structured SemVer object',
      deepDive: 'Outputs typed version object for calculation and validation.',
      runtimeEffect: 'Returns parsed SemVer payload.'
    },
    {
      lineNum: 16,
      code: "}",
      category: 'function',
      summary: 'Close parseSemVer function',
      deepDive: 'Function block complete.',
      runtimeEffect: 'Function registered on scope.'
    },
    {
      lineNum: 17,
      code: "// 3. Manifest Definition for Workshop Application",
      category: 'manifest',
      summary: 'Header comment for workshop manifest',
      deepDive: 'Matches the exact package.json powering this running SJBIT workspace.',
      runtimeEffect: 'Comments stripped.'
    },
    {
      lineNum: 18,
      code: "export const sampleManifest: DependencyManifest = {",
      category: 'manifest',
      summary: 'Instantiate sampleManifest conforming to DependencyManifest',
      deepDive: 'Type-checked object representing project dependencies.',
      runtimeEffect: 'Object instantiated in memory.'
    },
    {
      lineNum: 19,
      code: '  name: "sjbit-advanced-frontend-day1",',
      category: 'manifest',
      summary: 'Workshop project name',
      deepDive: 'Official package namespace for the 5-day frontend intensive training.',
      runtimeEffect: 'Project name attribute.'
    },
    {
      lineNum: 20,
      code: '  version: "1.0.0",',
      category: 'manifest',
      summary: 'Initial stable production release version',
      deepDive: '1.0.0 signifies the first stable, tested workshop release.',
      runtimeEffect: 'Version attribute.'
    },
    {
      lineNum: 21,
      code: '  scripts: {',
      category: 'scripts',
      summary: 'Scripts block declaration',
      deepDive: 'Executes node_modules/.bin binaries directly from CLI.',
      runtimeEffect: 'Lifecycle execution mapping.'
    },
    {
      lineNum: 22,
      code: '    "dev": "vite --open",',
      category: 'scripts',
      summary: 'Development server script with hot module replacement',
      deepDive: 'Spins up the ultra-fast Vite dev server on port 5171 with instant HMR.',
      runtimeEffect: 'Boots local developer dev server.'
    },
    {
      lineNum: 23,
      code: '    "build": "tsc && vite build",',
      category: 'scripts',
      summary: 'Production build script with strict TypeScript check',
      deepDive: 'Runs tsc first to block broken builds on type errors, then produces minified dist/ assets.',
      runtimeEffect: 'Produces optimized production bundle.'
    },
    {
      lineNum: 24,
      code: '  },',
      category: 'scripts',
      summary: 'Close scripts dictionary',
      deepDive: 'Scripts definition complete.',
      runtimeEffect: 'Scripts locked.'
    },
    {
      lineNum: 25,
      code: '  dependencies: { "react": "^18.3.1", "react-dom": "^18.3.1" },',
      category: 'dependencies',
      summary: 'Production dependencies powering Modules 1-5 Student Portals',
      deepDive: '^18.3.1 locks React to major version 18 while allowing backwards-compatible updates.',
      runtimeEffect: 'Included in browser download.'
    },
    {
      lineNum: 26,
      code: '  devDependencies: { "typescript": "^5.5.3", "vite": "^5.4.2" }',
      category: 'devDependencies',
      summary: 'Build compilers and toolchains',
      deepDive: 'Excluded from production bundle, ensuring zero extra bytes for end users.',
      runtimeEffect: 'Zero client bundle size overhead.'
    },
    {
      lineNum: 27,
      code: '};',
      category: 'manifest',
      summary: 'Close sampleManifest definition',
      deepDive: 'Manifest object complete.',
      runtimeEffect: 'Exported manifest object.'
    },
    {
      lineNum: 28,
      code: "console.log('Manifest:', sampleManifest.name);",
      category: 'manifest',
      summary: 'Log manifest status to console',
      deepDive: 'Verification output for developer tools.',
      runtimeEffect: 'Outputs confirmation in browser console.'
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
              Day 1 &bull; Module 06 Interactive Code Lab
            </span>
            <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; package.json &amp; SemVer Diagnostics</span>
          </div>
          <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>
            Package Manifest &amp; SemVer: Line-by-Line Code Inspector
          </h2>
          <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
            Click each line on the left to inspect package resolution rules, SemVer operators, and script pipelines.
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
              📁 src/package_management_demo.ts (28 Lines)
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
                      : line.code.includes('export') || line.code.includes('function')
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
                npm Engine Verified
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
          <SemverDependencyInspector />

          {/* Module 6 Mastery Milestone */}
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
                Module 06 Code Lab Mastery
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
                &larr; Back to Module 06 Concept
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
                Next Module (Module 07) &rarr;
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
