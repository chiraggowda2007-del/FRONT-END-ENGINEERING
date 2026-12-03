import React, { useState } from 'react';
import { TypedStudentRegistry } from './TypedStudentRegistry';

interface Day1Module4CodeWalkthroughProps {
  onPrev: () => void;
  onNextModule: () => void;
}

interface CodeLineExplanation {
  lineNum: number;
  code: string;
  category: 'type' | 'interface' | 'guard' | 'state' | 'handler' | 'jsx';
  summary: string;
  deepDive: string;
  runtimeEffect: string;
}

export const Day1Module4CodeWalkthrough: React.FC<Day1Module4CodeWalkthroughProps> = ({
  onPrev,
  onNextModule
}) => {
  // Walkthrough viewer state
  const [activeLine, setActiveLine] = useState<number>(3);
  const [visitedLines, setVisitedLines] = useState<Set<number>>(new Set([1, 2, 3]));
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Structural Typing Demonstration state (Right Screen)
  const [includeExtraField, setIncludeExtraField] = useState<boolean>(false);
  const [structuralCheckLog, setStructuralCheckLog] = useState<string>('Structural Typing: Ready to verify object shapes.');

  const standaloneSourceCode = `import React, { useState } from 'react';

// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 04: TypeScript Essentials: Static Types & Structural Typing
// Extends Modules 1, 2 & 3: Strict contracts, unions & custom type guards!
// ============================================================================

// 1. Literal Union Types
export type Department = 'CSE' | 'ISE' | 'ECE' | 'AI&DS';
export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

// 2. Strict Structural Contract (Interface)
export interface EnrolledStudent {
  readonly id: string; // Readonly ensures USN cannot be reassigned
  name: string;
  department: Department; // Must strictly match the Department union
  attendancePercentage: number;
  status: AttendanceStatus;
  email?: string; // Optional field
}

// 3. Custom Type Guard with Type Predicate
export function isExamEligible(student: EnrolledStudent): boolean {
  return student.attendancePercentage >= 75;
}

// 4. Strongly Typed React Component
export const TypedStudentRegistry: React.FC = () => {
  const [students, setStudents] = useState<EnrolledStudent[]>([
    { id: '1JB22CS045', name: 'Aditya Rao (Mod 1-3 Anchor)', department: 'CSE', attendancePercentage: 88, status: 'present' },
    { id: '1JB22CS012', name: 'Bhavana Sharma', department: 'ISE', attendancePercentage: 82, status: 'present' },
    { id: '1JB22CS089', name: 'Chetan Kumar', department: 'ECE', attendancePercentage: 64, status: 'late' }
  ]);

  const [filterDept, setFilterDept] = useState<Department | 'ALL'>('ALL');

  const handleToggleStatus = (id: string, newStatus: AttendanceStatus) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status: newStatus } : s));
  };

  return (
    <div>
      {/* Typed UI Rendered Here */}
    </div>
  );
};
`;

  // Line-by-line detailed explanation dictionary
  const codeLines: CodeLineExplanation[] = [
    {
      lineNum: 1,
      code: "import React, { useState } from 'react';",
      category: 'type',
      summary: 'Import React runtime and the useState generic hook',
      deepDive: 'TypeScript imports React types alongside runtime functions. useState<T> accepts a generic type parameter that guarantees state shape.',
      runtimeEffect: 'Initializes the React module environment with strict JSX element type bindings.'
    },
    {
      lineNum: 2,
      code: "// 1. Literal Union Types",
      category: 'type',
      summary: 'Header comment introducing domain union types',
      deepDive: 'Union types represent a value that can be one of several exact string literals.',
      runtimeEffect: 'Comments are stripped completely during compilation.'
    },
    {
      lineNum: 3,
      code: "export type Department = 'CSE' | 'ISE' | 'ECE' | 'AI&DS';",
      category: 'type',
      summary: 'Define literal union type for accredited college branches',
      deepDive: "Restricts the department field to these 4 exact strings. Attempting to assign 'CIVIL' or 'MECHANICAL' triggers a TS2322 compile error.",
      runtimeEffect: 'Zero runtime code emitted; guarantees IntelliSense auto-complete in VS Code.'
    },
    {
      lineNum: 4,
      code: "export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';",
      category: 'type',
      summary: 'Define union type for allowed daily attendance states',
      deepDive: 'Provides type exhaustion in switch statements and prevents casing mistakes like "Present" vs "present".',
      runtimeEffect: 'Enforces compile-time boundaries without adding a single byte to the JavaScript bundle.'
    },
    {
      lineNum: 5,
      code: "// 2. Strict Structural Contract (Interface)",
      category: 'interface',
      summary: 'Header comment introducing the student contract',
      deepDive: 'Interfaces define the shape that JavaScript objects must satisfy.',
      runtimeEffect: 'Erased at compile time.'
    },
    {
      lineNum: 6,
      code: "export interface EnrolledStudent {",
      category: 'interface',
      summary: 'Declare EnrolledStudent structural interface',
      deepDive: 'Unlike traditional Java/C++ classes, TypeScript uses structural typing (duck typing). Any object with these fields satisfies this interface.',
      runtimeEffect: 'Establishes a compile-time type symbol in the TypeScript compiler AST.'
    },
    {
      lineNum: 7,
      code: "  readonly id: string; // Readonly ensures USN cannot be reassigned",
      category: 'interface',
      summary: 'Readonly student USN identifier',
      deepDive: 'The readonly modifier prevents accidental reassignment: student.id = "other" throws TS2540 compile error.',
      runtimeEffect: 'Protects critical primary key integrity at compile time.'
    },
    {
      lineNum: 8,
      code: "  name: string;",
      category: 'interface',
      summary: 'Student full legal name',
      deepDive: 'Requires a string primitive. Passing null or undefined will be flagged if strictNullChecks is enabled.',
      runtimeEffect: 'Enforces non-nullable string contract.'
    },
    {
      lineNum: 9,
      code: "  department: Department; // Must strictly match the Department union",
      category: 'interface',
      summary: 'Department property bound to Department union',
      deepDive: 'Composes the Department union into the interface, ensuring cross-type synchronization across the entire codebase.',
      runtimeEffect: 'Locks department to the 4 valid branch literals.'
    },
    {
      lineNum: 10,
      code: "  attendancePercentage: number;",
      category: 'interface',
      summary: 'Attendance percentage as a numeric value',
      deepDive: 'Represents calculated attendance. Used later by type guards to compute eligibility.',
      runtimeEffect: 'Enforces numeric operations and prevents string concatenation bugs like "85" + 5 = "855".'
    },
    {
      lineNum: 11,
      code: "  status: AttendanceStatus;",
      category: 'interface',
      summary: 'Current attendance status bound to union',
      deepDive: 'Links attendance status to the union literal, preventing invalid states.',
      runtimeEffect: 'Guarantees reliable status badge rendering.'
    },
    {
      lineNum: 12,
      code: "  email?: string; // Optional field",
      category: 'interface',
      summary: 'Optional email property using Elvis operator (?)',
      deepDive: 'The question mark (?) denotes that email can be string | undefined. Objects without an email property are still valid.',
      runtimeEffect: 'Allows partial records without compiler complaints.'
    },
    {
      lineNum: 13,
      code: "}",
      category: 'interface',
      summary: 'Closing interface bracket',
      deepDive: 'Completes the EnrolledStudent structural shape definition.',
      runtimeEffect: 'Interface definition finalized in compiler memory.'
    },
    {
      lineNum: 14,
      code: "// 3. Custom Type Guard with Type Predicate",
      category: 'guard',
      summary: 'Header comment introducing type guards',
      deepDive: 'Type guards allow runtime checks to communicate with compile-time type narrowing.',
      runtimeEffect: 'Comments stripped.'
    },
    {
      lineNum: 15,
      code: "export function isExamEligible(student: EnrolledStudent): boolean {",
      category: 'guard',
      summary: 'Pure function evaluating university exam eligibility threshold',
      deepDive: 'Accepts an EnrolledStudent contract and tests whether their attendance meets VTU 75% minimum requirements.',
      runtimeEffect: 'Emits a lightweight JavaScript boolean function in the final bundle.'
    },
    {
      lineNum: 16,
      code: "  return student.attendancePercentage >= 75;",
      category: 'guard',
      summary: 'Comparison expression returning true or false',
      deepDive: 'Pure comparison logic with zero side effects. Used in both JSX rendering and business logic validation.',
      runtimeEffect: 'Evaluates numeric threshold at runtime in 0.001ms.'
    },
    {
      lineNum: 17,
      code: "}",
      category: 'guard',
      summary: 'Closing type guard bracket',
      deepDive: 'Completes the isExamEligible function block.',
      runtimeEffect: 'Function registered on scope.'
    },
    {
      lineNum: 18,
      code: "// 4. Strongly Typed React Component",
      category: 'jsx',
      summary: 'Header comment introducing React component',
      deepDive: 'Combines React Functional Component type React.FC with generic state typing.',
      runtimeEffect: 'Comments stripped.'
    },
    {
      lineNum: 19,
      code: "export const TypedStudentRegistry: React.FC = () => {",
      category: 'jsx',
      summary: 'Declare TypedStudentRegistry functional component',
      deepDive: 'React.FC provides strict typing for children, displayName, and return type (ReactNode | null).',
      runtimeEffect: 'Component constructor mounted into React fiber tree.'
    },
    {
      lineNum: 20,
      code: "  const [students, setStudents] = useState<EnrolledStudent[]>([",
      category: 'state',
      summary: 'Initialize students array with explicit generic parameter <EnrolledStudent[]>',
      deepDive: 'Passing <EnrolledStudent[]> guarantees that setStudents will reject any object that does not conform to the EnrolledStudent interface.',
      runtimeEffect: 'Allocates immutable student state array in component fiber.'
    },
    {
      lineNum: 21,
      code: "    { id: '1JB22CS045', name: 'Aditya Rao (Mod 1-3 Anchor)', department: 'CSE', attendancePercentage: 88, status: 'present' },",
      category: 'state',
      summary: 'Seed initial record: Aditya Rao linking Modules 1, 2, and 3',
      deepDive: 'Satisfies all required properties of EnrolledStudent without type errors.',
      runtimeEffect: 'Renders Aditya Rao as primary verified student.'
    },
    {
      lineNum: 22,
      code: "    { id: '1JB22CS012', name: 'Bhavana Sharma', department: 'ISE', attendancePercentage: 82, status: 'present' },",
      category: 'state',
      summary: 'Seed second student: Bhavana Sharma in ISE',
      deepDive: 'Demonstrates multi-branch student management.',
      runtimeEffect: 'Renders second student card.'
    },
    {
      lineNum: 23,
      code: "    { id: '1JB22CS089', name: 'Chetan Kumar', department: 'ECE', attendancePercentage: 64, status: 'late' }",
      category: 'state',
      summary: 'Seed third student: Chetan Kumar with sub-75% attendance',
      deepDive: 'Provides realistic test case for the isExamEligible type guard condonation alert.',
      runtimeEffect: 'Renders Chetan Kumar with red condonation required badge.'
    },
    {
      lineNum: 24,
      code: "  ]);",
      category: 'state',
      summary: 'Close useState initializer array',
      deepDive: 'Completes initial state definition.',
      runtimeEffect: 'State initialization locked.'
    },
    {
      lineNum: 25,
      code: "  const [filterDept, setFilterDept] = useState<Department | 'ALL'>('ALL');",
      category: 'state',
      summary: 'Typed department filter state combining union with string literal',
      deepDive: "Uses Department | 'ALL' union so filterDept can only hold valid department names or 'ALL'.",
      runtimeEffect: 'Prevents invalid filter state transitions.'
    },
    {
      lineNum: 26,
      code: "  const handleToggleStatus = (id: string, newStatus: AttendanceStatus) => {",
      category: 'handler',
      summary: 'Type-safe event handler receiving AttendanceStatus literal union',
      deepDive: 'The parameter newStatus is typed as AttendanceStatus, rejecting arbitrary strings.',
      runtimeEffect: 'Handler dispatches state update on user click.'
    },
    {
      lineNum: 27,
      code: "    setStudents(prev => prev.map(s => s.id === id ? { ...s, status: newStatus } : s));",
      category: 'handler',
      summary: 'Immutable state update using spread operator with type preservation',
      deepDive: 'Preserves EnrolledStudent shape while immutably updating status. TypeScript verifies { ...s, status: newStatus } satisfies EnrolledStudent.',
      runtimeEffect: 'Triggers instant Virtual DOM re-render without full page reload.'
    },
    {
      lineNum: 28,
      code: "  };",
      category: 'handler',
      summary: 'Close handleToggleStatus function',
      deepDive: 'Ends updater function scope.',
      runtimeEffect: 'Function ready to execute.'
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

  const handleTestStructuralTyping = () => {
    setIncludeExtraField(!includeExtraField);
    if (!includeExtraField) {
      setStructuralCheckLog('✅ Structural Typing Pass: Object contains extra property { gpa: 9.4 }. TypeScript accepts it because all required EnrolledStudent contract fields are present!');
    } else {
      setStructuralCheckLog('Structural Typing: Back to standard EnrolledStudent shape.');
    }
  };

  const activeLineData = codeLines.find(l => l.lineNum === activeLine) || codeLines[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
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
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '0.05em', backgroundColor: '#eff6ff', padding: '4px 10px', borderRadius: '6px' }}>
              Day 1 &bull; Module 04 Interactive Code Lab
            </span>
            <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Structural Contracts & Type Narrowing</span>
          </div>
          <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>
            Typed Student Registry: Line-by-Line Code Inspector
          </h2>
          <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
            Click each line on the left to inspect its deep-dive contract rules and observe its live effect on the right.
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
              📁 src/TypedStudentRegistry.tsx (28 Lines)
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
                    backgroundColor: isSelected ? 'rgba(37, 99, 235, 0.35)' : 'transparent',
                    borderLeft: isSelected ? '3px solid #38bdf8' : '3px solid transparent',
                    color: isSelected ? '#ffffff' : isVisited ? '#e2e8f0' : '#94a3b8',
                    transition: 'all 0.1s ease'
                  }}
                >
                  <span style={{
                    width: '32px',
                    color: isSelected ? '#38bdf8' : '#64748b',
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
                      : line.code.includes('interface') || line.code.includes('type ')
                      ? '#f43f5e'
                      : line.code.includes('export') || line.code.includes('function') || line.code.includes('const')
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
              <span style={{ fontSize: '11px', fontWeight: 800, color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Line {activeLineData.lineNum} Analysis &bull; {activeLineData.category.toUpperCase()}
              </span>
              <span style={{ fontSize: '11px', color: '#a3e635', backgroundColor: 'rgba(163, 230, 53, 0.1)', padding: '2px 8px', borderRadius: '4px' }}>
                Strict Type Checked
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
              borderLeft: '3px solid #f69322',
              fontSize: '12px',
              color: '#f8fafc'
            }}>
              <strong style={{ color: '#f69322' }}>Runtime Effect:</strong> {activeLineData.runtimeEffect}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Live Output Sandbox & Structural Typing Lab */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Structural Typing Benchmark Card */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            padding: '20px 24px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
              <div>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#2563eb', textTransform: 'uppercase' }}>
                  Structural Typing Test Bench
                </span>
                <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: '2px 0 0 0' }}>
                  Duck Typing Verification
                </h4>
              </div>
              <button
                onClick={handleTestStructuralTyping}
                style={{
                  padding: '7px 14px',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: includeExtraField ? '#059669' : '#2563eb',
                  color: '#ffffff',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {includeExtraField ? '✓ Extra Property Added' : '+ Add Extra Property (gpa: 9.4)'}
              </button>
            </div>

            <p style={{ fontSize: '13px', color: '#64748b', margin: '0 0 10px 0' }}>
              Passes an object with unexpected extra properties to demonstrate that TypeScript verifies shape compatibility rather than strict class names.
            </p>

            <div style={{
              padding: '8px 12px',
              borderRadius: '6px',
              backgroundColor: includeExtraField ? '#ecfdf5' : '#f8fafc',
              border: `1px solid ${includeExtraField ? '#a7f3d0' : '#e2e8f0'}`,
              fontSize: '12px',
              color: includeExtraField ? '#065f46' : '#475569',
              fontFamily: 'monospace'
            }}>
              {structuralCheckLog}
            </div>
          </div>

          {/* Live Component Render */}
          <TypedStudentRegistry />

          {/* Module 4 Mastery Milestone */}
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
                Module 04 Code Lab Mastery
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
                &larr; Back to Module 04 Concept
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
                Next Module (Module 05) &rarr;
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
