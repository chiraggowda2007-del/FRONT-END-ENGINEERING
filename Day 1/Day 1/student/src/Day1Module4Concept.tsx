import React, { useState } from 'react';

interface Day1Module4ConceptProps {
  onNext: () => void;
}

export const Day1Module4Concept: React.FC<Day1Module4ConceptProps> = ({ onNext }) => {
  // --------------------------------------------------------------------------
  // SECTION A STATE (Hook Question)
  // --------------------------------------------------------------------------
  const [hookAnswer, setHookAnswer] = useState<'crash' | 'compile' | null>(null);

  // --------------------------------------------------------------------------
  // SECTION B STATE (Dynamic vs Static Type Comparison)
  // --------------------------------------------------------------------------
  const [archTab, setArchTab] = useState<'javascript' | 'typescript'>('typescript');
  const [typedProperty, setTypedProperty] = useState<'attendance' | 'attendence'>('attendence');
  const [jsEvaluated, setJsEvaluated] = useState<boolean>(false);

  // --------------------------------------------------------------------------
  // SECTION C STATE (4 Core TypeScript Pillars)
  // --------------------------------------------------------------------------
  const [selectedPillar, setSelectedPillar] = useState<string>('unions');

  // --------------------------------------------------------------------------
  // SECTION D STATE (Mini Interactive Experiment - Linking Modules 1, 2, 3)
  // --------------------------------------------------------------------------
  const [selectedDept, setSelectedDept] = useState<string>('CSE');
  const [testAttendance, setTestAttendance] = useState<number>(85);
  const [customStatus, setCustomStatus] = useState<string>('present');
  const [compilerError, setCompilerError] = useState<string | null>(null);
  const [typeValidationLog, setTypeValidationLog] = useState<string | null>(null);

  // --------------------------------------------------------------------------
  // SECTION E STATE (5 Diverse Question Types)
  // --------------------------------------------------------------------------
  const [quizStep, setQuizStep] = useState<number>(1);
  const [qAnswers, setQAnswers] = useState<Record<number, string>>({});

  // Pillars detail dictionary
  const pillarsInfo: Record<string, { title: string; syntax: string; whyNeeded: string; reactUsage: string }> = {
    unions: {
      title: '1. Union Types & Literal Types',
      syntax: "type Department = 'CSE' | 'ISE' | 'ECE' | 'AI&DS';",
      whyNeeded: 'Limits a variable to an exact set of valid values, completely eliminating runtime typos or unexpected string values.',
      reactUsage: 'Used extensively for button variants, theme modes ("light" | "dark"), and HTTP states ("idle" | "loading" | "success" | "error").'
    },
    interfaces: {
      title: '2. Interfaces & Structural Typing',
      syntax: 'interface StudentProfile { id: string; name: string; attendance: number; }',
      whyNeeded: 'Enforces strict data contracts across your application. TypeScript uses "duck typing"—if an object has the required shape, it matches.',
      reactUsage: 'Defines React component props (e.g. interface StudentCardProps) and API response payloads so components receive guaranteed data shapes.'
    },
    typeGuards: {
      title: '3. Type Narrowing & Custom Type Guards',
      syntax: 'function isEligible(s: Student): s is EnrolledStudent { return s.attendance >= 75; }',
      whyNeeded: 'Allows TypeScript to safely refine a broad type into a more specific type inside an if-statement without unsafe type casting.',
      reactUsage: 'Safely differentiates between success responses and error objects returned from API calls before rendering UI.'
    },
    generics: {
      title: '4. Generics & Utility Types',
      syntax: 'type ReadonlyStudent = Readonly<StudentProfile>;\ninterface ApiResponse<T> { data: T; }',
      whyNeeded: 'Enables reusable functions and interfaces that work with any data type while preserving strict type safety without resorting to "any".',
      reactUsage: 'Powers React hooks like useState<Student[]>([]) and utility types like Partial<T>, Pick<T, K>, and Record<Dept, number>.'
    }
  };

  const handleTestTypoCheck = (prop: 'attendance' | 'attendence') => {
    setTypedProperty(prop);
    setJsEvaluated(true);
  };

  const handleDeptChange = (dept: string) => {
    setSelectedDept(dept);
    if (dept === 'MECHANICAL') {
      setCompilerError("TS2322: Type '\"MECHANICAL\"' is not assignable to type 'Department'. Allowed: 'CSE' | 'ISE' | 'ECE' | 'AI&DS'.");
      setTypeValidationLog("❌ Compile Failed: Union type contract violated.");
    } else {
      setCompilerError(null);
      setTypeValidationLog(`✅ Validated: Department '${dept}' satisfies Department union contract.`);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', width: '100%', boxSizing: 'border-box' }}>
      
      {/* ===================================================================== */}
      {/* SECTION A: Hook the Student                                           */}
      {/* ===================================================================== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.08em', backgroundColor: '#fff7ed', padding: '4px 10px', borderRadius: '6px' }}>
            Day 01 &bull; Module 04
          </span>
          <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Static Typing & Structural Contracts</span>
        </div>

        <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', margin: '4px 0 12px 0' }}>
          Why does JavaScript let you ship typos to production?
        </h1>
        <p style={{ fontSize: '15px', color: '#475569', lineHeight: '1.6', margin: '0 0 24px 0' }}>
          In pure JavaScript, <code style={{ backgroundColor: '#f1f5f9', padding: '2px 6px', borderRadius: '4px', color: '#0f172a' }}>student.attendence</code> (with a typo) evaluates to <code style={{ color: '#dc2626', fontWeight: 700 }}>undefined</code> silently. 
          The code compiles, tests pass, and it only crashes when an end user clicks a button in production. Let's see how TypeScript's compile-time contract stops bugs at authoring time.
        </p>

        {/* Interactive Hook Question Card */}
        <div style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '20px 24px'
        }}>
          <p style={{ fontSize: '14.5px', fontWeight: 700, color: '#1e293b', margin: '0 0 14px 0' }}>
            🤔 Interactive Check: When does pure JavaScript tell you that you misspelled a variable name?
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setHookAnswer('crash')}
              style={{
                flex: '1 1 240px',
                padding: '12px 18px',
                borderRadius: '10px',
                border: hookAnswer === 'crash' ? '2px solid #ea580c' : '1px solid #cbd5e1',
                backgroundColor: hookAnswer === 'crash' ? '#fff7ed' : '#ffffff',
                color: '#0f172a',
                fontWeight: 700,
                fontSize: '13.5px',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              Option A: At runtime in the user's browser (or crashes silently with <code style={{ color: '#dc2626' }}>undefined</code>).
            </button>
            <button
              onClick={() => setHookAnswer('compile')}
              style={{
                flex: '1 1 240px',
                padding: '12px 18px',
                borderRadius: '10px',
                border: hookAnswer === 'compile' ? '2px solid #cbd5e1' : '1px solid #cbd5e1',
                backgroundColor: hookAnswer === 'compile' ? '#f1f5f9' : '#ffffff',
                color: '#475569',
                fontWeight: 600,
                fontSize: '13.5px',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              Option B: While you are typing it in your text editor before saving.
            </button>
          </div>

          {hookAnswer && (
            <div style={{
              marginTop: '16px',
              padding: '14px 18px',
              borderRadius: '8px',
              backgroundColor: hookAnswer === 'crash' ? '#ecfdf5' : '#fef2f2',
              border: `1px solid ${hookAnswer === 'crash' ? '#a7f3d0' : '#fecaca'}`,
              fontSize: '13.5px',
              lineHeight: '1.5',
              color: hookAnswer === 'crash' ? '#065f46' : '#991b1b'
            }}>
              {hookAnswer === 'crash' ? (
                <>
                  <strong>🎯 Spot on!</strong> Pure JavaScript is dynamically typed—it has zero build-time type awareness. It only evaluates properties when code executes. TypeScript acts as a strict compile-time guardrail that catches typos, wrong shapes, and missing fields in your IDE before code ever runs.
                </>
              ) : (
                <>
                  <strong>⚠️ That is only true if you use TypeScript!</strong> Pure JavaScript editors cannot detect whether <code style={{ color: '#991b1b' }}>user.attendence</code> is intentional or a typo without static type definitions.
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* SECTION B: Architecture Comparison                                    */}
      {/* ===================================================================== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>
              Two Approaches to Code Safety
            </h2>
            <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
              Dynamic runtime roulette vs. static structural contracts with zero runtime overhead.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '6px', backgroundColor: '#f1f5f9', padding: '4px', borderRadius: '10px' }}>
            <button
              onClick={() => setArchTab('javascript')}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
                backgroundColor: archTab === 'javascript' ? '#ffffff' : 'transparent',
                color: archTab === 'javascript' ? '#dc2626' : '#64748b',
                boxShadow: archTab === 'javascript' ? '0 2px 4px rgba(0,0,0,0.06)' : 'none'
              }}
            >
              Plain JavaScript (Dynamic)
            </button>
            <button
              onClick={() => setArchTab('typescript')}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
                backgroundColor: archTab === 'typescript' ? '#2563eb' : 'transparent',
                color: archTab === 'typescript' ? '#ffffff' : '#64748b',
                boxShadow: archTab === 'typescript' ? '0 2px 4px rgba(0,0,0,0.06)' : 'none'
              }}
            >
              TypeScript (Static Safety)
            </button>
          </div>
        </div>

        {/* Visual Interactive Simulator */}
        <div style={{
          backgroundColor: '#0f172a',
          borderRadius: '12px',
          padding: '20px',
          color: '#f8fafc',
          fontFamily: 'Consolas, Monaco, monospace',
          fontSize: '13.5px',
          lineHeight: '1.6'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #334155', paddingBottom: '12px', marginBottom: '16px' }}>
            <span style={{ color: archTab === 'typescript' ? '#38bdf8' : '#f87171', fontWeight: 700 }}>
              {archTab === 'typescript' ? '📄 StudentValidator.ts (TypeScript 5.x Engine)' : '📄 StudentValidator.js (Standard Node/V8)'}
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => handleTestTypoCheck('attendance')}
                style={{
                  padding: '4px 10px',
                  borderRadius: '6px',
                  border: '1px solid #475569',
                  backgroundColor: typedProperty === 'attendance' ? '#1e293b' : 'transparent',
                  color: typedProperty === 'attendance' ? '#38bdf8' : '#94a3b8',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                Access: student.attendance
              </button>
              <button
                onClick={() => handleTestTypoCheck('attendence')}
                style={{
                  padding: '4px 10px',
                  borderRadius: '6px',
                  border: '1px solid #475569',
                  backgroundColor: typedProperty === 'attendence' ? '#1e293b' : 'transparent',
                  color: typedProperty === 'attendence' ? '#f87171' : '#94a3b8',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                Access: student.attendence (Typo)
              </button>
            </div>
          </div>

          <div style={{ backgroundColor: '#1e293b', borderRadius: '8px', padding: '16px', marginBottom: '16px' }}>
            {archTab === 'typescript' ? (
              <>
                <div style={{ color: '#94a3b8' }}>// 1. Strict Contract (Interface)</div>
                <div><span style={{ color: '#f43f5e' }}>interface</span> <span style={{ color: '#38bdf8' }}>StudentProfile</span> {'{'}</div>
                <div style={{ paddingLeft: '18px' }}><span style={{ color: '#e2e8f0' }}>id:</span> <span style={{ color: '#38bdf8' }}>string</span>;</div>
                <div style={{ paddingLeft: '18px' }}><span style={{ color: '#e2e8f0' }}>name:</span> <span style={{ color: '#38bdf8' }}>string</span>;</div>
                <div style={{ paddingLeft: '18px' }}><span style={{ color: '#e2e8f0' }}>attendance:</span> <span style={{ color: '#38bdf8' }}>number</span>;</div>
                <div>{'}'}</div>
                <br />
                <div style={{ color: '#94a3b8' }}>// 2. Property Access Check</div>
                <div>
                  <span style={{ color: '#f43f5e' }}>const</span> student: <span style={{ color: '#38bdf8' }}>StudentProfile</span> = {'{'} id: <span style={{ color: '#a3e635' }}>"1JB22CS045"</span>, name: <span style={{ color: '#a3e635' }}>"Aditya Rao"</span>, attendance: <span style={{ color: '#f59e0b' }}>85</span> {'}'};
                </div>
                <div style={{ marginTop: '8px' }}>
                  console.log(student.
                  <span style={{
                    color: typedProperty === 'attendence' ? '#ef4444' : '#38bdf8',
                    textDecoration: typedProperty === 'attendence' ? 'wavy underline red' : 'none',
                    fontWeight: 700
                  }}>
                    {typedProperty}
                  </span>
                  );
                </div>
              </>
            ) : (
              <>
                <div style={{ color: '#94a3b8' }}>// 1. Pure Dynamic Object (No Contracts)</div>
                <div>
                  <span style={{ color: '#f43f5e' }}>const</span> student = {'{'} id: <span style={{ color: '#a3e635' }}>"1JB22CS045"</span>, name: <span style={{ color: '#a3e635' }}>"Aditya Rao"</span>, attendance: <span style={{ color: '#f59e0b' }}>85</span> {'}'};
                </div>
                <div style={{ marginTop: '8px' }}>
                  console.log(student.{typedProperty});
                </div>
              </>
            )}
          </div>

          {/* Diagnostic Console Box */}
          <div style={{
            padding: '12px 16px',
            borderRadius: '6px',
            backgroundColor: archTab === 'typescript' && typedProperty === 'attendence' ? 'rgba(239, 68, 68, 0.15)' : '#020617',
            border: `1px solid ${archTab === 'typescript' && typedProperty === 'attendence' ? '#ef4444' : '#334155'}`,
            fontSize: '12.5px'
          }}>
            <span style={{ color: '#94a3b8' }}>Diagnostic Console: </span>
            {archTab === 'typescript' ? (
              typedProperty === 'attendence' ? (
                <span style={{ color: '#f87171' }}>
                  ❌ <strong>TS2551</strong>: Property 'attendence' does not exist on type 'StudentProfile'. Did you mean 'attendance'? (Compile Error: Build Blocked).
                </span>
              ) : (
                <span style={{ color: '#4ade80' }}>
                  ✅ <strong>TS0000</strong>: Zero diagnostics. Type checked perfectly. Inferred type: number (Value: 85).
                </span>
              )
            ) : (
              typedProperty === 'attendence' ? (
                <span style={{ color: '#fbbf24' }}>
                  ⚠️ Runtime Output: <code style={{ color: '#f87171' }}>undefined</code>. (No warning during development! Bug reaches production).
                </span>
              ) : (
                <span style={{ color: '#4ade80' }}>
                  Runtime Output: 85.
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* SECTION C: 4 Pillars of TypeScript in Modern React                    */}
      {/* ===================================================================== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
          The 4 Pillars of TypeScript in Production React
        </h2>
        <p style={{ fontSize: '14px', color: '#64748b', margin: '0 0 20px 0' }}>
          Click each pillar to discover how enterprise engineering teams eliminate bugs and construct bulletproof UI components.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '10px', marginBottom: '20px' }}>
          {Object.entries(pillarsInfo).map(([key, item]) => (
            <button
              key={key}
              onClick={() => setSelectedPillar(key)}
              style={{
                padding: '12px 14px',
                borderRadius: '10px',
                border: selectedPillar === key ? '2px solid #2563eb' : '1px solid #e2e8f0',
                backgroundColor: selectedPillar === key ? '#eff6ff' : '#f8fafc',
                color: selectedPillar === key ? '#1d4ed8' : '#334155',
                fontWeight: 700,
                fontSize: '13px',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.15s ease'
              }}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Selected Pillar Inspection Card */}
        <div style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #cbd5e1',
          borderRadius: '12px',
          padding: '24px'
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: '0 0 10px 0' }}>
            {pillarsInfo[selectedPillar].title}
          </h3>
          
          <div style={{ backgroundColor: '#0f172a', padding: '12px 16px', borderRadius: '8px', color: '#38bdf8', fontFamily: 'monospace', fontSize: '13px', marginBottom: '16px', whiteSpace: 'pre-wrap' }}>
            {pillarsInfo[selectedPillar].syntax}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
            <div style={{ backgroundColor: '#ffffff', padding: '14px 18px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, color: '#2563eb', textTransform: 'uppercase' }}>Why It Matters</span>
              <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: '1.5', margin: '6px 0 0 0' }}>
                {pillarsInfo[selectedPillar].whyNeeded}
              </p>
            </div>
            <div style={{ backgroundColor: '#ffffff', padding: '14px 18px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, color: '#059669', textTransform: 'uppercase' }}>React Engineering Usage</span>
              <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: '1.5', margin: '6px 0 0 0' }}>
                {pillarsInfo[selectedPillar].reactUsage}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* SECTION D: Mini Interactive Experiment (Linking Modules 1, 2, 3)     */}
      {/* ===================================================================== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <span style={{ fontSize: '11px', fontWeight: 800, color: '#ea580c', textTransform: 'uppercase', backgroundColor: '#fff7ed', padding: '3px 8px', borderRadius: '6px' }}>
            Hands-on Experiment
          </span>
          <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Linking Aditya Rao (Module 1, 2, 3) to Strict Type Contracts</span>
        </div>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>
          Interactive Type Contract Validator
        </h2>
        <p style={{ fontSize: '14px', color: '#64748b', margin: '0 0 20px 0' }}>
          Try selecting valid union types versus triggering a compile-time type assignment error.
        </p>

        {/* Experiment Playground */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
          backgroundColor: '#f8fafc',
          padding: '24px',
          borderRadius: '12px',
          border: '1px solid #e2e8f0'
        }}>
          {/* Controls */}
          <div>
            <label style={{ fontSize: '12.5px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '6px' }}>
              Select Department (Union Contract: 'CSE' | 'ISE' | 'ECE' | 'AI&DS')
            </label>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' }}>
              {['CSE', 'ISE', 'ECE', 'AI&DS', 'MECHANICAL'].map(d => (
                <button
                  key={d}
                  onClick={() => handleDeptChange(d)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: selectedDept === d ? (d === 'MECHANICAL' ? '2px solid #ef4444' : '2px solid #2563eb') : '1px solid #cbd5e1',
                    backgroundColor: selectedDept === d ? (d === 'MECHANICAL' ? '#fee2e2' : '#eff6ff') : '#ffffff',
                    color: selectedDept === d ? (d === 'MECHANICAL' ? '#dc2626' : '#1d4ed8') : '#475569',
                    fontWeight: 700,
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  {d === 'MECHANICAL' ? '⚠️ MECHANICAL (Invalid)' : d}
                </button>
              ))}
            </div>

            <label style={{ fontSize: '12.5px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '6px' }}>
              Attendance: {testAttendance}% (Type: number)
            </label>
            <input
              type="range"
              min="40"
              max="100"
              value={testAttendance}
              onChange={(e) => setTestAttendance(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#f69322', marginBottom: '16px' }}
            />

            <label style={{ fontSize: '12.5px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '6px' }}>
              Attendance Status (Union: 'present' | 'absent' | 'late')
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              {(['present', 'absent', 'late'] as const).map(s => (
                <button
                  key={s}
                  onClick={() => setCustomStatus(s)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: customStatus === s ? '2px solid #059669' : '1px solid #cbd5e1',
                    backgroundColor: customStatus === s ? '#ecfdf5' : '#ffffff',
                    color: customStatus === s ? '#065f46' : '#475569',
                    fontWeight: 700,
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Student Profile Live Object Card */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '10px',
            padding: '18px',
            border: compilerError ? '2px solid #ef4444' : '1px solid #cbd5e1',
            boxShadow: '0 2px 6px rgba(0,0,0,0.03)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>
                Typed Object Preview
              </span>
              <span style={{
                fontSize: '11px',
                fontWeight: 800,
                padding: '3px 8px',
                borderRadius: '6px',
                backgroundColor: compilerError ? '#fee2e2' : '#ecfdf5',
                color: compilerError ? '#dc2626' : '#059669'
              }}>
                {compilerError ? 'Type Error' : 'Valid Contract'}
              </span>
            </div>

            <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>
              Aditya Rao <span style={{ fontSize: '12.5px', color: '#64748b', fontWeight: 600 }}>• 1JB22CS045</span>
            </h4>
            <div style={{ fontSize: '13px', color: '#475569', display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '10px' }}>
              <div>Department: <strong style={{ color: compilerError ? '#dc2626' : '#2563eb' }}>{selectedDept}</strong></div>
              <div>Attendance: <strong>{testAttendance}%</strong> {testAttendance >= 75 ? '✅ Eligible for Exam' : '⚠️ Attendance Condonation Needed'}</div>
              <div>Status: <span style={{ textTransform: 'capitalize', fontWeight: 700, color: '#059669' }}>{customStatus}</span></div>
            </div>

            {compilerError && (
              <div style={{ marginTop: '14px', padding: '10px 12px', borderRadius: '6px', backgroundColor: '#fef2f2', border: '1px solid #fecaca', fontSize: '12px', color: '#991b1b', fontFamily: 'monospace' }}>
                {compilerError}
              </div>
            )}
            {typeValidationLog && !compilerError && (
              <div style={{ marginTop: '14px', padding: '10px 12px', borderRadius: '6px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', fontSize: '12px', color: '#166534' }}>
                {typeValidationLog}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* SECTION E: Knowledge Checkpoint (5 Diverse Question Types)            */}
      {/* ===================================================================== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Module 04 Knowledge Checkpoint
            </span>
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '2px 0 0 0' }}>
              Verify Your TypeScript Mastery (Question {quizStep} of 5)
            </h2>
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            {[1, 2, 3, 4, 5].map(step => (
              <div
                key={step}
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 800,
                  backgroundColor: quizStep === step ? '#f69322' : qAnswers[step] ? '#10b981' : '#f1f5f9',
                  color: quizStep === step || qAnswers[step] ? '#ffffff' : '#64748b'
                }}
              >
                {step}
              </div>
            ))}
          </div>
        </div>

        {/* Question 1: MCQ (Structural Typing) */}
        {quizStep === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              1. Multiple Choice: What does "Structural Typing" (Duck Typing) mean in TypeScript?
            </p>
            {[
              { id: 'A', text: 'An object must explicitly extend a named class or interface using the "implements" keyword.' },
              { id: 'B', text: 'Two types are compatible if they possess the same shape/members, regardless of explicit names.' },
              { id: 'C', text: 'TypeScript forces you to write code that only runs in Google Chrome.' }
            ].map(opt => (
              <button
                key={opt.id}
                onClick={() => setQAnswers({ ...qAnswers, 1: opt.id })}
                style={{
                  padding: '12px 18px',
                  borderRadius: '10px',
                  border: qAnswers[1] === opt.id ? (opt.id === 'B' ? '2px solid #10b981' : '2px solid #ef4444') : '1px solid #cbd5e1',
                  backgroundColor: qAnswers[1] === opt.id ? (opt.id === 'B' ? '#ecfdf5' : '#fef2f2') : '#ffffff',
                  color: '#0f172a',
                  fontWeight: 600,
                  fontSize: '13.5px',
                  textAlign: 'left',
                  cursor: 'pointer'
                }}
              >
                <strong>{opt.id}.</strong> {opt.text}
              </button>
            ))}
            {qAnswers[1] && (
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: qAnswers[1] === 'B' ? '#ecfdf5' : '#fef2f2', color: qAnswers[1] === 'B' ? '#065f46' : '#991b1b', fontSize: '13px' }}>
                {qAnswers[1] === 'B' ? '✅ Correct! TypeScript cares about the shape (members and properties) rather than nominal inheritance.' : '❌ Incorrect. TypeScript uses structural typing: if an object has id, name, and attendance, it satisfies StudentProfile regardless of class name.'}
              </div>
            )}
          </div>
        )}

        {/* Question 2: True/False (Type Erasure) */}
        {quizStep === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              2. True or False: TypeScript type annotations (like : string, interface, type) remain in the final JavaScript bundle and consume user CPU at runtime.
            </p>
            {[
              { id: 'T', text: 'True: Types are validated at runtime in the browser.' },
              { id: 'F', text: 'False: TypeScript undergoes complete "Type Erasure"—all types are stripped during build, leaving pure fast JavaScript.' }
            ].map(opt => (
              <button
                key={opt.id}
                onClick={() => setQAnswers({ ...qAnswers, 2: opt.id })}
                style={{
                  padding: '12px 18px',
                  borderRadius: '10px',
                  border: qAnswers[2] === opt.id ? (opt.id === 'F' ? '2px solid #10b981' : '2px solid #ef4444') : '1px solid #cbd5e1',
                  backgroundColor: qAnswers[2] === opt.id ? (opt.id === 'F' ? '#ecfdf5' : '#fef2f2') : '#ffffff',
                  color: '#0f172a',
                  fontWeight: 600,
                  fontSize: '13.5px',
                  textAlign: 'left',
                  cursor: 'pointer'
                }}
              >
                <strong>{opt.id === 'T' ? 'True' : 'False'}:</strong> {opt.text}
              </button>
            ))}
            {qAnswers[2] && (
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: qAnswers[2] === 'F' ? '#ecfdf5' : '#fef2f2', color: qAnswers[2] === 'F' ? '#065f46' : '#991b1b', fontSize: '13px' }}>
                {qAnswers[2] === 'F' ? '✅ Correct! Type erasure means 100% compile-time safety with ZERO runtime speed penalty or bundle overhead.' : '❌ Incorrect. TypeScript types exist purely at compile-time and are completely erased during the build process.'}
              </div>
            )}
          </div>
        )}

        {/* Question 3: Bug Diagnosis */}
        {quizStep === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              3. Code Diagnosis: Identify why the compiler flags an error on line 4:
            </p>
            <div style={{ backgroundColor: '#0f172a', padding: '12px 16px', borderRadius: '8px', color: '#f8fafc', fontFamily: 'monospace', fontSize: '13px' }}>
              <div>1: type Status = 'active' | 'graduated';</div>
              <div>2: interface Student {'{'} name: string; status: Status; {'}'}</div>
              <div>3: const s: Student = {'{'}</div>
              <div>4:   name: "Aditya", status: "Active" // ⚠️ TS2322 Error</div>
              <div>5: {'}'};</div>
            </div>
            {[
              { id: 'A', text: 'Property "status" is uppercase ("Active") instead of literal union string ("active").' },
              { id: 'B', text: 'The interface is missing a semicolon after status: Status.' },
              { id: 'C', text: 'Aditya should be inside backticks instead of double quotes.' }
            ].map(opt => (
              <button
                key={opt.id}
                onClick={() => setQAnswers({ ...qAnswers, 3: opt.id })}
                style={{
                  padding: '12px 18px',
                  borderRadius: '10px',
                  border: qAnswers[3] === opt.id ? (opt.id === 'A' ? '2px solid #10b981' : '2px solid #ef4444') : '1px solid #cbd5e1',
                  backgroundColor: qAnswers[3] === opt.id ? (opt.id === 'A' ? '#ecfdf5' : '#fef2f2') : '#ffffff',
                  color: '#0f172a',
                  fontWeight: 600,
                  fontSize: '13.5px',
                  textAlign: 'left',
                  cursor: 'pointer'
                }}
              >
                <strong>{opt.id}.</strong> {opt.text}
              </button>
            ))}
            {qAnswers[3] && (
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: qAnswers[3] === 'A' ? '#ecfdf5' : '#fef2f2', color: qAnswers[3] === 'A' ? '#065f46' : '#991b1b', fontSize: '13px' }}>
                {qAnswers[3] === 'A' ? '✅ Spot on! Literal types are case-sensitive. TypeScript prevents subtle case-mismatch bugs.' : '❌ Look closely at the casing of "Active" vs \'active\'.'}
              </div>
            )}
          </div>
        )}

        {/* Question 4: Type Guard Matching */}
        {quizStep === 4 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              4. Type Guard Predicate: What does the return type <code style={{ color: '#2563eb' }}>item is Student</code> signify in a function signature?
            </p>
            {[
              { id: 'A', text: 'It converts the variable item into a JavaScript boolean primitive.' },
              { id: 'B', text: 'It is a custom Type Predicate that instructs TypeScript compiler to narrow item to Student inside an if-statement if true.' },
              { id: 'C', text: 'It deletes all non-student properties from the memory heap.' }
            ].map(opt => (
              <button
                key={opt.id}
                onClick={() => setQAnswers({ ...qAnswers, 4: opt.id })}
                style={{
                  padding: '12px 18px',
                  borderRadius: '10px',
                  border: qAnswers[4] === opt.id ? (opt.id === 'B' ? '2px solid #10b981' : '2px solid #ef4444') : '1px solid #cbd5e1',
                  backgroundColor: qAnswers[4] === opt.id ? (opt.id === 'B' ? '#ecfdf5' : '#fef2f2') : '#ffffff',
                  color: '#0f172a',
                  fontWeight: 600,
                  fontSize: '13.5px',
                  textAlign: 'left',
                  cursor: 'pointer'
                }}
              >
                <strong>{opt.id}.</strong> {opt.text}
              </button>
            ))}
            {qAnswers[4] && (
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: qAnswers[4] === 'B' ? '#ecfdf5' : '#fef2f2', color: qAnswers[4] === 'B' ? '#065f46' : '#991b1b', fontSize: '13px' }}>
                {qAnswers[4] === 'B' ? '✅ Exactly! Custom type predicates allow TypeScript to narrow unknown or union types with full IntelliSense.' : '❌ Incorrect. "item is Student" is a type predicate used for type narrowing.'}
              </div>
            )}
          </div>
        )}

        {/* Question 5: Interface vs Type Alias */}
        {quizStep === 5 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              5. Architectural Best Practice: When defining React component Props, which construct is commonly preferred in modern codebases?
            </p>
            {[
              { id: 'A', text: 'interface (e.g. interface StudentCardProps { ... }) for clear object contracts with extends capability.' },
              { id: 'B', text: 'any (e.g. const StudentCard: React.FC<any>) to bypass all type checks.' },
              { id: 'C', text: 'Never use types in React components.' }
            ].map(opt => (
              <button
                key={opt.id}
                onClick={() => setQAnswers({ ...qAnswers, 5: opt.id })}
                style={{
                  padding: '12px 18px',
                  borderRadius: '10px',
                  border: qAnswers[5] === opt.id ? (opt.id === 'A' ? '2px solid #10b981' : '2px solid #ef4444') : '1px solid #cbd5e1',
                  backgroundColor: qAnswers[5] === opt.id ? (opt.id === 'A' ? '#ecfdf5' : '#fef2f2') : '#ffffff',
                  color: '#0f172a',
                  fontWeight: 600,
                  fontSize: '13.5px',
                  textAlign: 'left',
                  cursor: 'pointer'
                }}
              >
                <strong>{opt.id}.</strong> {opt.text}
              </button>
            ))}
            {qAnswers[5] && (
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: qAnswers[5] === 'A' ? '#ecfdf5' : '#fef2f2', color: qAnswers[5] === 'A' ? '#065f46' : '#991b1b', fontSize: '13px' }}>
                {qAnswers[5] === 'A' ? '✅ Correct! Interfaces provide clean extensibility, clear compiler error messages, and are the industry standard for React props.' : '❌ Avoid "any" at all costs—it turns off the type checker!'}
              </div>
            )}
          </div>
        )}

        {/* Checkpoint Navigation Footer */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', paddingTop: '16px', borderTop: '1px solid #e2e8f0' }}>
          <button
            onClick={() => setQuizStep(Math.max(1, quizStep - 1))}
            disabled={quizStep === 1}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              backgroundColor: '#ffffff',
              color: '#475569',
              cursor: quizStep === 1 ? 'not-allowed' : 'pointer',
              fontSize: '13px',
              fontWeight: 700,
              opacity: quizStep === 1 ? 0.5 : 1
            }}
          >
            &larr; Previous Question
          </button>

          <span style={{ fontSize: '13px', color: '#64748b', fontWeight: 600 }}>
            {Object.keys(qAnswers).length} of 5 Completed
          </span>

          {quizStep < 5 ? (
            <button
              onClick={() => setQuizStep(quizStep + 1)}
              style={{
                padding: '8px 18px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#2563eb',
                color: '#ffffff',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 700
              }}
            >
              Next Question &rarr;
            </button>
          ) : (
            <button
              onClick={onNext}
              style={{
                padding: '8px 18px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#059669',
                color: '#ffffff',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 700
              }}
            >
              Finish & Go to Code Lab &rarr;
            </button>
          )}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* SECTION F: Key Takeaways                                              */}
      {/* ===================================================================== */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '16px'
      }}>
        <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>🛡️</span>
          <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>1. Compile-Time Shield</h4>
          <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            Catch spelling mistakes, null pointer errors, and wrong arguments while you code in VS Code before testing.
          </p>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>🦆</span>
          <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>2. Structural Typing</h4>
          <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            Shapes dictate compatibility, not class hierarchy. Extra fields are welcomed as long as required contract fields exist.
          </p>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>⚡</span>
          <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>3. Zero Runtime Cost</h4>
          <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            Types are completely erased during Vite build. You get maximum developer safety with 100% pure native JavaScript runtime speed.
          </p>
        </div>
      </div>

      {/* CTA to Step 2 */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '24px 32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 12px rgba(0,0,0,0.02)'
      }}>
        <div>
          <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>
            Ready to explore production-grade TypeScript code?
          </h3>
          <p style={{ fontSize: '13.5px', color: '#64748b', margin: 0 }}>
            Inspect the live Typed Student Registry with interactive line-by-line annotations and live type guards.
          </p>
        </div>
        <button
          onClick={onNext}
          style={{
            padding: '12px 24px',
            borderRadius: '10px',
            border: 'none',
            background: 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)',
            color: '#ffffff',
            fontSize: '14px',
            fontWeight: 800,
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(246, 147, 34, 0.3)',
            whiteSpace: 'nowrap'
          }}
        >
          Enter Module 04 Code Lab &rarr;
        </button>
      </div>

    </div>
  );
};
