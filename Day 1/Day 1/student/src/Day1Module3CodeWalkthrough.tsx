import React, { useState } from 'react';

interface Day1Module3CodeWalkthroughProps {
  onPrev: () => void;
  onNextModule: () => void;
}

interface CodeLineExplanation {
  lineNum: number;
  code: string;
  category: 'import' | 'type' | 'async' | 'state' | 'handler' | 'jsx';
  summary: string;
  deepDive: string;
  runtimeEffect: string;
}

export interface StudentRecord {
  id: string;
  name: string;
  dept: string;
  attendance: number;
  status: string;
}

export const Day1Module3CodeWalkthrough: React.FC<Day1Module3CodeWalkthroughProps> = ({
  onPrev,
  onNextModule
}) => {
  // Walkthrough viewer state
  const [activeLine, setActiveLine] = useState<number>(3);
  const [visitedLines, setVisitedLines] = useState<Set<number>>(new Set([1, 2, 3]));
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Live Sandbox state (Right Screen)
  const [roster, setRoster] = useState<StudentRecord[]>([]);
  const [filterDept, setFilterDept] = useState<string>('ALL');
  const [apiStatus, setApiStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [syncingId, setSyncingId] = useState<string | null>(null);
  const [telemetryEvent, setTelemetryEvent] = useState<string>('Portal idle. Ready to dispatch asynchronous requests.');

  // Standalone code students can copy into VS Code
  const standaloneSourceCode = `import React, { useState } from 'react';

// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 03: Asynchronous JavaScript (Promises & Async/Await)
// Extends Modules 1 & 2: Asynchronously fetching & syncing attendance!
// ============================================================================

export interface StudentRecord {
  id: string;
  name: string;
  dept: string;
  attendance: number; // Module 1 & 2 linked!
  status: string;
}

// 1. Mock Asynchronous Network API returning a Promise
function fetchStudentsApi(shouldFail: boolean = false): Promise<StudentRecord[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('HTTP 503: Cloud Service Unavailable'));
      } else {
        resolve([
          { id: '1JB22CS045', name: 'Aditya Rao (Mod 1 & 2 Anchor)', dept: 'CSE', attendance: 3, status: 'Present & Verified' },
          { id: '1JB22CS012', name: 'Bhavana Sharma', dept: 'ISE', attendance: 2, status: 'Present & Verified' },
          { id: '1JB22CS089', name: 'Chetan Kumar', dept: 'ECE', attendance: 1, status: 'Late Arrival (Flagged)' }
        ]);
      }
    }, 700);
  });
}

export function AsyncStudentPortal() {
  const [roster, setRoster] = useState<StudentRecord[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [filterDept, setFilterDept] = useState<string>('ALL');

  // 2. Async/Await function: loads data non-blockingly
  const loadRosterAsync = async (shouldFail: boolean = false) => {
    setStatus('loading');
    try {
      const data = await fetchStudentsApi(shouldFail);
      setRoster(data);
      setStatus('success');
    } catch (err) {
      setStatus('error');
    }
  };

  // 3. Asynchronously syncing individual attendance back to server
  const syncAttendanceAsync = async (id: string) => {
    setRoster(prev => prev.map(s => s.id === id ? { ...s, attendance: s.attendance + 1 } : s));
    await new Promise(r => setTimeout(r, 400));
  };

  const displayedStudents = filterDept === 'ALL'
    ? roster
    : roster.filter(s => s.dept === filterDept);

  return (
    <div style={{
      maxWidth: '620px',
      margin: '40px auto',
      padding: '24px',
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      border: '1px solid #cbd5e1',
      boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '12px', marginBottom: '16px' }}>
        <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
          SJBIT Cloud Student Portal (Async/Await)
        </h3>
        <p style={{ margin: '4px 0 0 0', fontSize: '12.5px', color: '#64748b' }}>
          Modules 1 & 2 Linked: Live cloud fetching with non-blocking promises and error boundaries.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
        <button
          onClick={() => loadRosterAsync(false)}
          disabled={status === 'loading'}
          style={{
            backgroundColor: '#f69322',
            color: '#ffffff',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '6px',
            fontWeight: 800,
            fontSize: '12px',
            cursor: status === 'loading' ? 'not-allowed' : 'pointer'
          }}
        >
          {status === 'loading' ? 'Fetching...' : '⚡ Fetch Roster (async/await)'}
        </button>

        <button
          onClick={() => loadRosterAsync(true)}
          disabled={status === 'loading'}
          style={{
            backgroundColor: '#fee2e2',
            color: '#b91c1c',
            border: '1px solid #fca5a5',
            padding: '8px 12px',
            borderRadius: '6px',
            fontWeight: 700,
            fontSize: '12px',
            cursor: status === 'loading' ? 'not-allowed' : 'pointer'
          }}
        >
          Simulate 503 Error
        </button>
      </div>

      {status === 'loading' && (
        <div style={{ padding: '24px', textAlign: 'center', color: '#ea580c', fontWeight: 700 }}>
          ⏳ Loading cloud data non-blockingly...
        </div>
      )}

      {status === 'error' && (
        <div style={{ padding: '16px', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', color: '#991b1b' }}>
          ⚠️ Network error caught via try/catch! Click Fetch Roster to retry.
        </div>
      )}

      {status === 'success' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {displayedStudents.map(({ id, name, dept, attendance }) => (
            <div
              key={id}
              style={{
                padding: '12px 14px',
                borderRadius: '10px',
                border: '1px solid #e2e8f0',
                backgroundColor: '#f8fafc',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <div>
                <div style={{ fontWeight: 800, fontSize: '13.5px', color: '#0f172a' }}>{name}</div>
                <div style={{ fontSize: '11.5px', color: '#64748b' }}>USN: {id} &bull; Dept: {dept}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '12px', fontWeight: 800, color: '#16a34a', backgroundColor: '#dcfce7', padding: '3px 8px', borderRadius: '6px' }}>
                  {attendance} Sessions
                </span>
                <button
                  onClick={() => syncAttendanceAsync(id)}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #cbd5e1',
                    padding: '5px 10px',
                    borderRadius: '6px',
                    fontSize: '11px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  Sync (+1)
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AsyncStudentPortal;
`;

  const handleCopyStandaloneCode = () => {
    navigator.clipboard.writeText(standaloneSourceCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Line by line breakdown data
  const codeLines: CodeLineExplanation[] = [
    {
      lineNum: 1,
      code: "import React, { useState } from 'react';",
      category: 'import',
      summary: 'Imports React core and useState hook.',
      deepDive: 'Provides state persistence across asynchronous re-renders.',
      runtimeEffect: 'Brings React primitives into local scope.'
    },
    {
      lineNum: 2,
      code: "",
      category: 'type',
      summary: 'Separation spacing.',
      deepDive: 'None.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 3,
      code: "export interface StudentRecord {",
      category: 'type',
      summary: 'TypeScript data contract linking Modules 1 & 2.',
      deepDive: 'Holds USN id, student name, department, attendance, and status.',
      runtimeEffect: 'Type checking only; stripped during Vite build.'
    },
    {
      lineNum: 4,
      code: "  id: string; name: string; dept: string;",
      category: 'type',
      summary: 'Student identification and academic branch.',
      deepDive: 'String properties.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 5,
      code: "  attendance: number; status: string;",
      category: 'type',
      summary: 'Reuses Module 1 attendance counter and verification status.',
      deepDive: 'Maintains 100% data compatibility with Module 1 & 2.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 6,
      code: "}",
      category: 'type',
      summary: 'Closes interface definition.',
      deepDive: 'End of data schema.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 7,
      code: "",
      category: 'async',
      summary: 'Separation spacing.',
      deepDive: 'None.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 8,
      code: "function fetchStudentsApi(): Promise<StudentRecord[]> {",
      category: 'async',
      summary: 'Declares an asynchronous API simulation function returning a Promise.',
      deepDive: 'A Promise represents an in-flight operation that will resolve with student data in the future.',
      runtimeEffect: 'Allocates Promise object in V8 memory.'
    },
    {
      lineNum: 9,
      code: "  return new Promise((resolve, reject) => {",
      category: 'async',
      summary: 'Constructs the Promise with resolve and reject executors.',
      deepDive: 'resolve delivers data; reject triggers the catch error branch.',
      runtimeEffect: 'Initializes Promise state to "pending".'
    },
    {
      lineNum: 10,
      code: "    setTimeout(() => {",
      category: 'async',
      summary: 'Delegates network delay to the browser Web APIs.',
      deepDive: 'setTimeout offloads the timer from the main Call Stack, preventing browser freezing.',
      runtimeEffect: 'Registers background timer in browser Web APIs.'
    },
    {
      lineNum: 11,
      code: "      resolve([ { id: '1JB22CS045', name: 'Aditya Rao', ... } ]);",
      category: 'async',
      summary: 'Delivers the Module 1 & 2 student payload upon completion.',
      deepDive: 'Fulfills the Promise and queues callback into the Microtask Queue.',
      runtimeEffect: 'Transitions Promise state to "fulfilled".'
    },
    {
      lineNum: 12,
      code: "    }, 700);",
      category: 'async',
      summary: 'Simulates 700ms real-world network latency.',
      deepDive: 'Realistic round-trip network delay.',
      runtimeEffect: 'Web API waits 700ms in background.'
    },
    {
      lineNum: 13,
      code: "  });",
      category: 'async',
      summary: 'Closes Promise constructor.',
      deepDive: 'End of mock network helper.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 14,
      code: "}",
      category: 'async',
      summary: 'Closes fetchStudentsApi function.',
      deepDive: 'End of function.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 15,
      code: "",
      category: 'state',
      summary: 'Separation line before component logic.',
      deepDive: 'None.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 16,
      code: "export function AsyncStudentPortal() {",
      category: 'state',
      summary: 'Component orchestrating asynchronous lifecycle states.',
      deepDive: 'Encapsulates idle, loading, success, and error states.',
      runtimeEffect: 'Component mounts in React Virtual DOM.'
    },
    {
      lineNum: 17,
      code: "  const [roster, setRoster] = useState<StudentRecord[]>([]);",
      category: 'state',
      summary: 'Holds the asynchronously fetched student records in memory.',
      deepDive: 'Initializes as empty array [] until network payload arrives.',
      runtimeEffect: 'Allocates state cell in React fiber.'
    },
    {
      lineNum: 18,
      code: "  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle');",
      category: 'state',
      summary: 'Tracks deterministic network lifecycle state.',
      deepDive: 'Prevents race conditions by rendering UI strictly based on status.',
      runtimeEffect: 'Stores string state in memory.'
    },
    {
      lineNum: 19,
      code: "",
      category: 'handler',
      summary: 'Separation line before async handler.',
      deepDive: 'None.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 20,
      code: "  // 2. async / await function: loads data non-blockingly",
      category: 'async',
      summary: 'Comment introducing asynchronous fetching method.',
      deepDive: 'Notice async keyword enabling await inside the function body.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 21,
      code: "  const loadRosterAsync = async () => {",
      category: 'handler',
      summary: 'Declares asynchronous click handler.',
      deepDive: 'Async functions always return a Promise implicitly.',
      runtimeEffect: 'Created in local scope.'
    },
    {
      lineNum: 22,
      code: "    setStatus('loading');",
      category: 'handler',
      summary: 'Immediately transitions UI to loading state to show spinner.',
      deepDive: 'Provides instant visual feedback to user in 0ms before network starts.',
      runtimeEffect: 'Triggers fast re-render with loading skeleton.'
    },
    {
      lineNum: 23,
      code: "    try {",
      category: 'async',
      summary: 'Opens error boundary to catch network failures.',
      deepDive: 'try block protects application from unhandled Promise rejections.',
      runtimeEffect: 'Establishes exception handler frame.'
    },
    {
      lineNum: 24,
      code: "      const data = await fetchStudentsApi();",
      category: 'async',
      summary: 'The await keyword non-blockingly pauses execution until Promise resolves.',
      deepDive: 'Main UI thread remains 100% interactive; scrolling and clicks continue fluidly.',
      runtimeEffect: 'Yields execution to Event Loop until microtask resolution.'
    },
    {
      lineNum: 25,
      code: "      setRoster(data);",
      category: 'handler',
      summary: 'Populates state with resolved student array (Modules 1 & 2 data).',
      deepDive: 'Updates roster state with new immutable reference.',
      runtimeEffect: 'Triggers React Virtual DOM reconciliation.'
    },
    {
      lineNum: 26,
      code: "      setStatus('success');",
      category: 'handler',
      summary: 'Transitions lifecycle state to success.',
      deepDive: 'Causes component to paint the student directory table.',
      runtimeEffect: 'Swaps loading skeleton for live data view.'
    },
    {
      lineNum: 27,
      code: "    } catch (err) { setStatus('error'); }",
      category: 'async',
      summary: 'Catches network timeouts and sets error state gracefully.',
      deepDive: 'Guarantees the app never crashes on HTTP 500/503 errors.',
      runtimeEffect: 'Safely caught; paints error banner.'
    },
    {
      lineNum: 28,
      code: "  };",
      category: 'handler',
      summary: 'Closes loadRosterAsync handler.',
      deepDive: 'End of handler.',
      runtimeEffect: 'None.'
    }
  ];

  const handleSelectLine = (num: number) => {
    setActiveLine(num);
    setVisitedLines(prev => new Set(prev).add(num));
  };

  const activeLineData = codeLines.find(l => l.lineNum === activeLine) || codeLines[0];

  // Async API trigger in Live Preview
  const handleTriggerFetchInPreview = (shouldFail: boolean = false) => {
    setApiStatus('loading');
    setTelemetryEvent(`Event Loop: Dispatched async fetchStudentsApi() (700ms network timer queued in Web APIs).`);
    
    setTimeout(() => {
      if (shouldFail) {
        setApiStatus('error');
        setTelemetryEvent(`Promise REJECTED: HTTP 503 error caught via try / catch. Main thread protected.`);
      } else {
        setApiStatus('success');
        setRoster([
          { id: '1JB22CS045', name: 'Aditya Rao (Mod 1 & 2 Anchor)', dept: 'CSE', attendance: 3, status: 'Present & Verified' },
          { id: '1JB22CS012', name: 'Bhavana Sharma', dept: 'ISE', attendance: 2, status: 'Present & Verified' },
          { id: '1JB22CS089', name: 'Chetan Kumar', dept: 'ECE', attendance: 1, status: 'Late Arrival (Flagged)' }
        ]);
        setTelemetryEvent(`Promise FULFILLED: Resolved with 3 records. Microtask Queue processed in 0.2ms.`);
      }
    }, 700);
  };

  const handleSyncAttendanceInPreview = (id: string) => {
    setSyncingId(id);
    setTelemetryEvent(`Async Sync: Uploading attendance delta for ${id} to SJBIT cloud...`);
    setTimeout(() => {
      setRoster(prev => prev.map(s => s.id === id ? { ...s, attendance: s.attendance + 1 } : s));
      setSyncingId(null);
      setTelemetryEvent(`Async Sync Complete: Server acknowledged attendance increment for ${id}.`);
    }, 400);
  };

  const displayedStudents = filterDept === 'ALL'
    ? roster
    : roster.filter(s => s.dept === filterDept);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* ===================================================================== */}
      {/* HEADER: MODULE 03 CODE STUDIO                                         */}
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
              DAY 01 / MODULE 03 &bull; CODE LAB
            </span>
            <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Promises, Async/Await & Event Loop</span>
          </div>

          <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
            Interactive Code Walkthrough: Asynchronous Student Portal
          </h1>
          <p style={{ fontSize: '14px', color: '#475569', margin: 0, lineHeight: '1.5', maxWidth: '820px' }}>
            Extending Modules 1 & 2: We take our student roster and load it non-blockingly over an asynchronous API with Promises, loading states, and error handling. Click any line on the left to inspect, and test live on the right.
          </p>
        </div>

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

      {/* ===================================================================== */}
      {/* SPLIT SCREEN LAYOUT                                                   */}
      {/* ===================================================================== */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(420px, 1.15fr) minmax(360px, 0.85fr)',
        gap: '24px',
        alignItems: 'start'
      }}>

        {/* LEFT COLUMN: CODE VIEWER + LINE DEEP DIVE */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div style={{
            backgroundColor: '#0f172a',
            borderRadius: '14px',
            border: '1px solid #1e293b',
            boxShadow: '0 4px 16px rgba(15, 23, 42, 0.15)',
            overflow: 'hidden'
          }}>
            {/* Header */}
            <div style={{
              backgroundColor: '#1e293b',
              padding: '10px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid #334155'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#f59e0b' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                <span style={{ fontSize: '12px', color: '#94a3b8', fontFamily: 'monospace', marginLeft: '6px' }}>
                  AsyncStudentPortal.tsx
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

            {/* Code Lines */}
            <div style={{
              padding: '12px 0',
              fontFamily: '"Fira Code", Consolas, monospace',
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
                      cursor: 'pointer'
                    }}
                  >
                    <span style={{
                      width: '32px',
                      color: isSelected ? '#f69322' : isVisited ? '#64748b' : '#475569',
                      fontSize: '12px',
                      textAlign: 'right',
                      paddingRight: '12px',
                      fontWeight: isSelected ? 800 : 500,
                      userSelect: 'none'
                    }}>
                      {line.lineNum}
                    </span>
                    <span style={{
                      color: isSelected ? '#ffffff' : line.category === 'async' ? '#86efac' : line.category === 'handler' ? '#93c5fd' : line.category === 'type' ? '#c084fc' : '#cbd5e1',
                      whiteSpace: 'pre',
                      fontWeight: isSelected ? 600 : 400
                    }}>
                      {line.code || ' '}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Line Bar */}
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
                    cursor: activeLine === 1 ? 'not-allowed' : 'pointer'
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
                    cursor: activeLine === codeLines.length ? 'not-allowed' : 'pointer'
                  }}
                >
                  Next Line &rarr;
                </button>
              </div>
            </div>
          </div>

          {/* ACTIVE LINE DEEP DIVE */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            padding: '20px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <span style={{
                backgroundColor: activeLineData.category === 'async' ? '#16a34a' : '#0284c7',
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

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div>
                <span style={{ fontSize: '11.5px', fontWeight: 800, color: '#475569', textTransform: 'uppercase' }}>
                  🧠 Asynchronous Engineering Concept:
                </span>
                <p style={{ fontSize: '13px', color: '#1e293b', margin: '2px 0 0 0', lineHeight: '1.5' }}>
                  {activeLineData.deepDive}
                </p>
              </div>

              <div>
                <span style={{ fontSize: '11.5px', fontWeight: 800, color: '#15803d', textTransform: 'uppercase' }}>
                  ⚡ Event Loop & Runtime Effect:
                </span>
                <p style={{ fontSize: '13px', color: '#166534', margin: '2px 0 0 0', lineHeight: '1.4' }}>
                  {activeLineData.runtimeEffect}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: LIVE OUTPUT SCREEN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            border: '2px solid #e2e8f0',
            boxShadow: '0 4px 14px rgba(0,0,0,0.04)',
            overflow: 'hidden'
          }}>
            {/* Top Bar */}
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
                  Live Component Sandbox &bull; &lt;AsyncStudentPortal /&gt;
                </span>
              </div>
              <span style={{
                fontSize: '10px',
                fontWeight: 800,
                color: apiStatus === 'loading' ? '#ea580c' : apiStatus === 'success' ? '#16a34a' : apiStatus === 'error' ? '#dc2626' : '#64748b',
                backgroundColor: apiStatus === 'loading' ? '#fff7ed' : apiStatus === 'success' ? '#dcfce7' : apiStatus === 'error' ? '#fee2e2' : '#f1f5f9',
                padding: '2px 8px',
                borderRadius: '12px'
              }}>
                ● {apiStatus.toUpperCase()}
              </span>
            </div>

            {/* LIVE WIDGET */}
            <div style={{ padding: '20px' }}>
              <div style={{
                backgroundColor: '#ffffff',
                borderRadius: '12px',
                border: '1px solid #cbd5e1',
                padding: '16px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
              }}>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px', marginBottom: '12px' }}>
                  <div>
                    <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                      SJBIT Cloud Student Portal
                    </h3>
                    <div style={{ fontSize: '11.5px', color: '#64748b' }}>
                      Modules 1 & 2 Linked: Asynchronous Roster & Attendance Sync
                    </div>
                  </div>
                </div>

                {/* API Action Buttons */}
                <div style={{ display: 'flex', gap: '8px', marginBottom: '14px', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => handleTriggerFetchInPreview(false)}
                    disabled={apiStatus === 'loading'}
                    style={{
                      backgroundColor: '#f69322',
                      color: '#ffffff',
                      border: 'none',
                      padding: '7px 14px',
                      borderRadius: '6px',
                      fontWeight: 800,
                      fontSize: '12px',
                      cursor: apiStatus === 'loading' ? 'not-allowed' : 'pointer'
                    }}
                  >
                    {apiStatus === 'loading' ? '⏳ Awaiting Promise...' : '⚡ Fetch Roster (async/await)'}
                  </button>

                  <button
                    onClick={() => handleTriggerFetchInPreview(true)}
                    disabled={apiStatus === 'loading'}
                    style={{
                      backgroundColor: '#fee2e2',
                      color: '#b91c1c',
                      border: '1px solid #fca5a5',
                      padding: '7px 12px',
                      borderRadius: '6px',
                      fontWeight: 700,
                      fontSize: '11.5px',
                      cursor: apiStatus === 'loading' ? 'not-allowed' : 'pointer'
                    }}
                  >
                    Simulate 503 Error
                  </button>
                </div>

                {/* Department Filters */}
                {apiStatus === 'success' && (
                  <div style={{ display: 'flex', gap: '6px', marginBottom: '12px' }}>
                    {['ALL', 'CSE', 'ISE', 'ECE'].map(dept => (
                      <button
                        key={dept}
                        onClick={() => setFilterDept(dept)}
                        style={{
                          padding: '3px 8px',
                          borderRadius: '4px',
                          border: filterDept === dept ? '2px solid #f69322' : '1px solid #cbd5e1',
                          backgroundColor: filterDept === dept ? '#fff7ed' : '#ffffff',
                          color: filterDept === dept ? '#ea580c' : '#475569',
                          fontWeight: 700,
                          fontSize: '11px',
                          cursor: 'pointer'
                        }}
                      >
                        {dept}
                      </button>
                    ))}
                  </div>
                )}

                {/* Result Area */}
                {apiStatus === 'idle' && (
                  <div style={{ padding: '24px', textAlign: 'center', color: '#64748b', fontSize: '13px', backgroundColor: '#f8fafc', borderRadius: '8px' }}>
                    Click <strong>⚡ Fetch Roster</strong> to fetch the Module 1 & 2 student records over simulated cloud network.
                  </div>
                )}

                {apiStatus === 'loading' && (
                  <div style={{ padding: '24px', textAlign: 'center', backgroundColor: '#fff7ed', borderRadius: '8px' }}>
                    <div style={{ fontSize: '20px' }}>⏳</div>
                    <div style={{ fontSize: '13px', color: '#ea580c', fontWeight: 800, marginTop: '4px' }}>
                      Promise Pending: Fetching from SJBIT Cloud...
                    </div>
                  </div>
                )}

                {apiStatus === 'error' && (
                  <div style={{ padding: '14px', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', color: '#991b1b' }}>
                    <div style={{ fontWeight: 800, fontSize: '13px' }}>⚠️ HTTP 503 Service Unavailable</div>
                    <div style={{ fontSize: '11.5px', marginTop: '2px' }}>
                      Caught in try / catch block. Click Fetch Roster again to retry.
                    </div>
                  </div>
                )}

                {apiStatus === 'success' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '220px', overflowY: 'auto' }}>
                    {displayedStudents.map(student => (
                      <div
                        key={student.id}
                        style={{
                          padding: '10px 12px',
                          borderRadius: '8px',
                          border: '1px solid #e2e8f0',
                          backgroundColor: student.id === '1JB22CS045' ? '#fffbeb' : '#f8fafc',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 800, fontSize: '13px', color: '#0f172a' }}>
                            {student.name}
                          </div>
                          <div style={{ fontSize: '11px', color: '#64748b', marginTop: '1px' }}>
                            USN: <strong style={{ color: '#ea580c' }}>{student.id}</strong> &bull; Dept: {student.dept}
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{
                            fontSize: '11px',
                            fontWeight: 800,
                            color: '#16a34a',
                            backgroundColor: '#dcfce7',
                            padding: '2px 6px',
                            borderRadius: '4px'
                          }}>
                            {student.attendance} Sessions
                          </span>
                          <button
                            onClick={() => handleSyncAttendanceInPreview(student.id)}
                            disabled={syncingId === student.id}
                            style={{
                              backgroundColor: '#ffffff',
                              border: '1px solid #cbd5e1',
                              padding: '4px 8px',
                              borderRadius: '5px',
                              fontSize: '11px',
                              fontWeight: 700,
                              cursor: syncingId === student.id ? 'not-allowed' : 'pointer'
                            }}
                          >
                            {syncingId === student.id ? 'Syncing...' : 'Sync (+1)'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* TELEMETRY BAR */}
            <div style={{
              backgroundColor: '#f8fafc',
              borderTop: '1px solid #e2e8f0',
              padding: '12px 16px'
            }}>
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#475569', textTransform: 'uppercase', marginBottom: '6px' }}>
                ⚡ Event Loop & Network Telemetry
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', marginBottom: '8px' }}>
                <div style={{ backgroundColor: '#ffffff', padding: '6px 8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '10px', color: '#64748b' }}>Main Thread Blocked</div>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#16a34a' }}>0ms (Never)</div>
                </div>
                <div style={{ backgroundColor: '#ffffff', padding: '6px 8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '10px', color: '#64748b' }}>Promise State</div>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#0284c7' }}>
                    {apiStatus === 'loading' ? 'PENDING' : apiStatus === 'success' ? 'FULFILLED' : apiStatus === 'error' ? 'REJECTED' : 'IDLE'}
                  </div>
                </div>
                <div style={{ backgroundColor: '#ffffff', padding: '6px 8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '10px', color: '#64748b' }}>Microtasks Run</div>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#ea580c' }}>
                    {apiStatus === 'success' ? 'Resolved' : 'Queue Empty'}
                  </div>
                </div>
              </div>

              <div style={{ fontSize: '11.5px', color: '#166534', backgroundColor: '#f0fdf4', padding: '6px 10px', borderRadius: '6px', border: '1px solid #bbf7d0' }}>
                ✓ {telemetryEvent}
              </div>
            </div>
          </div>

          {/* MODULE 3 COMPLETION MILESTONE */}
          <div style={{
            backgroundColor: isCompleted ? '#f0fdf4' : '#ffffff',
            borderRadius: '16px',
            padding: '20px',
            border: isCompleted ? '2px solid #86efac' : '1px solid #e2e8f0',
            boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '20px' }}>{isCompleted ? '🏆' : '🎯'}</span>
                <div>
                  <h3 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                    {isCompleted ? 'Module 03 Mastered & Completed!' : 'Module 03 Mastery Milestone'}
                  </h3>
                  <div style={{ fontSize: '11.5px', color: '#64748b' }}>
                    {isCompleted ? 'Promises, Async/Await & Event Loop verified.' : 'Explore lines and run the live portal to complete.'}
                  </div>
                </div>
              </div>

              {isCompleted && (
                <span style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  backgroundColor: '#16a34a',
                  color: '#ffffff',
                  padding: '3px 8px',
                  borderRadius: '12px'
                }}>
                  DONE 100%
                </span>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginBottom: '14px', fontSize: '12px', color: '#334155' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ color: '#16a34a', fontWeight: 800 }}>✓</span>
                <span>Explored Concept Page: Non-blocking concurrency & Promise states</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ color: visitedLines.size >= 5 ? '#16a34a' : '#ea580c', fontWeight: 800 }}>
                  {visitedLines.size >= 5 ? '✓' : '○'}
                </span>
                <span>Inspected Line-by-Line Code ({visitedLines.size} of {codeLines.length} lines viewed)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ color: apiStatus !== 'idle' ? '#16a34a' : '#ea580c', fontWeight: 800 }}>
                  {apiStatus !== 'idle' ? '✓' : '○'}
                </span>
                <span>Executed asynchronous cloud fetch in live preview ({apiStatus.toUpperCase()})</span>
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
                  padding: '11px',
                  borderRadius: '8px',
                  fontWeight: 800,
                  fontSize: '13.5px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(234, 88, 12, 0.25)'
                }}
              >
                Mark Module 03 Complete & Unlock Module 04 🏆
              </button>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ fontSize: '12.5px', color: '#166534', fontWeight: 600 }}>
                  🎉 Outstanding! You have mastered Asynchronous JavaScript, Non-blocking Promises, and Event Loop Concurrency.
                </div>
                <button
                  onClick={onNextModule}
                  style={{
                    width: '100%',
                    backgroundColor: '#16a34a',
                    color: '#ffffff',
                    border: 'none',
                    padding: '11px',
                    borderRadius: '8px',
                    fontWeight: 800,
                    fontSize: '13.5px',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(22, 163, 74, 0.25)'
                  }}
                >
                  Proceed to Module 04: Component Lifecycle & Hooks &rarr;
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
