import React, { useState } from 'react';

interface Day1Module1CodeWalkthroughProps {
  onPrev: () => void;
  onNextModule: () => void;
}

interface CodeLineExplanation {
  lineNum: number;
  code: string;
  category: 'import' | 'declaration' | 'state' | 'handler' | 'jsx' | 'export';
  summary: string;
  deepDive: string;
  runtimeEffect: string;
}

export const Day1Module1CodeWalkthrough: React.FC<Day1Module1CodeWalkthroughProps> = ({
  onPrev,
  onNextModule
}) => {
  // --------------------------------------------------------------------------
  // CODE WALKTHROUGH STATE
  // --------------------------------------------------------------------------
  const [activeLine, setActiveLine] = useState<number>(3);
  const [visitedLines, setVisitedLines] = useState<Set<number>>(new Set([1, 2, 3]));
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const standaloneSourceCode = `import React, { useState } from 'react';

// ============================================================================
// SJBIT Computer Science Engineering - Day 1 Module 1
// Modern Component Architecture & Isolated Reactive State
// Run this directly in your VS Code React app!
// ============================================================================
export function StudentAttendanceTracker() {
  // 1. Reactive state held in browser memory (zero full-page reload)
  const [attendance, setAttendance] = useState(1);
  const [status, setStatus] = useState('Present & Verified');

  // 2. Click handler that dispatches state delta to Virtual DOM
  const handleMarkPresent = () => {
    setAttendance(prev => prev + 1);
    setStatus('Present & Verified');
  };

  const handleToggleStatus = () => {
    setStatus(s => s.includes('Verified') ? 'Late Arrival (Flagged)' : 'Present & Verified');
  };

  // 3. JSX layout with built-in styling for instant VS Code preview
  return (
    <div style={{
      maxWidth: '420px',
      margin: '40px auto',
      padding: '24px',
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      border: '1px solid #cbd5e1',
      boxShadow: '0 4px 14px rgba(0,0,0,0.06)',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '12px', marginBottom: '14px' }}>
        <h3 style={{ margin: '0 0 2px 0', fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
          SJBIT Engineering Portal
        </h3>
        <div style={{ fontSize: '12px', color: '#64748b' }}>
          Department of Computer Science &bull; 3rd Sem B.E.
        </div>
      </div>

      <div style={{ marginBottom: '14px' }}>
        <div style={{ fontSize: '12px', color: '#64748b' }}>
          USN: <strong style={{ color: '#0f172a' }}>1JB22CS045</strong> &bull; Section A
        </div>
      </div>

      <div style={{
        backgroundColor: '#fff7ed',
        border: '1px solid #fed7aa',
        borderRadius: '10px',
        padding: '14px',
        marginBottom: '14px'
      }}>
        <div style={{ fontSize: '11px', color: '#ea580c', fontWeight: 800, textTransform: 'uppercase' }}>
          ATTENDANCE RECORDED (STATE)
        </div>
        <div style={{ fontSize: '28px', fontWeight: 800, color: '#f69322', margin: '4px 0' }}>
          {attendance} <span style={{ fontSize: '13px', color: '#475569', fontWeight: 600 }}>Class Sessions</span>
        </div>
        <div style={{ fontSize: '12px', color: status.includes('Verified') ? '#16a34a' : '#d97706', fontWeight: 600 }}>
          Status: {status}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          onClick={handleMarkPresent}
          style={{
            flex: 1,
            backgroundColor: '#f69322',
            color: '#ffffff',
            border: 'none',
            padding: '10px 16px',
            borderRadius: '8px',
            fontWeight: 800,
            fontSize: '13px',
            cursor: 'pointer'
          }}
        >
          + Mark Present (+1)
        </button>

        <button
          onClick={handleToggleStatus}
          style={{
            backgroundColor: '#ffffff',
            color: '#334155',
            border: '1px solid #cbd5e1',
            padding: '10px 14px',
            borderRadius: '8px',
            fontWeight: 700,
            fontSize: '12.5px',
            cursor: 'pointer'
          }}
        >
          Toggle Flag
        </button>
      </div>
    </div>
  );
}

export default StudentAttendanceTracker;
`;

  const handleCopyStandaloneCode = () => {
    navigator.clipboard.writeText(standaloneSourceCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // --------------------------------------------------------------------------
  // LIVE PREVIEW COMPONENT STATE (RIGHT SCREEN INTERACTION)
  // --------------------------------------------------------------------------
  const [studentName, setStudentName] = useState<string>('Aditya Rao');
  const [attendanceCount, setAttendanceCount] = useState<number>(1);
  const [statusMessage, setStatusMessage] = useState<string>('Present & Verified');
  const [renderCount, setRenderCount] = useState<number>(1);
  const [pulseField, setPulseField] = useState<'attendance' | 'status' | 'name' | null>(null);

  // --------------------------------------------------------------------------
  // LINE-BY-LINE EXPLANATION DATA
  // --------------------------------------------------------------------------
  const codeLines: CodeLineExplanation[] = [
    {
      lineNum: 1,
      code: "import React, { useState } from 'react';",
      category: 'import',
      summary: 'Imports the React library and the useState hook.',
      deepDive: 'The useState hook is a built-in function that lets functional components remember values across renders without writing class components.',
      runtimeEffect: 'Brings React core functions into the browser execution scope from node_modules.'
    },
    {
      lineNum: 2,
      code: "",
      category: 'declaration',
      summary: 'Empty separator line for code readability.',
      deepDive: 'Clean spacing separates module dependencies from component logic.',
      runtimeEffect: 'Ignored by the JavaScript engine at runtime.'
    },
    {
      lineNum: 3,
      code: "export function StudentAttendanceTracker() {",
      category: 'declaration',
      summary: 'Declares an exportable React functional component.',
      deepDive: 'A React component is a JavaScript function that takes inputs (props) and returns JSX to describe what the user should see.',
      runtimeEffect: 'Registers the component in the application module graph for reuse across the app.'
    },
    {
      lineNum: 4,
      code: "  // 1. Reactive state variables held in browser memory",
      category: 'state',
      summary: 'Inline code comment explaining local state storage.',
      deepDive: 'Comments guide fellow engineers on team codebases during collaborative development.',
      runtimeEffect: 'Stripped out during production Vite build minification.'
    },
    {
      lineNum: 5,
      code: "  const [attendance, setAttendance] = useState(1);",
      category: 'state',
      summary: 'Initializes the attendance count with a starting value of 1.',
      deepDive: 'attendance is the read-only state variable. setAttendance is the dispatcher function used to update it safely without mutating memory directly.',
      runtimeEffect: 'React allocates an internal memory cell inside the Virtual DOM fiber tree for this component instance.'
    },
    {
      lineNum: 6,
      code: "  const [status, setStatus] = useState('Present & Verified');",
      category: 'state',
      summary: 'Initializes a string state variable to track attendance verification.',
      deepDive: 'Components can hold multiple state hooks independently. Updating status does not erase or disturb attendance.',
      runtimeEffect: 'Stores string in memory; updates trigger an isolated re-render of this card only.'
    },
    {
      lineNum: 7,
      code: "",
      category: 'declaration',
      summary: 'Visual breathing room before event handlers.',
      deepDive: 'Keeps state declarations distinct from event handling functions.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 8,
      code: "  // 2. Event handler: dispatched when user clicks the button",
      category: 'handler',
      summary: 'Comment describing the user interaction callback.',
      deepDive: 'In React, user interactions trigger JavaScript event handlers that dispatch state updates.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 9,
      code: "  const handleMarkPresent = () => {",
      category: 'handler',
      summary: 'Defines an arrow function callback for the click event.',
      deepDive: 'Arrow functions preserve the surrounding scope and provide a clean, modern JavaScript syntax.',
      runtimeEffect: 'Creates the function reference in local scope during each render cycle.'
    },
    {
      lineNum: 10,
      code: "    setAttendance(prev => prev + 1);",
      category: 'handler',
      summary: 'Increments the attendance counter using a functional updater.',
      deepDive: 'Using prev => prev + 1 guarantees you always calculate the next value from the freshest state snapshot, avoiding race conditions.',
      runtimeEffect: 'Notifies React scheduler of a state change; triggers Virtual DOM reconciliation in <1ms without page reload!'
    },
    {
      lineNum: 11,
      code: "    setStatus('Present & Verified');",
      category: 'handler',
      summary: 'Updates the status string upon attendance confirmation.',
      deepDive: 'React automatically batches multiple state calls inside the same event handler into a single re-render for peak performance.',
      runtimeEffect: 'Updates status in state storage; batched with attendance update.'
    },
    {
      lineNum: 12,
      code: "  };",
      category: 'handler',
      summary: 'Closes the handleMarkPresent function body.',
      deepDive: 'Semicolons are good practice for unambiguous JavaScript termination.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 13,
      code: "",
      category: 'declaration',
      summary: 'Separator before returning the UI structure.',
      deepDive: 'Signals the transition from component logic into JSX presentation.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 14,
      code: "  // 3. JSX layout: describes what DOM nodes to paint",
      category: 'jsx',
      summary: 'Comment introducing the returned JSX structure.',
      deepDive: 'JSX looks like HTML, but it is actually syntactic sugar for React.createElement() JavaScript calls.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 15,
      code: "  return (",
      category: 'jsx',
      summary: 'Starts the return statement containing the component layout.',
      deepDive: 'Components must return valid React elements (JSX), null, or fragments (<>...</>).',
      runtimeEffect: 'Returns the Virtual DOM representation to React renderer.'
    },
    {
      lineNum: 16,
      code: "    <div className=\"student-card\">",
      category: 'jsx',
      summary: 'Root container wrapper for the student profile card.',
      deepDive: 'Notice className is used instead of class because class is a reserved keyword in JavaScript.',
      runtimeEffect: 'Creates a <div> element in the Virtual DOM tree.'
    },
    {
      lineNum: 17,
      code: "      <h3>SJBIT Engineering Portal</h3>",
      category: 'jsx',
      summary: 'Renders the static institution heading.',
      deepDive: 'Static elements never change, so React skips re-rendering their DOM text nodes during updates.',
      runtimeEffect: 'Paints the heading into the DOM.'
    },
    {
      lineNum: 18,
      code: "      <p>USN: 1JB22CS045 &bull; 3rd Sem</p>",
      category: 'jsx',
      summary: 'Student identification details.',
      deepDive: 'Simple text elements that remain constant across user interactions.',
      runtimeEffect: 'Rendered as paragraph node.'
    },
    {
      lineNum: 19,
      code: "      <div className=\"badge\">Sessions: {attendance}</div>",
      category: 'jsx',
      summary: 'Dynamically embeds the JavaScript attendance variable inside JSX using { } curly braces.',
      deepDive: 'Curly braces {} let you evaluate any JavaScript expression directly inside JSX markup.',
      runtimeEffect: 'When attendance changes from 1 to 2, React surgically replaces ONLY this text node in the real DOM!'
    },
    {
      lineNum: 20,
      code: "      <p className=\"status\">Status: {status}</p>",
      category: 'jsx',
      summary: 'Displays the reactive verification status message.',
      deepDive: 'Dynamic state binding ensures the UI is always a direct reflection of current state: UI = f(state).',
      runtimeEffect: 'Surgically updates if status string changes.'
    },
    {
      lineNum: 21,
      code: "      <button onClick={handleMarkPresent}>Mark Present (+1)</button>",
      category: 'jsx',
      summary: 'Attaches the click handler using React camelCase event prop onClick.',
      deepDive: 'Passes function reference handleMarkPresent. Never write onClick={handleMarkPresent()} with parentheses or it fires on load!',
      runtimeEffect: 'Binds a synthetic click event listener to the button element.'
    },
    {
      lineNum: 22,
      code: "    </div>",
      category: 'jsx',
      summary: 'Closes the root card container element.',
      deepDive: 'All JSX tags must be properly closed in React.',
      runtimeEffect: 'Completes root node definition.'
    },
    {
      lineNum: 23,
      code: "  );",
      category: 'jsx',
      summary: 'Closes the return statement.',
      deepDive: 'Parentheses around multiline JSX prevent JavaScript automatic semicolon insertion bugs.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 24,
      code: "}",
      category: 'declaration',
      summary: 'Closes the StudentAttendanceTracker functional component.',
      deepDive: 'The component is now fully packaged, self-contained, and ready to be imported into any view.',
      runtimeEffect: 'Completes function execution.'
    }
  ];

  const handleSelectLine = (num: number) => {
    setActiveLine(num);
    setVisitedLines(prev => new Set(prev).add(num));
  };

  const activeLineData = codeLines.find(l => l.lineNum === activeLine) || codeLines[0];

  const handleMarkPresentInPreview = () => {
    setAttendanceCount(c => c + 1);
    setStatusMessage('Present & Verified');
    setRenderCount(r => r + 1);
    setPulseField('attendance');
    setTimeout(() => setPulseField(null), 400);
  };

  const handleToggleStatusInPreview = () => {
    setStatusMessage(s => s.includes('Verified') ? 'Late Arrival (Flagged)' : 'Present & Verified');
    setRenderCount(r => r + 1);
    setPulseField('status');
    setTimeout(() => setPulseField(null), 400);
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'import': return '#7c3aed';
      case 'declaration': return '#0284c7';
      case 'state': return '#ea580c';
      case 'handler': return '#d97706';
      case 'jsx': return '#16a34a';
      default: return '#64748b';
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* ===================================================================== */}
      {/* HEADER: MODULE 01 CODE STUDIO & LINE-BY-LINE EXPLANATION              */}
      {/* ===================================================================== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '24px 28px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span style={{
              fontSize: '11px',
              fontWeight: 800,
              textTransform: 'uppercase',
              color: '#ea580c',
              backgroundColor: '#fff7ed',
              padding: '3px 9px',
              borderRadius: '6px',
              letterSpacing: '0.08em'
            }}>
              DAY 01 / MODULE 01 &bull; CODE LAB
            </span>
            <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Line-by-Line Interactive Code & Output</span>
          </div>

          <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
            Interactive Code Walkthrough: Modern Component Architecture
          </h1>
          <p style={{ fontSize: '14px', color: '#475569', margin: 0, lineHeight: '1.5', maxWidth: '780px' }}>
            Inspect the complete, production-ready React code required for Module 1. Click any line on the left to read its line-by-line explanation, and test the real-time live output on the right screen.
          </p>
        </div>

        {/* Navigation Quick Action */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={onPrev}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              backgroundColor: '#ffffff',
              color: '#475569',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            &larr; Back to Concept
          </button>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* SPLIT SCREEN: LEFT = CODE & EXPLANATION | RIGHT = LIVE OUTPUT         */}
      {/* ===================================================================== */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(420px, 1.15fr) minmax(360px, 0.85fr)',
        gap: '24px',
        alignItems: 'start'
      }}>

        {/* ------------------------------------------------------------------- */}
        {/* LEFT COLUMN: CODE VIEWER + LINE-BY-LINE DEEP DIVE                  */}
        {/* ------------------------------------------------------------------- */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

          {/* Code Container */}
          <div style={{
            backgroundColor: '#0f172a',
            borderRadius: '14px',
            border: '1px solid #1e293b',
            boxShadow: '0 4px 16px rgba(15, 23, 42, 0.15)',
            overflow: 'hidden'
          }}>
            {/* Code Window Header */}
            <div style={{
              backgroundColor: '#1e293b',
              padding: '10px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid #334155'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ef4444', display: 'inline-block' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#f59e0b', display: 'inline-block' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10b981', display: 'inline-block' }} />
                <span style={{ fontSize: '12px', color: '#94a3b8', fontFamily: 'monospace', marginLeft: '6px' }}>
                  StudentAttendanceTracker.tsx
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '11px', color: '#f69322', fontWeight: 700 }}>
                  Click any line to inspect
                </span>
                <button
                  onClick={handleCopyStandaloneCode}
                  style={{
                    backgroundColor: copied ? '#16a34a' : '#334155',
                    color: '#ffffff',
                    border: 'none',
                    padding: '5px 12px',
                    borderRadius: '6px',
                    fontSize: '11px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {copied ? '✓ Copied to Clipboard!' : '📋 Copy Standalone Code'}
                </button>
              </div>
            </div>

            {/* Line by line editor */}
            <div style={{
              padding: '12px 0',
              fontFamily: '"Fira Code", "Cascadia Code", Consolas, monospace',
              fontSize: '13px',
              lineHeight: '1.6',
              maxHeight: '430px',
              overflowY: 'auto'
            }}>
              {codeLines.map(line => {
                const isSelected = activeLine === line.lineNum;
                const isVisited = visitedLines.has(line.lineNum);
                return (
                  <div
                    key={line.lineNum}
                    onClick={() => handleSelectLine(line.lineNum)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '2px 14px',
                      backgroundColor: isSelected ? '#1e293b' : 'transparent',
                      borderLeft: isSelected ? '4px solid #f69322' : '4px solid transparent',
                      cursor: 'pointer',
                      transition: 'background-color 0.15s ease'
                    }}
                  >
                    {/* Line Number */}
                    <span style={{
                      width: '32px',
                      color: isSelected ? '#f69322' : isVisited ? '#64748b' : '#475569',
                      fontSize: '12px',
                      userSelect: 'none',
                      textAlign: 'right',
                      paddingRight: '12px',
                      fontWeight: isSelected ? 800 : 500
                    }}>
                      {line.lineNum}
                    </span>

                    {/* Code Content */}
                    <span style={{
                      color: isSelected ? '#ffffff' : line.category === 'state' ? '#fdba74' : line.category === 'handler' ? '#93c5fd' : line.category === 'jsx' ? '#86efac' : '#cbd5e1',
                      whiteSpace: 'pre',
                      fontWeight: isSelected ? 600 : 400
                    }}>
                      {line.code || ' '}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Line Control Toolbar */}
            <div style={{
              backgroundColor: '#1e293b',
              padding: '8px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderTop: '1px solid #334155'
            }}>
              <span style={{ fontSize: '11px', color: '#94a3b8' }}>
                Active: Line {activeLine} of {codeLines.length}
              </span>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  onClick={() => handleSelectLine(Math.max(1, activeLine - 1))}
                  disabled={activeLine === 1}
                  style={{
                    backgroundColor: '#334155',
                    color: '#f8fafc',
                    border: 'none',
                    padding: '4px 10px',
                    borderRadius: '5px',
                    fontSize: '11px',
                    cursor: activeLine === 1 ? 'not-allowed' : 'pointer',
                    opacity: activeLine === 1 ? 0.5 : 1
                  }}
                >
                  &larr; Prev Line
                </button>
                <button
                  onClick={() => handleSelectLine(Math.min(codeLines.length, activeLine + 1))}
                  disabled={activeLine === codeLines.length}
                  style={{
                    backgroundColor: '#f69322',
                    color: '#ffffff',
                    border: 'none',
                    padding: '4px 12px',
                    borderRadius: '5px',
                    fontSize: '11px',
                    fontWeight: 700,
                    cursor: activeLine === codeLines.length ? 'not-allowed' : 'pointer',
                    opacity: activeLine === codeLines.length ? 0.5 : 1
                  }}
                >
                  Next Line &rarr;
                </button>
              </div>
            </div>
          </div>

          {/* ACTIVE LINE DEEP DIVE EXPLANATION CARD */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            padding: '20px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{
                  backgroundColor: getCategoryColor(activeLineData.category),
                  color: '#ffffff',
                  fontSize: '11px',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  padding: '3px 8px',
                  borderRadius: '5px'
                }}>
                  LINE {activeLineData.lineNum} &bull; {activeLineData.category}
                </span>
                <span style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a' }}>
                  {activeLineData.summary}
                </span>
              </div>
            </div>

            {/* Code Snippet */}
            <div style={{
              backgroundColor: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              padding: '8px 12px',
              fontFamily: 'monospace',
              fontSize: '12.5px',
              color: '#0f172a',
              marginBottom: '12px'
            }}>
              {activeLineData.code || '// Empty line'}
            </div>

            {/* Detailed Explanation */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div>
                <span style={{ fontSize: '11.5px', fontWeight: 800, color: '#475569', textTransform: 'uppercase' }}>
                  🧠 Architectural Explanation:
                </span>
                <p style={{ fontSize: '13.5px', color: '#1e293b', margin: '2px 0 0 0', lineHeight: '1.5' }}>
                  {activeLineData.deepDive}
                </p>
              </div>

              <div>
                <span style={{ fontSize: '11.5px', fontWeight: 800, color: '#15803d', textTransform: 'uppercase' }}>
                  ⚡ Browser Runtime Effect:
                </span>
                <p style={{ fontSize: '13px', color: '#166534', margin: '2px 0 0 0', lineHeight: '1.4' }}>
                  {activeLineData.runtimeEffect}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ------------------------------------------------------------------- */}
        {/* RIGHT COLUMN: LIVE OUTPUT PREVIEW & VIRTUAL DOM INSPECTOR          */}
        {/* ------------------------------------------------------------------- */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

          {/* Browser Container Card */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            border: '2px solid #e2e8f0',
            boxShadow: '0 4px 14px rgba(0,0,0,0.04)',
            overflow: 'hidden'
          }}>
            {/* Top Browser Bar */}
            <div style={{
              backgroundColor: '#f8fafc',
              padding: '10px 16px',
              borderBottom: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#cbd5e1' }} />
                <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#cbd5e1' }} />
                <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#cbd5e1' }} />
                <span style={{ fontSize: '11px', color: '#475569', fontWeight: 700, marginLeft: '6px' }}>
                  Live Component Sandbox &bull; http://localhost:5171/live-preview
                </span>
              </div>
              <span style={{
                fontSize: '10px',
                fontWeight: 800,
                color: '#16a34a',
                backgroundColor: '#dcfce7',
                padding: '2px 8px',
                borderRadius: '12px'
              }}>
                ● Hot Reload Active
              </span>
            </div>

            {/* LIVE COMPONENT PREVIEW AREA */}
            <div style={{ padding: '24px' }}>
              <div style={{
                backgroundColor: '#ffffff',
                borderRadius: '14px',
                border: '1px solid #cbd5e1',
                padding: '20px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
              }}>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '12px', marginBottom: '14px' }}>
                  <div>
                    <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#0f172a', margin: '0 0 2px 0' }}>
                      SJBIT Engineering Portal
                    </h3>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>
                      Department of Computer Science &bull; 3rd Sem B.E.
                    </div>
                  </div>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    backgroundColor: '#fff7ed',
                    color: '#ea580c',
                    padding: '3px 8px',
                    borderRadius: '6px'
                  }}>
                    &lt;StudentAttendanceTracker /&gt;
                  </span>
                </div>

                {/* Student Info */}
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ fontSize: '11.5px', fontWeight: 700, color: '#64748b', display: 'block', marginBottom: '4px' }}>
                    Student Name (Editable Prop/State):
                  </label>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => {
                      setStudentName(e.target.value);
                      setRenderCount(r => r + 1);
                      setPulseField('name');
                      setTimeout(() => setPulseField(null), 300);
                    }}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: pulseField === 'name' ? '2px solid #f69322' : '1px solid #cbd5e1',
                      fontSize: '13px',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                  <div style={{ fontSize: '11.5px', color: '#64748b', marginTop: '4px' }}>
                    USN: <strong>1JB22CS045</strong> &bull; Section A
                  </div>
                </div>

                {/* Counter Metric Display */}
                <div style={{
                  backgroundColor: pulseField === 'attendance' ? '#fff7ed' : '#f8fafc',
                  border: pulseField === 'attendance' ? '2px solid #f69322' : '1px solid #e2e8f0',
                  borderRadius: '10px',
                  padding: '14px',
                  marginBottom: '14px',
                  transition: 'all 0.2s ease'
                }}>
                  <div style={{ fontSize: '11.5px', color: '#64748b', fontWeight: 700 }}>
                    ATTENDANCE RECORDED (STATE)
                  </div>
                  <div style={{ fontSize: '28px', fontWeight: 800, color: '#f69322', margin: '4px 0' }}>
                    {attendanceCount} <span style={{ fontSize: '13px', fontWeight: 600, color: '#475569' }}>Class Sessions</span>
                  </div>
                  <div style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: statusMessage.includes('Verified') ? '#16a34a' : '#d97706',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    Status: {statusMessage}
                  </div>
                </div>

                {/* Buttons to Trigger State */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    onClick={handleMarkPresentInPreview}
                    style={{
                      flex: 1,
                      backgroundColor: '#f69322',
                      color: '#ffffff',
                      border: 'none',
                      padding: '10px 16px',
                      borderRadius: '8px',
                      fontWeight: 800,
                      fontSize: '13px',
                      cursor: 'pointer',
                      boxShadow: '0 2px 6px rgba(246, 147, 34, 0.3)'
                    }}
                  >
                    + Mark Present (+1)
                  </button>

                  <button
                    onClick={handleToggleStatusInPreview}
                    style={{
                      backgroundColor: '#ffffff',
                      color: '#334155',
                      border: '1px solid #cbd5e1',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      fontWeight: 700,
                      fontSize: '12.5px',
                      cursor: 'pointer'
                    }}
                  >
                    Toggle Flag
                  </button>
                </div>
              </div>
            </div>

            {/* RUNTIME VIRTUAL DOM TELEMETRY BAR */}
            <div style={{
              backgroundColor: '#f8fafc',
              borderTop: '1px solid #e2e8f0',
              padding: '14px 18px'
            }}>
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#475569', textTransform: 'uppercase', marginBottom: '8px' }}>
                ⚡ Virtual DOM Telemetry Inspector
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '10px' }}>
                <div style={{ backgroundColor: '#ffffff', padding: '8px 10px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '10.5px', color: '#64748b' }}>Full Page Reload</div>
                  <div style={{ fontSize: '13px', fontWeight: 800, color: '#16a34a' }}>0 (Never)</div>
                </div>
                <div style={{ backgroundColor: '#ffffff', padding: '8px 10px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '10.5px', color: '#64748b' }}>Delta Patch Speed</div>
                  <div style={{ fontSize: '13px', fontWeight: 800, color: '#0284c7' }}>&lt; 0.4 ms</div>
                </div>
                <div style={{ backgroundColor: '#ffffff', padding: '8px 10px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '10.5px', color: '#64748b' }}>Render Count</div>
                  <div style={{ fontSize: '13px', fontWeight: 800, color: '#ea580c' }}>{renderCount} updates</div>
                </div>
              </div>

              <div style={{ fontSize: '12px', color: '#166534', backgroundColor: '#f0fdf4', padding: '8px 12px', borderRadius: '6px', border: '1px solid #bbf7d0' }}>
                💡 <strong>Notice:</strong> When you click the button, only the attendance number and status string update. The surrounding layout stays pinned in browser memory!
              </div>
            </div>
          </div>

          {/* ================================================================= */}
          {/* COMPLETION & MASTERY CARD FOR MODULE 01                           */}
          {/* ================================================================= */}
          <div style={{
            backgroundColor: isCompleted ? '#f0fdf4' : '#ffffff',
            borderRadius: '16px',
            padding: '22px',
            border: isCompleted ? '2px solid #86efac' : '1px solid #e2e8f0',
            boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '20px' }}>{isCompleted ? '🏆' : '🎯'}</span>
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                    {isCompleted ? 'Module 01 Mastered & Completed!' : 'Module 01 Mastery Milestone'}
                  </h3>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>
                    {isCompleted ? 'All architectural concepts and code mechanics verified.' : 'Explore code lines and run the live preview to complete.'}
                  </div>
                </div>
              </div>

              {isCompleted && (
                <span style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  backgroundColor: '#16a34a',
                  color: '#ffffff',
                  padding: '3px 10px',
                  borderRadius: '12px'
                }}>
                  DONE 100%
                </span>
              )}
            </div>

            {/* Checklist */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px', fontSize: '12.5px', color: '#334155' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ color: '#16a34a', fontWeight: 800 }}>✓</span>
                <span>Explored Concept Page: Modern Web Architecture & LEGO Component Tree</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ color: visitedLines.size >= 5 ? '#16a34a' : '#ea580c', fontWeight: 800 }}>
                  {visitedLines.size >= 5 ? '✓' : '○'}
                </span>
                <span>Inspected Line-by-Line Code ({visitedLines.size} of {codeLines.length} lines viewed)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ color: renderCount > 1 ? '#16a34a' : '#ea580c', fontWeight: 800 }}>
                  {renderCount > 1 ? '✓' : '○'}
                </span>
                <span>Dispatched live state updates in the right-side preview ({renderCount} updates dispatched)</span>
              </div>
            </div>

            {!isCompleted ? (
              <button
                onClick={() => setIsCompleted(true)}
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #f69322 0%, #ea580c 100%)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '12px',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '14px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(234, 88, 12, 0.25)'
                }}
              >
                Mark Module 01 Complete & Unlock Module 02 🏆
              </button>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ fontSize: '13px', color: '#166534', fontWeight: 600 }}>
                  🎉 Awesome job! You have fully mastered Modern Web Architecture, Single Page Applications, and Component-Based State.
                </div>
                <button
                  onClick={onNextModule}
                  style={{
                    width: '100%',
                    backgroundColor: '#16a34a',
                    color: '#ffffff',
                    border: 'none',
                    padding: '12px',
                    borderRadius: '10px',
                    fontWeight: 800,
                    fontSize: '14px',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(22, 163, 74, 0.25)'
                  }}
                >
                  Proceed to Module 02: Dynamic Routing &rarr;
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
