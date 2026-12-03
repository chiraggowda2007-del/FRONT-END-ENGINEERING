import React, { useState } from 'react';
import { Day1CapstonePublisher } from './Day1CapstonePublisher';

interface Day1Module10CodeWalkthroughProps {
  onPrev: () => void;
  onNextModule: () => void;
}

interface CodeLineExplanation {
  lineNum: number;
  code: string;
  category: 'contract' | 'build' | 'git' | 'verify' | 'publish';
  summary: string;
  deepDive: string;
  runtimeEffect: string;
}

export const Day1Module10CodeWalkthrough: React.FC<Day1Module10CodeWalkthroughProps> = ({
  onPrev,
  onNextModule
}) => {
  // Walkthrough viewer state
  const [activeLine, setActiveLine] = useState<number>(3);
  const [visitedLines, setVisitedLines] = useState<Set<number>>(new Set([1, 2, 3]));
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const standaloneSourceCode = `// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 10: Hands-on Capstone: Building & Publishing to GitHub
// Full Production Deployment Protocol & Code Defense Rubric
// ============================================================================

export interface DeploymentChecklist {
  step: number;
  command: string;
  purpose: string;
  verified: boolean;
}

export const publishingSteps: DeploymentChecklist[] = [
  { step: 1, command: 'npm.cmd install', purpose: 'Install validated dependencies & lockfile', verified: true },
  { step: 2, command: 'tsc --noEmit', purpose: 'Strict TypeScript static type validation', verified: true },
  { step: 3, command: 'npm.cmd run build', purpose: 'Type-check and produce production bundle in /dist', verified: true },
  { step: 4, command: 'git init', purpose: 'Initialize version control repository', verified: true },
  { step: 5, command: 'git add .', purpose: 'Stage all tracked files (ignoring node_modules and .env)', verified: true },
  { step: 6, command: 'git commit -m "feat: initial Day 1 React+TS foundation"', purpose: 'Create baseline commit', verified: true },
  { step: 7, command: 'git branch -M main', purpose: 'Set primary deployment branch', verified: true },
  { step: 8, command: 'git remote add origin <github-repo-url>', purpose: 'Connect to remote GitHub repository', verified: true },
  { step: 9, command: 'git push -u origin main', purpose: 'Publish project to remote origin', verified: true }
];

console.log('--- SJBIT Day 1 Capstone Deployment Protocol ---');
publishingSteps.forEach(s => console.log(\`Step \${s.step}: \${s.command} (\${s.purpose})\`));
`;

  // Line-by-line detailed explanation dictionary
  const codeLines: CodeLineExplanation[] = [
    {
      lineNum: 1,
      code: "// Day 1 - Module 10: Capstone Publishing Protocol",
      category: 'contract',
      summary: 'Header comment introducing the production deployment protocol',
      deepDive: 'Covers build verification, static bundling, clean Git hygiene, and cloud repository publishing.',
      runtimeEffect: 'Comments stripped during build.'
    },
    {
      lineNum: 2,
      code: "// 1. Deployment Step Contract Definition",
      category: 'contract',
      summary: 'Comment for structural interface declaration',
      deepDive: 'Provides type safety for automated CI/CD release scripts and checklists.',
      runtimeEffect: 'Comments stripped.'
    },
    {
      lineNum: 3,
      code: "export interface DeploymentChecklist {",
      category: 'contract',
      summary: 'Declare DeploymentChecklist interface contract',
      deepDive: 'Enforces that every deployment milestone has a sequential step number, shell command, purpose string, and boolean verification state.',
      runtimeEffect: 'Compiler type registration; zero runtime overhead.'
    },
    {
      lineNum: 4,
      code: "  step: number;",
      category: 'contract',
      summary: 'Sequential milestone step index (1-9)',
      deepDive: 'Ensures execution order is strictly numbered for automated pipeline execution.',
      runtimeEffect: 'Type validation.'
    },
    {
      lineNum: 5,
      code: "  command: string;",
      category: 'contract',
      summary: 'The exact CLI command string to execute',
      deepDive: 'Tracks terminal execution string (e.g., "npm run build", "git push -u origin main").',
      runtimeEffect: 'Type validation.'
    },
    {
      lineNum: 6,
      code: "  purpose: string;",
      category: 'contract',
      summary: 'Architectural reason for the command',
      deepDive: 'Documents the engineering rationale for peer code reviews and audit trails.',
      runtimeEffect: 'Type validation.'
    },
    {
      lineNum: 7,
      code: "  verified: boolean;",
      category: 'contract',
      summary: 'Boolean pass/fail state for the milestone',
      deepDive: 'Allows tracking whether the step passed execution checks successfully.',
      runtimeEffect: 'Type validation.'
    },
    {
      lineNum: 8,
      code: "}",
      category: 'contract',
      summary: 'Close DeploymentChecklist interface',
      deepDive: 'Completes interface contract definition.',
      runtimeEffect: 'Zero runtime byte size.'
    },
    {
      lineNum: 9,
      code: "// 2. Sequential Enterprise Deployment Steps",
      category: 'publish',
      summary: 'Header for publishing steps array',
      deepDive: 'An immutable array of deployment step objects strictly typed against DeploymentChecklist.',
      runtimeEffect: 'Comments stripped.'
    },
    {
      lineNum: 10,
      code: "export const publishingSteps: DeploymentChecklist[] = [",
      category: 'publish',
      summary: 'Declare strongly-typed publishingSteps array',
      deepDive: 'TypeScript verifies each entry satisfies all 4 required fields of DeploymentChecklist.',
      runtimeEffect: 'Array allocated in memory.'
    },
    {
      lineNum: 11,
      code: "  { step: 1, command: 'npm.cmd install', purpose: 'Install validated dependencies', verified: true },",
      category: 'build',
      summary: 'Step 1: Install verified dependencies',
      deepDive: 'Reads package.json and package-lock.json to produce reproducible node_modules directory.',
      runtimeEffect: 'Node dependency tree resolved.'
    },
    {
      lineNum: 12,
      code: "  { step: 2, command: 'tsc --noEmit', purpose: 'Strict TypeScript static type validation', verified: true },",
      category: 'build',
      summary: 'Step 2: TypeScript static type check',
      deepDive: 'Runs the TypeScript compiler with --noEmit. Any type error halts the pipeline immediately.',
      runtimeEffect: 'Static AST type-check; no files written.'
    },
    {
      lineNum: 13,
      code: "  { step: 3, command: 'npm.cmd run build', purpose: 'Type-check and produce production bundle in /dist', verified: true },",
      category: 'build',
      summary: 'Step 3: Vite production build',
      deepDive: 'Invokes Rollup to tree-shake unused code, bundle chunks, and output optimized static files to /dist.',
      runtimeEffect: 'Compiles /dist/index.html, JS, and CSS.'
    },
    {
      lineNum: 14,
      code: "  { step: 4, command: 'git init', purpose: 'Initialize version control repository', verified: true },",
      category: 'git',
      summary: 'Step 4: Initialize Git repository',
      deepDive: 'Creates hidden .git/ folder to track object database, commit history, and branches locally.',
      runtimeEffect: 'Initializes Git repository.'
    },
    {
      lineNum: 15,
      code: "  { step: 5, command: 'git add .', purpose: 'Stage all tracked files (ignoring node_modules and .env)', verified: true },",
      category: 'git',
      summary: 'Step 5: Stage files to index',
      deepDive: 'Stages all non-ignored source files. .gitignore guarantees node_modules and .env are never staged.',
      runtimeEffect: 'Git staging index updated.'
    },
    {
      lineNum: 16,
      code: '  { step: 6, command: \'git commit -m "feat: initial Day 1 React+TS foundation"\', purpose: \'Create baseline commit\', verified: true },',
      category: 'git',
      summary: 'Step 6: Atomic conventional commit',
      deepDive: 'Creates permanent cryptographic snapshot of our 9 modules with conventional commit message.',
      runtimeEffect: 'Git commit object created with SHA hash.'
    },
    {
      lineNum: 17,
      code: "  { step: 7, command: 'git branch -M main', purpose: 'Set primary deployment branch', verified: true },",
      category: 'git',
      summary: 'Step 7: Rename default branch to main',
      deepDive: 'Adheres to modern Git standards by using main as the canonical default branch name.',
      runtimeEffect: 'Branch reference updated.'
    },
    {
      lineNum: 18,
      code: "  { step: 8, command: 'git remote add origin <github-repo-url>', purpose: 'Connect to remote GitHub repository', verified: true },",
      category: 'publish',
      summary: 'Step 8: Configure remote cloud origin',
      deepDive: 'Associates alias "origin" with remote GitHub repository URL.',
      runtimeEffect: 'Git config remote.origin added.'
    },
    {
      lineNum: 19,
      code: "  { step: 9, command: 'git push -u origin main', purpose: 'Publish project to remote origin', verified: true }",
      category: 'publish',
      summary: 'Step 9: Push commits and set upstream',
      deepDive: 'Uploads commits and branches to GitHub cloud. -u flag sets upstream tracking for future git push/pull.',
      runtimeEffect: 'Network push to GitHub cloud.'
    },
    {
      lineNum: 20,
      code: "];",
      category: 'publish',
      summary: 'Close publishingSteps array',
      deepDive: 'Completes definition of deployment pipeline protocol.',
      runtimeEffect: 'Array immutable in memory.'
    },
    {
      lineNum: 21,
      code: "console.log('--- SJBIT Day 1 Capstone Deployment Protocol ---');",
      category: 'verify',
      summary: 'Log header to developer console',
      deepDive: 'Prints audit header indicating capstone verification.',
      runtimeEffect: 'Outputs message to console.'
    },
    {
      lineNum: 22,
      code: "publishingSteps.forEach(s => console.log(`Step ${s.step}: ${s.command} (${s.purpose})`));",
      category: 'verify',
      summary: 'Iterate and log each step in deployment protocol',
      deepDive: 'Validates that all 9 steps execute in strict linear sequence.',
      runtimeEffect: 'Logs formatted deployment pipeline to console.'
    }
  ];

  const handleSelectLine = (lineNum: number) => {
    setActiveLine(lineNum);
    const updated = new Set(visitedLines);
    updated.add(lineNum);
    setVisitedLines(updated);
    if (updated.size >= 10) {
      setIsCompleted(true);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(standaloneSourceCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const activeLineData = codeLines.find(l => l.lineNum === activeLine) || codeLines[0];

  const categoryColors: Record<CodeLineExplanation['category'], { bg: string; text: string; border: string }> = {
    contract: { bg: '#e0f2fe', text: '#0369a1', border: '#7dd3fc' },
    build: { bg: '#fef3c7', text: '#b45309', border: '#fcd34d' },
    git: { bg: '#ede9fe', text: '#6d28d9', border: '#c4b5fd' },
    publish: { bg: '#dcfce7', text: '#15803d', border: '#86efac' },
    verify: { bg: '#fee2e2', text: '#b91c1c', border: '#fca5a5' }
  };

  return (
    <div style={{
      fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      padding: '24px 32px',
      backgroundColor: '#f8fafc',
      minHeight: '100vh',
      width: '100%',
      boxSizing: 'border-box'
    }}>
      {/* Header Bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        backgroundColor: '#ffffff',
        padding: '16px 24px',
        borderRadius: '12px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        <div>
          <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Day 1 • Module 10 Code Lab
          </span>
          <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '4px 0 0 0' }}>
            Interactive Line-by-Line Inspector: publish_checklist.ts
          </h2>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={handleCopyCode}
            style={{
              padding: '8px 16px',
              backgroundColor: copied ? '#10b981' : '#ffffff',
              color: copied ? '#ffffff' : '#0f172a',
              border: '1px solid ' + (copied ? '#10b981' : '#cbd5e1'),
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '12px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            {copied ? '✓ Code Copied!' : '📋 Copy Standalone Code'}
          </button>
          <button
            onClick={onPrev}
            style={{
              padding: '8px 16px',
              backgroundColor: '#f1f5f9',
              color: '#334155',
              border: '1px solid #cbd5e1',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '12px',
              cursor: 'pointer'
            }}
          >
            ← Back to Concept
          </button>
          <button
            onClick={onNextModule}
            style={{
              padding: '8px 18px',
              backgroundColor: '#16a34a',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '12px',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(22, 163, 74, 0.3)'
            }}
          >
            Graduate Day 1 Foundation 🎓
          </button>
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(480px, 1.15fr) minmax(460px, 1fr)',
        gap: '24px',
        alignItems: 'start',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        {/* LEFT COLUMN: Line Inspector */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Code Viewer Box */}
          <div style={{
            backgroundColor: '#0f172a',
            borderRadius: '14px',
            border: '1px solid #1e293b',
            overflow: 'hidden',
            boxShadow: '0 8px 24px rgba(0,0,0,0.1)'
          }}>
            {/* Window title bar */}
            <div style={{
              backgroundColor: '#1e293b',
              padding: '10px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid #334155'
            }}>
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ef4444', display: 'inline-block' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#f59e0b', display: 'inline-block' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10b981', display: 'inline-block' }} />
                <span style={{ fontSize: '12px', color: '#94a3b8', marginLeft: '10px', fontFamily: 'monospace' }}>
                  src/publish_checklist.ts
                </span>
              </div>
              <span style={{ fontSize: '11px', color: '#38bdf8', fontWeight: 600 }}>
                {visitedLines.size} / {codeLines.length} Lines Explored
              </span>
            </div>

            {/* Code Lines List */}
            <div style={{
              maxHeight: '420px',
              overflowY: 'auto',
              padding: '8px 0',
              fontFamily: 'Fira Code, Consolas, Monaco, monospace',
              fontSize: '12px',
              lineHeight: 1.6
            }}>
              {codeLines.map(line => {
                const isActive = line.lineNum === activeLine;
                const isVisited = visitedLines.has(line.lineNum);
                const colorConfig = categoryColors[line.category];

                return (
                  <div
                    key={line.lineNum}
                    onClick={() => handleSelectLine(line.lineNum)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '3px 12px',
                      cursor: 'pointer',
                      backgroundColor: isActive ? 'rgba(56, 189, 248, 0.15)' : 'transparent',
                      borderLeft: isActive ? '3px solid #38bdf8' : '3px solid transparent',
                      transition: 'background-color 0.15s ease'
                    }}
                  >
                    {/* Line number */}
                    <span style={{
                      width: '32px',
                      color: isActive ? '#38bdf8' : isVisited ? '#64748b' : '#334155',
                      fontSize: '11px',
                      textAlign: 'right',
                      marginRight: '14px',
                      userSelect: 'none'
                    }}>
                      {line.lineNum}
                    </span>

                    {/* Code string */}
                    <span style={{
                      flex: 1,
                      color: isActive ? '#ffffff' : isVisited ? '#e2e8f0' : '#94a3b8',
                      fontWeight: isActive ? 600 : 400,
                      whiteSpace: 'pre'
                    }}>
                      {line.code}
                    </span>

                    {/* Category pill on active */}
                    {isActive && (
                      <span style={{
                        fontSize: '9px',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        backgroundColor: colorConfig.bg,
                        color: colorConfig.text,
                        fontWeight: 700,
                        marginLeft: '8px',
                        textTransform: 'uppercase'
                      }}>
                        {line.category}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Deep-Dive Card for active line */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            border: '1px solid #e2e8f0',
            padding: '20px',
            boxShadow: '0 4px 14px rgba(0,0,0,0.03)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{
                  backgroundColor: '#0f172a',
                  color: '#ffffff',
                  fontSize: '11px',
                  fontWeight: 800,
                  padding: '3px 8px',
                  borderRadius: '6px'
                }}>
                  Line {activeLineData.lineNum}
                </span>
                <span style={{
                  backgroundColor: categoryColors[activeLineData.category].bg,
                  color: categoryColors[activeLineData.category].text,
                  border: '1px solid ' + categoryColors[activeLineData.category].border,
                  fontSize: '10px',
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: '4px',
                  textTransform: 'uppercase'
                }}>
                  {activeLineData.category}
                </span>
              </div>
              <span style={{ fontSize: '11px', color: '#64748b' }}>
                Click any line in the editor to inspect
              </span>
            </div>

            <h4 style={{ margin: '0 0 8px 0', fontSize: '15px', fontWeight: 700, color: '#0f172a' }}>
              {activeLineData.summary}
            </h4>
            <p style={{ margin: '0 0 12px 0', fontSize: '13px', color: '#475569', lineHeight: 1.5 }}>
              {activeLineData.deepDive}
            </p>

            <div style={{
              backgroundColor: '#f1f5f9',
              padding: '10px 14px',
              borderRadius: '8px',
              fontSize: '12px',
              color: '#334155',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <span>⚡ <strong>Runtime / Compiler Effect:</strong></span>
              <span>{activeLineData.runtimeEffect}</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Live Interactive Component Sandbox */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Day1CapstonePublisher />

          {/* Module 10 Progress Checklist */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            border: '1px solid #e2e8f0',
            padding: '20px',
            boxShadow: '0 4px 14px rgba(0,0,0,0.03)'
          }}>
            <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>🎯</span> Module 10 Capstone Milestones
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: visitedLines.has(3) ? '#16a34a' : '#64748b' }}>
                <span>{visitedLines.has(3) ? '✓' : '○'}</span>
                <span>Defined strict <code>DeploymentChecklist</code> interface contract</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: visitedLines.has(12) ? '#16a34a' : '#64748b' }}>
                <span>{visitedLines.has(12) ? '✓' : '○'}</span>
                <span>Configured dual-stage static verification (<code>tsc --noEmit && vite build</code>)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: visitedLines.has(16) ? '#16a34a' : '#64748b' }}>
                <span>{visitedLines.has(16) ? '✓' : '○'}</span>
                <span>Applied Conventional Commits with clean <code>.gitignore</code> rules</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: visitedLines.size >= 10 ? '#16a34a' : '#64748b' }}>
                <span>{visitedLines.size >= 10 ? '✓' : '○'}</span>
                <span>Verified all 9 module milestones for Day 1 Capstone Defense</span>
              </div>
            </div>

            {isCompleted && (
              <div style={{
                marginTop: '14px',
                padding: '12px 16px',
                backgroundColor: '#dcfce7',
                borderRadius: '8px',
                border: '1px solid #86efac',
                fontSize: '12px',
                color: '#166534',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span style={{ fontSize: '20px' }}>🏆</span>
                <span>Congratulations! You have completed Day 1 (all 10 Modules) with production-grade engineering standards!</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
