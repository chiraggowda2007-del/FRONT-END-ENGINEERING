import React, { useState } from 'react';

interface Day1Module2CodeWalkthroughProps {
  onPrev: () => void;
  onNextModule: () => void;
}

interface CodeLineExplanation {
  lineNum: number;
  code: string;
  category: 'import' | 'type' | 'state' | 'handler' | 'jsx' | 'es6';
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

export const Day1Module2CodeWalkthrough: React.FC<Day1Module2CodeWalkthroughProps> = ({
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

  // --------------------------------------------------------------------------
  // LIVE PREVIEW STATE (RIGHT SCREEN) - INCLUDES MODULE 1 STUDENT RECORD
  // --------------------------------------------------------------------------
  const [roster, setRoster] = useState<StudentRecord[]>([
    { id: '1JB22CS045', name: 'Aditya Rao (Mod 1 Student)', dept: 'CSE', attendance: 3, status: 'Present & Verified' },
    { id: '1JB22CS012', name: 'Bhavana Sharma', dept: 'ISE', attendance: 2, status: 'Present & Verified' },
    { id: '1JB22CS089', name: 'Chetan Kumar', dept: 'ECE', attendance: 1, status: 'Late Arrival (Flagged)' }
  ]);
  const [filterDept, setFilterDept] = useState<string>('ALL');
  const [refId, setRefId] = useState<number>(101);
  const [lastAction, setLastAction] = useState<string>('Initial state loaded with Module 1 anchor student.');

  // Standalone code students can copy into VS Code
  const standaloneSourceCode = `import React, { useState } from 'react';

// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 02: ES6+ JavaScript Refresh: Scope & Immutability
// Links directly with Module 1's Student Record!
// ============================================================================

export interface StudentRecord {
  id: string;
  name: string;
  dept: string;
  attendance: number; // Module 1 linked state!
  status: string;
}

export function StudentDirectoryManager() {
  // 1. Initial list seeded with Module 1 student (Aditya Rao • 1JB22CS045)
  const [roster, setRoster] = useState<StudentRecord[]>([
    { id: '1JB22CS045', name: 'Aditya Rao (Mod 1 Student)', dept: 'CSE', attendance: 3, status: 'Present & Verified' },
    { id: '1JB22CS012', name: 'Bhavana Sharma', dept: 'ISE', attendance: 2, status: 'Present & Verified' },
    { id: '1JB22CS089', name: 'Chetan Kumar', dept: 'ECE', attendance: 1, status: 'Late Arrival (Flagged)' }
  ]);
  const [filterDept, setFilterDept] = useState<string>('ALL');

  // 2. ES6 Spread Operator: Adds new student immutably without mutating array
  const handleAddStudent = () => {
    const newStudent: StudentRecord = {
      id: \`1JB22CS0\${roster.length + 10}\`,
      name: \`Student #\${roster.length + 1}\`,
      dept: roster.length % 2 === 0 ? 'CSE' : 'ISE',
      attendance: 1,
      status: 'Present & Verified'
    };
    // Brand new array reference in RAM: [...prev, newStudent]
    setRoster(prev => [...prev, newStudent]);
  };

  // 3. ES6 Immutable .map(): Updates attendance without in-place mutation
  const handleIncrementAttendance = (id: string) => {
    setRoster(prev => prev.map(student =>
      student.id === id
        ? { ...student, attendance: student.attendance + 1, status: 'Present & Verified' }
        : student
    ));
  };

  // 4. ES6 Immutable .filter(): Produces filtered view without modifying source
  const displayedStudents = filterDept === 'ALL'
    ? roster
    : roster.filter(s => s.dept === filterDept);

  return (
    <div style={{
      maxWidth: '600px',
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
          SJBIT Student Directory (ES6+ Immutability)
        </h3>
        <p style={{ margin: '4px 0 0 0', fontSize: '12.5px', color: '#64748b' }}>
          Extending Module 1: Managing student attendance rosters with pure immutability.
        </p>
      </div>

      {/* Filter and Add Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', gap: '6px' }}>
          {['ALL', 'CSE', 'ISE', 'ECE'].map(dept => (
            <button
              key={dept}
              onClick={() => setFilterDept(dept)}
              style={{
                padding: '5px 12px',
                borderRadius: '6px',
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

        <button
          onClick={handleAddStudent}
          style={{
            backgroundColor: '#f69322',
            color: '#ffffff',
            border: 'none',
            padding: '7px 14px',
            borderRadius: '6px',
            fontWeight: 800,
            fontSize: '12px',
            cursor: 'pointer'
          }}
        >
          + Add Student (Spread)
        </button>
      </div>

      {/* Student List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {displayedStudents.map(({ id, name, dept, attendance, status }) => (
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
              <div style={{ fontSize: '11.5px', color: '#64748b', marginTop: '2px' }}>
                USN: <strong style={{ color: '#ea580c' }}>{id}</strong> • Dept: {dept}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{
                fontSize: '12px',
                fontWeight: 800,
                color: '#16a34a',
                backgroundColor: '#dcfce7',
                padding: '3px 8px',
                borderRadius: '6px'
              }}>
                {attendance} Sessions
              </span>
              <button
                onClick={() => handleIncrementAttendance(id)}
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
                +1 Attendance
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StudentDirectoryManager;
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
      summary: 'Imports React core and the useState hook.',
      deepDive: 'Provides state persistence in functional components across re-renders.',
      runtimeEffect: 'Brings React primitives into local scope.'
    },
    {
      lineNum: 2,
      code: "",
      category: 'type',
      summary: 'Separation spacing.',
      deepDive: 'Clean code architecture.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 3,
      code: "export interface StudentRecord {",
      category: 'type',
      summary: 'TypeScript contract linking Module 1 student fields.',
      deepDive: 'Defines the schema: id, name, dept, attendance, and status. Reuses Module 1 attendance metrics!',
      runtimeEffect: 'Type checking only; erased at production build.'
    },
    {
      lineNum: 4,
      code: "  id: string; name: string; dept: string;",
      category: 'type',
      summary: 'Identity and department attributes.',
      deepDive: 'Guarantees string types for USN, student name, and academic branch.',
      runtimeEffect: 'Compile-time verification.'
    },
    {
      lineNum: 5,
      code: "  attendance: number; status: string;",
      category: 'type',
      summary: 'Module 1 reactive state variables integrated into the record.',
      deepDive: 'Notice attendance is a number and status is a string, preserving exact compatibility with Module 1.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 6,
      code: "}",
      category: 'type',
      summary: 'Closes interface definition.',
      deepDive: 'Completed TypeScript model.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 7,
      code: "",
      category: 'state',
      summary: 'Separation line.',
      deepDive: 'None.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 8,
      code: "export function StudentDirectoryManager() {",
      category: 'state',
      summary: 'Declares the container component managing the directory.',
      deepDive: 'Encapsulates directory state and renders the student roster UI.',
      runtimeEffect: 'Registers component in the Virtual DOM tree.'
    },
    {
      lineNum: 9,
      code: "  // Initial roster seeded with our Module 1 student",
      category: 'state',
      summary: 'Comment linking Module 1 student record.',
      deepDive: 'Aditya Rao (1JB22CS045) from Module 1 is the anchor element in this directory.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 10,
      code: "  const [roster, setRoster] = useState<StudentRecord[]>([",
      category: 'state',
      summary: 'Initializes state with an array of StudentRecord objects.',
      deepDive: 'Holds the entire student list in browser RAM memory without needing a SQL database.',
      runtimeEffect: 'Allocates memory cell 0x10A4 for the initial array reference.'
    },
    {
      lineNum: 11,
      code: "    { id: '1JB22CS045', name: 'Aditya Rao', dept: 'CSE', attendance: 3 }",
      category: 'state',
      summary: 'The exact student record from Module 1.',
      deepDive: 'Links Module 1 directly into Module 2 for seamless curriculum progression.',
      runtimeEffect: 'Stored in memory array.'
    },
    {
      lineNum: 12,
      code: "  ]);",
      category: 'state',
      summary: 'Closes initial state array.',
      deepDive: 'End of useState initialization.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 13,
      code: "  const [filterDept, setFilterDept] = useState<string>('ALL');",
      category: 'state',
      summary: 'State variable holding the active branch filter.',
      deepDive: 'Allows instant client-side switching between ALL, CSE, ISE, and ECE.',
      runtimeEffect: 'Allocates string state cell in React fiber.'
    },
    {
      lineNum: 14,
      code: "",
      category: 'handler',
      summary: 'Separation line before event handlers.',
      deepDive: 'None.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 15,
      code: "  // ES6 Spread Operator: Appends new student immutably",
      category: 'es6',
      summary: 'Comment explaining array spread immutability.',
      deepDive: 'Never use roster.push()! Always use [...prev, newStudent].',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 16,
      code: "  const handleAddStudent = () => {",
      category: 'handler',
      summary: 'Arrow function handler for adding new students.',
      deepDive: 'ES6 arrow function syntax preserves lexical scope.',
      runtimeEffect: 'Function created in scope.'
    },
    {
      lineNum: 17,
      code: "    setRoster(prev => [...prev, newStudent]);",
      category: 'es6',
      summary: 'Creates a brand new array reference in RAM with all previous items plus newStudent.',
      deepDive: 'Because prev !== next, React shallow equality detects the change instantly and re-renders in <0.3ms.',
      runtimeEffect: 'Allocates a new memory address (e.g., 0x24C0) in RAM.'
    },
    {
      lineNum: 18,
      code: "  };",
      category: 'handler',
      summary: 'Closes handleAddStudent handler.',
      deepDive: 'End of handler.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 19,
      code: "",
      category: 'es6',
      summary: 'Separation line.',
      deepDive: 'None.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 20,
      code: "  // ES6 Array.prototype.map(): Immutably updates student",
      category: 'es6',
      summary: 'Comment explaining immutable mapping.',
      deepDive: '.map() visits every item and returns a brand-new array without modifying the original.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 21,
      code: "  const handleIncrementAttendance = (id: string) => {",
      category: 'handler',
      summary: 'Handler that updates a specific student attendance count.',
      deepDive: 'Accepts student USN ID and finds the matching student to update.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 22,
      code: "    setRoster(prev => prev.map(s =>",
      category: 'es6',
      summary: 'Applies .map() to return a transformed array.',
      deepDive: 'Pure functional transformation pattern.',
      runtimeEffect: 'Iterates array items in memory.'
    },
    {
      lineNum: 23,
      code: "      s.id === id ? { ...s, attendance: s.attendance + 1 } : s",
      category: 'es6',
      summary: 'ES6 Object Spread: creates a copy with incremented attendance; leaves other students untouched.',
      deepDive: 'Only the matched student gets a new object copy. Unmatched students keep their existing memory references.',
      runtimeEffect: 'Updates attendance in sub-milliseconds without document reloads.'
    },
    {
      lineNum: 24,
      code: "    ));",
      category: 'es6',
      summary: 'Closes the .map() setter invocation.',
      deepDive: 'Completes state dispatch.',
      runtimeEffect: 'Dispatches update to React scheduler.'
    },
    {
      lineNum: 25,
      code: "  };",
      category: 'handler',
      summary: 'Closes handleIncrementAttendance.',
      deepDive: 'None.',
      runtimeEffect: 'None.'
    },
    {
      lineNum: 26,
      code: "}",
      category: 'jsx',
      summary: 'Closes StudentDirectoryManager component.',
      deepDive: 'Completed self-contained module.',
      runtimeEffect: 'None.'
    }
  ];

  const handleSelectLine = (num: number) => {
    setActiveLine(num);
    setVisitedLines(prev => new Set(prev).add(num));
  };

  const activeLineData = codeLines.find(l => l.lineNum === activeLine) || codeLines[0];

  const handleAddInPreview = () => {
    const newId = `1JB22CS0${roster.length + 50}`;
    const names = ['Divya Ramesh', 'Girish Gowda', 'Harini K', 'Imran Khan', 'Jyothi P'];
    const newStudent: StudentRecord = {
      id: newId,
      name: names[roster.length % names.length],
      dept: roster.length % 2 === 0 ? 'CSE' : 'ISE',
      attendance: 1,
      status: 'Present & Verified'
    };
    setRoster(prev => [...prev, newStudent]);
    setRefId(prev => prev + 1);
    setLastAction(`Added ${newStudent.name} via immutable spread [...roster, newStudent]`);
  };

  const handleIncrementAttendanceInPreview = (id: string) => {
    setRoster(prev => prev.map(s =>
      s.id === id
        ? { ...s, attendance: s.attendance + 1, status: 'Present & Verified' }
        : s
    ));
    setRefId(prev => prev + 1);
    const target = roster.find(s => s.id === id);
    setLastAction(`Incremented attendance for ${target?.name || id} via immutable .map()`);
  };

  const displayedStudents = filterDept === 'ALL'
    ? roster
    : roster.filter(s => s.dept === filterDept);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* ===================================================================== */}
      {/* HEADER: MODULE 02 CODE STUDIO                                         */}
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
              DAY 01 / MODULE 02 &bull; CODE LAB
            </span>
            <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; ES6+ Immutability & Modern State Mechanics</span>
          </div>

          <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
            Interactive Code Walkthrough: Student Directory Manager
          </h1>
          <p style={{ fontSize: '14px', color: '#475569', margin: 0, lineHeight: '1.5', maxWidth: '820px' }}>
            Extending Module 1: We take Aditya Rao's student attendance tracker and manage an entire roster using ES6+ spread, destructuring, and immutable transformations. Click any line on the left to inspect, and run live on the right.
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
                  StudentDirectoryManager.tsx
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
                      color: isSelected ? '#ffffff' : line.category === 'es6' ? '#fdba74' : line.category === 'handler' ? '#93c5fd' : line.category === 'type' ? '#c084fc' : '#cbd5e1',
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
                backgroundColor: activeLineData.category === 'es6' ? '#ea580c' : '#0284c7',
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
                  🧠 ES6+ Architectural Explanation:
                </span>
                <p style={{ fontSize: '13px', color: '#1e293b', margin: '2px 0 0 0', lineHeight: '1.5' }}>
                  {activeLineData.deepDive}
                </p>
              </div>

              <div>
                <span style={{ fontSize: '11.5px', fontWeight: 800, color: '#15803d', textTransform: 'uppercase' }}>
                  ⚡ Memory & React Runtime Effect:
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
                  Live Component Sandbox &bull; &lt;StudentDirectoryManager /&gt;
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
                ● React State Active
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
                      SJBIT Student Directory
                    </h3>
                    <div style={{ fontSize: '11.5px', color: '#64748b' }}>
                      Linked to Module 1: Aditya Rao (1JB22CS045)
                    </div>
                  </div>
                  <button
                    onClick={handleAddInPreview}
                    style={{
                      backgroundColor: '#f69322',
                      color: '#ffffff',
                      border: 'none',
                      padding: '7px 12px',
                      borderRadius: '6px',
                      fontWeight: 800,
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    + Add Student (Spread)
                  </button>
                </div>

                {/* Filter Tabs */}
                <div style={{ display: 'flex', gap: '6px', marginBottom: '12px' }}>
                  {['ALL', 'CSE', 'ISE', 'ECE'].map(dept => (
                    <button
                      key={dept}
                      onClick={() => setFilterDept(dept)}
                      style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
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

                {/* Student Cards */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '240px', overflowY: 'auto' }}>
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
                          onClick={() => handleIncrementAttendanceInPreview(student.id)}
                          style={{
                            backgroundColor: '#ffffff',
                            border: '1px solid #cbd5e1',
                            padding: '4px 8px',
                            borderRadius: '5px',
                            fontSize: '11px',
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          +1 Attendance
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* TELEMETRY BAR */}
            <div style={{
              backgroundColor: '#f8fafc',
              borderTop: '1px solid #e2e8f0',
              padding: '12px 16px'
            }}>
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#475569', textTransform: 'uppercase', marginBottom: '6px' }}>
                ⚡ ES6+ Memory & Immutability Telemetry
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', marginBottom: '8px' }}>
                <div style={{ backgroundColor: '#ffffff', padding: '6px 8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '10px', color: '#64748b' }}>Memory Pointer</div>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#16a34a' }}>0x{refId}F4</div>
                </div>
                <div style={{ backgroundColor: '#ffffff', padding: '6px 8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '10px', color: '#64748b' }}>Mutation Count</div>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#0284c7' }}>0 (Pure)</div>
                </div>
                <div style={{ backgroundColor: '#ffffff', padding: '6px 8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '10px', color: '#64748b' }}>Active Students</div>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#ea580c' }}>{roster.length}</div>
                </div>
              </div>

              <div style={{ fontSize: '11.5px', color: '#166534', backgroundColor: '#f0fdf4', padding: '6px 10px', borderRadius: '6px', border: '1px solid #bbf7d0' }}>
                ✓ {lastAction}
              </div>
            </div>
          </div>

          {/* MODULE 2 COMPLETION MILESTONE */}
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
                    {isCompleted ? 'Module 02 Mastered & Completed!' : 'Module 02 Mastery Milestone'}
                  </h3>
                  <div style={{ fontSize: '11.5px', color: '#64748b' }}>
                    {isCompleted ? 'ES6+ Spread, Immutability & Modern Operators verified.' : 'Explore lines and run the live directory to complete.'}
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
                <span>Explored Concept Page: Reference Equality & Immutability Pillars</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ color: visitedLines.size >= 5 ? '#16a34a' : '#ea580c', fontWeight: 800 }}>
                  {visitedLines.size >= 5 ? '✓' : '○'}
                </span>
                <span>Inspected Line-by-Line Code ({visitedLines.size} of {codeLines.length} lines viewed)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ color: refId > 101 ? '#16a34a' : '#ea580c', fontWeight: 800 }}>
                  {refId > 101 ? '✓' : '○'}
                </span>
                <span>Executed immutable spread and .map() in live preview ({refId - 100} operations)</span>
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
                Mark Module 02 Complete & Unlock Module 03 🏆
              </button>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ fontSize: '12.5px', color: '#166534', fontWeight: 600 }}>
                  🎉 Excellent progress! You have mastered ES6+ Immutability, Spread, and Pure Array Transformations.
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
                  Proceed to Module 03: JSX & Dynamic Rendering &rarr;
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
