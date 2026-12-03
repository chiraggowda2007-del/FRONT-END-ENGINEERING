import React, { useState } from 'react';
import { ProjectScaffoldVisualizer } from './ProjectScaffoldVisualizer';

interface Day1Module9CodeWalkthroughProps {
  onPrev: () => void;
  onNextModule: () => void;
}

interface CodeLineExplanation {
  lineNum: number;
  code: string;
  category: 'bootstrap' | 'interface' | 'component' | 'config' | 'strict';
  summary: string;
  deepDive: string;
  runtimeEffect: string;
}

export const Day1Module9CodeWalkthrough: React.FC<Day1Module9CodeWalkthroughProps> = ({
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
// Day 1 — Module 09: React + TypeScript Project Scaffolding From Scratch
// Complete Scaffolding: main.tsx + WelcomeCard.tsx + typed contracts
// ============================================================================

import React from 'react';
import ReactDOM from 'react-dom/client';

// 1. Typed Props Contract
export interface WelcomeCardProps {
  collegeName: string;
  courseTitle: string;
  trainerName: string;
  currentDay: number;
}

// 2. Functional Component with Typed Props
export const WelcomeCard: React.FC<WelcomeCardProps> = ({
  collegeName,
  courseTitle,
  trainerName,
  currentDay
}) => {
  return (
    <div style={{ padding: '20px', background: '#0f172a', color: '#fff', borderRadius: '12px' }}>
      <h2>{collegeName}</h2>
      <p>{courseTitle} • Day {currentDay}</p>
      <small>Trainer: {trainerName}</small>
    </div>
  );
};

// 3. Root Bootstrap: Mounting React 18 Concurrent Fiber Tree
const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <WelcomeCard
        collegeName="SJB Institute of Technology"
        courseTitle="Frontend Engineering (React + TS)"
        trainerName="ParvaM Lead Trainer"
        currentDay={1}
      />
    </React.StrictMode>
  );
}
`;

  // Line-by-line detailed explanation dictionary
  const codeLines: CodeLineExplanation[] = [
    {
      lineNum: 1,
      code: "// Day 1 - Module 09: React + TypeScript Project Scaffolding",
      category: 'bootstrap',
      summary: 'Header comment introducing the project architecture and boot sequence',
      deepDive: 'Covers Vite entry flow: index.html -> main.tsx -> ReactDOM.createRoot() -> React.StrictMode -> App tree.',
      runtimeEffect: 'Comments stripped during build.'
    },
    {
      lineNum: 2,
      code: "import React from 'react';",
      category: 'bootstrap',
      summary: 'Import the core React library',
      deepDive: 'Provides React core primitives, JSX element factory, StrictMode, and hook lifecycles.',
      runtimeEffect: 'Imported as ESM module.'
    },
    {
      lineNum: 3,
      code: "import ReactDOM from 'react-dom/client';",
      category: 'bootstrap',
      summary: 'Import ReactDOM client from the React 18 client subpath',
      deepDive: 'Notice the /client subpath! React 18 moved createRoot and hydrateRoot here to separate browser DOM roots from legacy renderers.',
      runtimeEffect: 'Exposes createRoot and hydrateRoot APIs.'
    },
    {
      lineNum: 4,
      code: "// 1. Strongly Typed Component Props Contract",
      category: 'interface',
      summary: 'Comment marking the props interface definition',
      deepDive: 'TypeScript enforces structural typing contracts on all React component props.',
      runtimeEffect: 'Comments stripped.'
    },
    {
      lineNum: 5,
      code: "export interface WelcomeCardProps {",
      category: 'interface',
      summary: 'Declare WelcomeCardProps interface contract',
      deepDive: 'Explicitly defines what inputs the WelcomeCard requires to render safely.',
      runtimeEffect: 'Compiler type registration; zero runtime overhead.'
    },
    {
      lineNum: 6,
      code: "  collegeName: string;",
      category: 'interface',
      summary: 'Mandatory string prop for institutional name',
      deepDive: 'Prevents passing numbers, undefined, or missing college attributes at compile time.',
      runtimeEffect: 'Static type checking.'
    },
    {
      lineNum: 7,
      code: "  courseTitle: string;",
      category: 'interface',
      summary: 'Mandatory string prop for curriculum subject',
      deepDive: 'Ensures course title matches expected frontend syllabus naming.',
      runtimeEffect: 'Static type checking.'
    },
    {
      lineNum: 8,
      code: "  trainerName: string;",
      category: 'interface',
      summary: 'Lead trainer credit string',
      deepDive: 'Tracks faculty instructor attribution.',
      runtimeEffect: 'Static type checking.'
    },
    {
      lineNum: 9,
      code: "  currentDay: number;",
      category: 'interface',
      summary: 'Active day index (1-5)',
      deepDive: 'Enforces numeric type so arithmetic and progression displays operate without runtime type coercion bugs.',
      runtimeEffect: 'Static type checking.'
    },
    {
      lineNum: 10,
      code: "}",
      category: 'interface',
      summary: 'Close interface contract',
      deepDive: 'Completes WelcomeCardProps declaration.',
      runtimeEffect: 'Zero runtime byte size.'
    },
    {
      lineNum: 11,
      code: "// 2. Functional Component with Typed Props",
      category: 'component',
      summary: 'Header for functional component declaration',
      deepDive: 'Modern React uses functional components with hooks over class components.',
      runtimeEffect: 'Comments stripped.'
    },
    {
      lineNum: 12,
      code: "export const WelcomeCard: React.FC<WelcomeCardProps> = ({",
      category: 'component',
      summary: 'Define WelcomeCard typed with React.FC generic',
      deepDive: 'React.FC<P> binds props type P and gives TypeScript autocomplete for children and component signature.',
      runtimeEffect: 'Creates JavaScript function object in memory.'
    },
    {
      lineNum: 13,
      code: "  collegeName,",
      category: 'component',
      summary: 'Destructure collegeName from props argument',
      deepDive: 'ES6 object destructuring extracts properties directly into local function scope.',
      runtimeEffect: 'Local variable assignment.'
    },
    {
      lineNum: 14,
      code: "  courseTitle,",
      category: 'component',
      summary: 'Destructure courseTitle',
      deepDive: 'Enables clean JSX access without repeating props.courseTitle.',
      runtimeEffect: 'Local variable assignment.'
    },
    {
      lineNum: 15,
      code: "  trainerName,",
      category: 'component',
      summary: 'Destructure trainerName',
      deepDive: 'Provides trainer name in render context.',
      runtimeEffect: 'Local variable assignment.'
    },
    {
      lineNum: 16,
      code: "  currentDay",
      category: 'component',
      summary: 'Destructure currentDay',
      deepDive: 'Provides day number in render context.',
      runtimeEffect: 'Local variable assignment.'
    },
    {
      lineNum: 17,
      code: "}) => {",
      category: 'component',
      summary: 'Component function body begins',
      deepDive: 'Executed on every render cycle triggered by parent state or prop updates.',
      runtimeEffect: 'Stack frame initialized.'
    },
    {
      lineNum: 18,
      code: "  return (",
      category: 'component',
      summary: 'Return JSX Virtual DOM descriptor',
      deepDive: 'React converts this JSX into React.createElement calls or compiled jsx() runtime instructions.',
      runtimeEffect: 'Virtual DOM node created.'
    },
    {
      lineNum: 19,
      code: '    <div style={{ padding: "20px", background: "#0f172a", color: "#fff" }}>',
      category: 'component',
      summary: 'Outer styled container element',
      deepDive: 'Inline React styles use camelCase properties and accept JavaScript objects.',
      runtimeEffect: 'HTMLDivElement virtual node created.'
    },
    {
      lineNum: 20,
      code: "      <h2>{collegeName}</h2>",
      category: 'component',
      summary: 'Render college name heading',
      deepDive: 'JSX expression curly braces {} evaluate and interpolate the string safely against XSS injection.',
      runtimeEffect: 'Text node with institutional branding.'
    },
    {
      lineNum: 21,
      code: "      <p>{courseTitle} • Day {currentDay}</p>",
      category: 'component',
      summary: 'Display course title and milestone day number',
      deepDive: 'Combines dynamic string and numeric variables with static bullet separator.',
      runtimeEffect: 'Paragraph text node rendered.'
    },
    {
      lineNum: 22,
      code: "      <small>Trainer: {trainerName}</small>",
      category: 'component',
      summary: 'Display lead trainer credit',
      deepDive: 'Renders semantic small tag for faculty metadata.',
      runtimeEffect: 'Small element inserted.'
    },
    {
      lineNum: 23,
      code: "    </div>",
      category: 'component',
      summary: 'Close container element',
      deepDive: 'Closes outer wrapper div.',
      runtimeEffect: 'Virtual DOM element closed.'
    },
    {
      lineNum: 24,
      code: "  );",
      category: 'component',
      summary: 'End JSX return statement',
      deepDive: 'Completes component render tree description.',
      runtimeEffect: 'Returns VNode tree.'
    },
    {
      lineNum: 25,
      code: "};",
      category: 'component',
      summary: 'Close component function definition',
      deepDive: 'Exported for use across the application.',
      runtimeEffect: 'Component exported.'
    },
    {
      lineNum: 26,
      code: "const rootElement = document.getElementById('root');",
      category: 'bootstrap',
      summary: 'Query DOM for the #root mounting container from index.html',
      deepDive: 'Finds the single static HTML div that serves as the host anchor for our entire React application.',
      runtimeEffect: 'Browser document.getElementById() returns HTMLElement | null.'
    },
    {
      lineNum: 27,
      code: "if (rootElement) {",
      category: 'bootstrap',
      summary: 'TypeScript null-check guard for DOM node existence',
      deepDive: 'Guarantees rootElement is not null before passing to createRoot, preventing unhandled runtime crashes.',
      runtimeEffect: 'Conditional branch check.'
    },
    {
      lineNum: 28,
      code: "  const root = ReactDOM.createRoot(rootElement);",
      category: 'bootstrap',
      summary: 'Initialize React 18 Concurrent Fiber Root',
      deepDive: 'Creates a Concurrent Root object that manages concurrent rendering, transitions, and automatic batching.',
      runtimeEffect: 'React 18 Fiber Root instance created.'
    },
    {
      lineNum: 29,
      code: "  root.render(",
      category: 'bootstrap',
      summary: 'Call root.render() to mount React tree into DOM',
      deepDive: 'Triggers the initial reconciliation phase and creates the actual browser DOM elements inside #root.',
      runtimeEffect: 'First Contentful Paint triggered.'
    },
    {
      lineNum: 30,
      code: "    <React.StrictMode>",
      category: 'strict',
      summary: 'Wrap top-level application in React.StrictMode',
      deepDive: 'Development-only wrapper that runs render cycles twice to detect unintended side-effects and legacy API usage.',
      runtimeEffect: 'Activates double-invocation in dev mode; zero production impact.'
    },
    {
      lineNum: 31,
      code: "      <WelcomeCard",
      category: 'component',
      summary: 'Instantiate WelcomeCard with props',
      deepDive: 'Invokes component with props contract strictly verified by TypeScript compiler.',
      runtimeEffect: 'WelcomeCard VNode created.'
    },
    {
      lineNum: 32,
      code: '        collegeName="SJB Institute of Technology"',
      category: 'component',
      summary: 'Pass college name string prop',
      deepDive: 'Supplies string value adhering to WelcomeCardProps contract.',
      runtimeEffect: 'Passed as prop.'
    },
    {
      lineNum: 33,
      code: '        courseTitle="Frontend Engineering (React + TS)"',
      category: 'component',
      summary: 'Pass course title prop',
      deepDive: 'Supplies course title prop.',
      runtimeEffect: 'Passed as prop.'
    },
    {
      lineNum: 34,
      code: '        trainerName="ParvaM Lead Trainer"',
      category: 'component',
      summary: 'Pass trainer name prop',
      deepDive: 'Supplies faculty trainer credit prop.',
      runtimeEffect: 'Passed as prop.'
    },
    {
      lineNum: 35,
      code: "        currentDay={1}",
      category: 'component',
      summary: 'Pass active day number prop',
      deepDive: 'Supplies currentDay as a number literal in curly braces.',
      runtimeEffect: 'Passed as prop.'
    },
    {
      lineNum: 36,
      code: "      />",
      category: 'component',
      summary: 'Close self-closing WelcomeCard tag',
      deepDive: 'Self-closing JSX syntax when children are not required.',
      runtimeEffect: 'VNode closed.'
    },
    {
      lineNum: 37,
      code: "    </React.StrictMode>",
      category: 'strict',
      summary: 'Close React.StrictMode wrapper',
      deepDive: 'Encloses root child in strict boundary.',
      runtimeEffect: 'StrictMode boundary closed.'
    },
    {
      lineNum: 38,
      code: "  );",
      category: 'bootstrap',
      summary: 'Close root.render invocation',
      deepDive: 'Completes application bootstrap render command.',
      runtimeEffect: 'Render cycle dispatched.'
    },
    {
      lineNum: 39,
      code: "}",
      category: 'bootstrap',
      summary: 'Close if guard block',
      deepDive: 'End of main.tsx bootstrap script.',
      runtimeEffect: 'Bootstrap complete.'
    }
  ];

  const handleSelectLine = (lineNum: number) => {
    setActiveLine(lineNum);
    const updated = new Set(visitedLines);
    updated.add(lineNum);
    setVisitedLines(updated);
    if (updated.size >= 12) {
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
    bootstrap: { bg: '#e0f2fe', text: '#0369a1', border: '#7dd3fc' },
    interface: { bg: '#fef3c7', text: '#b45309', border: '#fcd34d' },
    component: { bg: '#ede9fe', text: '#6d28d9', border: '#c4b5fd' },
    config: { bg: '#dcfce7', text: '#15803d', border: '#86efac' },
    strict: { bg: '#fee2e2', text: '#b91c1c', border: '#fca5a5' }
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
      {/* Header bar */}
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
            Day 1 • Module 09 Code Lab
          </span>
          <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '4px 0 0 0' }}>
            Interactive Line-by-Line Inspector: app_scaffold.tsx & main.tsx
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
              backgroundColor: '#f69322',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '12px',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(246, 147, 34, 0.3)'
            }}
          >
            Proceed to Module 10 (Capstone) →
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
                  src/main.tsx & src/components/WelcomeCard.tsx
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
          <ProjectScaffoldVisualizer />

          {/* Module 9 Progress Checklist */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            border: '1px solid #e2e8f0',
            padding: '20px',
            boxShadow: '0 4px 14px rgba(0,0,0,0.03)'
          }}>
            <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>🎯</span> Module 09 Mastery Milestones
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: visitedLines.has(3) ? '#16a34a' : '#64748b' }}>
                <span>{visitedLines.has(3) ? '✓' : '○'}</span>
                <span>Understood <code>ReactDOM.createRoot</code> concurrent fiber root initialization</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: visitedLines.has(5) ? '#16a34a' : '#64748b' }}>
                <span>{visitedLines.has(5) ? '✓' : '○'}</span>
                <span>Defined strict TypeScript interface contract for component props (<code>WelcomeCardProps</code>)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: visitedLines.has(30) ? '#16a34a' : '#64748b' }}>
                <span>{visitedLines.has(30) ? '✓' : '○'}</span>
                <span>Configured <code>React.StrictMode</code> development safeguard wrapper</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: visitedLines.size >= 12 ? '#16a34a' : '#64748b' }}>
                <span>{visitedLines.size >= 12 ? '✓' : '○'}</span>
                <span>Inspected complete boot pipeline from <code>index.html</code> to First Contentful Paint</span>
              </div>
            </div>

            {isCompleted && (
              <div style={{
                marginTop: '14px',
                padding: '10px 14px',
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
                <span>🏆</span>
                <span>Outstanding! You have mastered Day 1 Module 09 scaffolding and typed props. Ready for Module 10 Capstone!</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
