import React, { useState } from 'react';

interface Day1Module2ConceptProps {
  onNext: () => void;
}

export const Day1Module2Concept: React.FC<Day1Module2ConceptProps> = ({ onNext }) => {
  // --------------------------------------------------------------------------
  // SECTION A STATE (Hook Question)
  // --------------------------------------------------------------------------
  const [hookAnswer, setHookAnswer] = useState<'missed' | 'reloaded' | null>(null);

  // --------------------------------------------------------------------------
  // SECTION B STATE (Mutation vs Immutability Interactive Demo)
  // --------------------------------------------------------------------------
  const [archTab, setArchTab] = useState<'mutation' | 'immutable'>('immutable');
  const [mutationList, setMutationList] = useState<string[]>(['Aditya Rao (Mod 1)', 'Bhavana S']);
  const [mutationMsg, setMutationMsg] = useState<string>('Array reference: 0x10A4 (Unchanged)');
  const [immutableList, setImmutableList] = useState<string[]>(['Aditya Rao (Mod 1)', 'Bhavana S']);
  const [immutableRefId, setImmutableRefId] = useState<number>(1);
  const [immutablePulsing, setImmutablePulsing] = useState<boolean>(false);

  // --------------------------------------------------------------------------
  // SECTION C STATE (Pillars Explorer)
  // --------------------------------------------------------------------------
  const [selectedPillar, setSelectedPillar] = useState<string>('spread');

  // --------------------------------------------------------------------------
  // SECTION D STATE (Mini Interactive Experiment)
  // --------------------------------------------------------------------------
  const [roster, setRoster] = useState<{ id: string; name: string; dept: string; attendance: number }[]>([
    { id: '1JB22CS045', name: 'Aditya Rao (Mod 1 Student)', dept: 'CSE', attendance: 3 },
    { id: '1JB22CS012', name: 'Bhavana Sharma', dept: 'ISE', attendance: 2 }
  ]);
  const [experimentLog, setExperimentLog] = useState<string | null>(null);
  const [lastOpType, setLastOpType] = useState<'spread' | 'map' | 'filter' | null>(null);

  // --------------------------------------------------------------------------
  // SECTION E STATE (5 Diverse Question Types)
  // --------------------------------------------------------------------------
  const [quizStep, setQuizStep] = useState<number>(1);
  const [qAnswers, setQAnswers] = useState<Record<number, string>>({});

  // Pillars detail dictionary
  const pillarsInfo: Record<string, { title: string; syntax: string; whyNeeded: string; reactUsage: string }> = {
    spread: {
      title: 'Spread Operator (...)',
      syntax: '[...oldArray, newItem]  |  { ...oldObj, key: newVal }',
      whyNeeded: 'Creates a shallow copy in a new memory reference instead of mutating the original container in-place.',
      reactUsage: 'React checks if (prev !== next). Without a new reference, React assumes data never changed and skips re-rendering!'
    },
    destructuring: {
      title: 'Destructuring Assignment',
      syntax: 'const { name, usn, attendance } = student;',
      whyNeeded: 'Unpacks properties directly from objects or arrays into distinct, readable local variables.',
      reactUsage: 'Extracts props cleanly inside component parameters: function StudentCard({ name, attendance }) { ... }'
    },
    mapFilter: {
      title: 'Immutable Methods (.map & .filter)',
      syntax: 'list.map(item => ...)  |  list.filter(item => item.dept === "CSE")',
      whyNeeded: 'Never mutates the original list. Always returns a brand new transformed array.',
      reactUsage: 'Powers dynamic JSX list rendering: {students.map(s => <StudentCard key={s.id} {...s} />)}'
    },
    arrowFunctions: {
      title: 'Arrow Functions & Scope',
      syntax: 'const handleClick = () => { setAttendance(prev => prev + 1); };',
      whyNeeded: 'Provides concise inline function syntax and preserves lexical this binding without manual .bind(this).',
      reactUsage: 'Standard syntax for all React event listeners, functional state setters, and hook callbacks.'
    }
  };

  const handleTestMutation = () => {
    // Intentionally mutating the array reference directly to demonstrate the bug
    const arr = mutationList;
    arr.push(`Student #${arr.length + 1}`);
    setMutationMsg(`⚠️ Mutated in-place! Memory: 0x10A4 (Reference identical -> React misses update!)`);
  };

  const handleTestImmutableSpread = () => {
    setImmutablePulsing(true);
    setImmutableList(prev => [...prev, `Student #${prev.length + 1}`]);
    setImmutableRefId(id => id + 1);
    setTimeout(() => setImmutablePulsing(false), 300);
  };

  const handleExperimentAdd = () => {
    const newId = `1JB22CS0${roster.length + 50}`;
    const names = ['Chetan Kumar', 'Deepa Nair', 'Farhan Ali', 'Gitanjali M'];
    const randomName = names[roster.length % names.length];
    setRoster(prev => [...prev, { id: newId, name: randomName, dept: 'CSE', attendance: 1 }]);
    setLastOpType('spread');
    setExperimentLog(`Immutable Array Spread: [...roster, newStudent] -> Created new array reference with ${roster.length + 1} items.`);
  };

  const handleExperimentIncrementAll = () => {
    setRoster(prev => prev.map(s => ({ ...s, attendance: s.attendance + 1 })));
    setLastOpType('map');
    setExperimentLog(`Immutable .map(): Visited all students and spread updated attendance without in-place mutation.`);
  };

  const handleExperimentReset = () => {
    setRoster([
      { id: '1JB22CS045', name: 'Aditya Rao (Mod 1 Student)', dept: 'CSE', attendance: 3 },
      { id: '1JB22CS012', name: 'Bhavana Sharma', dept: 'ISE', attendance: 2 }
    ]);
    setLastOpType(null);
    setExperimentLog('Roster reset to initial Module 1 linked state.');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>

      {/* ===================================================================== */}
      {/* SECTION A: HOOK THE STUDENT                                           */}
      {/* ===================================================================== */}
      <section style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '28px 32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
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
            DAY 01 / MODULE 02
          </span>
          <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Interactive Concept Discovery</span>
        </div>

        <h1 style={{ fontSize: '26px', fontWeight: 800, color: '#0f172a', margin: '4px 0 10px 0' }}>
          Why does React demand ES6+ Immutability?
        </h1>
        <p style={{ fontSize: '15px', color: '#475569', margin: 0, lineHeight: '1.6', maxWidth: '860px' }}>
          In Module 1, we learned that React only re-renders components when state changes. But <em>how</em> does React know that your state changed? It performs a lightning-fast shallow reference check. Let's explore why modern ES6+ operators are essential.
        </p>

        {/* Hook Question Box */}
        <div style={{
          marginTop: '22px',
          backgroundColor: '#f8fafc',
          borderRadius: '14px',
          padding: '22px',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
            <span style={{ fontSize: '18px' }}>🤔</span>
            <span style={{ fontSize: '14.5px', fontWeight: 800, color: '#0f172a' }}>
              Think for a moment: What happens if you push a student into an existing array using <code>studentList.push(newStudent)</code>?
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
            <button
              onClick={() => setHookAnswer('reloaded')}
              style={{
                padding: '14px 18px',
                borderRadius: '10px',
                border: hookAnswer === 'reloaded' ? '2px solid #dc2626' : '1px solid #cbd5e1',
                backgroundColor: hookAnswer === 'reloaded' ? '#fef2f2' : '#ffffff',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ fontWeight: 800, fontSize: '13.5px', color: '#0f172a', marginBottom: '4px' }}>
                Option A: React detects it instantly
              </div>
              <div style={{ fontSize: '12px', color: '#64748b', lineHeight: '1.4' }}>
                React re-scans the entire array item-by-item and automatically updates the screen.
              </div>
            </button>

            <button
              onClick={() => setHookAnswer('missed')}
              style={{
                padding: '14px 18px',
                borderRadius: '10px',
                border: hookAnswer === 'missed' ? '2px solid #16a34a' : '1px solid #cbd5e1',
                backgroundColor: hookAnswer === 'missed' ? '#f0fdf4' : '#ffffff',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ fontWeight: 800, fontSize: '13.5px', color: '#0f172a', marginBottom: '4px' }}>
                Option B: React completely misses the update!
              </div>
              <div style={{ fontSize: '12px', color: '#64748b', lineHeight: '1.4' }}>
                Because the array's memory address never changed (old === new), React skips the re-render.
              </div>
            </button>
          </div>

          {/* Feedback */}
          {hookAnswer === 'missed' && (
            <div style={{
              marginTop: '16px',
              backgroundColor: '#dcfce7',
              border: '1px solid #86efac',
              borderRadius: '8px',
              padding: '12px 16px',
              fontSize: '13.5px',
              color: '#166534'
            }}>
              <strong>✓ Exactly right!</strong> React checks <code>prevList === nextList</code>. Mutating in-place preserves the old memory pointer, so React thinks nothing changed. To trigger a re-render, you must create a new reference using the ES6 spread operator: <code>[...studentList, newStudent]</code>!
            </div>
          )}

          {hookAnswer === 'reloaded' && (
            <div style={{
              marginTop: '16px',
              backgroundColor: '#fee2e2',
              border: '1px solid #fca5a5',
              borderRadius: '8px',
              padding: '12px 16px',
              fontSize: '13.5px',
              color: '#991b1b'
            }}>
              <strong>Not quite!</strong> Checking every single item inside large arrays on every cycle would destroy browser performance. Instead, React uses fast shallow comparison. If the memory reference doesn't change, the UI freezes!
            </div>
          )}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION B: MUTATION VS IMMUTABILITY COMPARISON                        */}
      {/* ===================================================================== */}
      <section style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '28px 32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
          <div>
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              MEMORY REFERENCE MECHANICS
            </span>
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '2px 0 0 0' }}>
              Two approaches to data. One fatal flaw vs One optimal standard.
            </h2>
          </div>

          {/* Tab Switcher */}
          <div style={{
            display: 'flex',
            backgroundColor: '#f1f5f9',
            padding: '4px',
            borderRadius: '10px',
            border: '1px solid #e2e8f0'
          }}>
            <button
              onClick={() => setArchTab('mutation')}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: archTab === 'mutation' ? '#ffffff' : 'transparent',
                color: archTab === 'mutation' ? '#dc2626' : '#64748b',
                fontWeight: 800,
                fontSize: '12.5px',
                cursor: 'pointer',
                boxShadow: archTab === 'mutation' ? '0 2px 6px rgba(0,0,0,0.06)' : 'none',
                transition: 'all 0.15s ease'
              }}
            >
              🚫 Mutating Array (.push)
            </button>
            <button
              onClick={() => setArchTab('immutable')}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: archTab === 'immutable' ? '#ffffff' : 'transparent',
                color: archTab === 'immutable' ? '#16a34a' : '#64748b',
                fontWeight: 800,
                fontSize: '12.5px',
                cursor: 'pointer',
                boxShadow: archTab === 'immutable' ? '0 2px 6px rgba(0,0,0,0.06)' : 'none',
                transition: 'all 0.15s ease'
              }}
            >
              ⚡ ES6+ Spread ([...prev, item])
            </button>
          </div>
        </div>

        {/* Comparison Panels */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          
          {/* Left: Code & Concept */}
          <div style={{
            backgroundColor: archTab === 'mutation' ? '#fff1f2' : '#f0fdf4',
            border: archTab === 'mutation' ? '1px solid #fecdd3' : '1px solid #bbf7d0',
            borderRadius: '14px',
            padding: '20px'
          }}>
            <h3 style={{ fontSize: '16px', fontWeight: 800, color: archTab === 'mutation' ? '#9f1239' : '#166534', margin: '0 0 10px 0' }}>
              {archTab === 'mutation' ? 'Direct Mutation (Imperative Anti-Pattern)' : 'Immutable Spread (Declarative React Standard)'}
            </h3>

            <div style={{
              backgroundColor: '#0f172a',
              color: '#f8fafc',
              padding: '14px',
              borderRadius: '8px',
              fontFamily: 'monospace',
              fontSize: '12.5px',
              lineHeight: '1.6',
              marginBottom: '12px'
            }}>
              {archTab === 'mutation' ? (
                <>
                  <div style={{ color: '#ef4444' }}>// 🚫 BAD: Direct Mutation</div>
                  <div>students.push(newStudent);</div>
                  <div>setStudents(students);</div>
                  <div style={{ color: '#94a3b8', fontSize: '11px', marginTop: '6px' }}>// prev === next (TRUE) &rarr; React thinks no change!</div>
                </>
              ) : (
                <>
                  <div style={{ color: '#86efac' }}>// ⚡ GOOD: Immutable Spread</div>
                  <div>setStudents(prev =&gt; [...prev, newStudent]);</div>
                  <div style={{ color: '#94a3b8', fontSize: '11px', marginTop: '6px' }}>// prev === next (FALSE) &rarr; React triggers surgical delta patch!</div>
                </>
              )}
            </div>

            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: '#334155', lineHeight: '1.6' }}>
              {archTab === 'mutation' ? (
                <>
                  <li>Modifies the existing array buffer directly in RAM.</li>
                  <li>Memory pointer stays identical (e.g., <code>0x10A4</code>).</li>
                  <li>React's shallow equality check concludes nothing changed.</li>
                  <li><strong>Bug:</strong> Students report button clicks do not update the UI!</li>
                </>
              ) : (
                <>
                  <li>Allocates a brand new array reference in RAM (e.g., <code>0x28B0</code>).</li>
                  <li>React detects <code>prev !== next</code> instantaneously in &lt;0.1ms.</li>
                  <li>Guarantees predictable state transitions and pure rendering.</li>
                  <li>Enables Time-Travel debugging and undo/redo capabilities.</li>
                </>
              )}
            </ul>
          </div>

          {/* Right: Live Interactive Reference Simulator */}
          <div style={{
            backgroundColor: '#ffffff',
            border: '2px solid #e2e8f0',
            borderRadius: '14px',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '8px' }}>
                LIVE RUNTIME SIMULATOR
              </div>

              {archTab === 'mutation' ? (
                <div>
                  <div style={{
                    backgroundColor: '#fef2f2',
                    border: '1px solid #fecaca',
                    padding: '12px',
                    borderRadius: '8px',
                    fontSize: '12.5px',
                    color: '#991b1b',
                    marginBottom: '14px'
                  }}>
                    {mutationMsg}
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>
                    Array items in RAM: <strong>{mutationList.length}</strong> (Screen will NOT refresh!)
                  </div>
                </div>
              ) : (
                <div>
                  <div style={{
                    backgroundColor: immutablePulsing ? '#fff7ed' : '#f0fdf4',
                    border: immutablePulsing ? '2px solid #f69322' : '1px solid #bbf7d0',
                    padding: '12px',
                    borderRadius: '8px',
                    fontSize: '12.5px',
                    color: '#166534',
                    marginBottom: '14px',
                    transition: 'all 0.2s ease'
                  }}>
                    ✨ Brand New Memory Reference: <strong>0x{immutableRefId}9F4</strong> (Different pointer &rarr; React re-renders!)
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>
                    Items in React state: <strong>{immutableList.length}</strong> students
                  </div>
                </div>
              )}
            </div>

            <div style={{ marginTop: '16px' }}>
              {archTab === 'mutation' ? (
                <button
                  onClick={handleTestMutation}
                  style={{
                    width: '100%',
                    backgroundColor: '#dc2626',
                    color: '#ffffff',
                    border: 'none',
                    padding: '10px 16px',
                    borderRadius: '8px',
                    fontWeight: 800,
                    fontSize: '13px',
                    cursor: 'pointer'
                  }}
                >
                  ⚡ Trigger .push() Mutation
                </button>
              ) : (
                <button
                  onClick={handleTestImmutableSpread}
                  style={{
                    width: '100%',
                    backgroundColor: '#16a34a',
                    color: '#ffffff',
                    border: 'none',
                    padding: '10px 16px',
                    borderRadius: '8px',
                    fontWeight: 800,
                    fontSize: '13px',
                    cursor: 'pointer'
                  }}
                >
                  ⚡ Trigger Immutable Spread (+1)
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION C: 4 CORE ES6+ PILLARS FOR REACT                              */}
      {/* ===================================================================== */}
      <section style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '28px 32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
      }}>
        <div style={{ marginBottom: '18px' }}>
          <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            LANGUAGE FOUNDATIONS
          </span>
          <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '2px 0 6px 0' }}>
            The 4 ES6+ Pillars powering Modern React Components
          </h2>
          <p style={{ fontSize: '14.5px', color: '#475569', margin: 0, lineHeight: '1.6' }}>
            Click each pillar below to see how modern JavaScript syntax directly connects to component architecture.
          </p>
        </div>

        {/* 4 Clickable Pillar Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', marginBottom: '20px' }}>
          {[
            { id: 'spread', name: '1. Spread Operator (...)', badge: 'Immutability' },
            { id: 'destructuring', name: '2. Destructuring', badge: 'Props & State' },
            { id: 'mapFilter', name: '3. .map() & .filter()', badge: 'JSX Lists' },
            { id: 'arrowFunctions', name: '4. Arrow Functions', badge: 'Event Handlers' }
          ].map(p => (
            <button
              key={p.id}
              onClick={() => setSelectedPillar(p.id)}
              style={{
                padding: '14px 16px',
                borderRadius: '10px',
                border: selectedPillar === p.id ? '2px solid #f69322' : '1px solid #cbd5e1',
                backgroundColor: selectedPillar === p.id ? '#fff7ed' : '#f8fafc',
                cursor: 'pointer',
                textAlign: 'left',
                boxShadow: selectedPillar === p.id ? '0 2px 8px rgba(246, 147, 34, 0.15)' : 'none',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ fontSize: '13px', fontWeight: 800, color: selectedPillar === p.id ? '#ea580c' : '#0f172a' }}>
                {p.name}
              </div>
              <span style={{
                fontSize: '10.5px',
                fontWeight: 700,
                color: '#64748b',
                backgroundColor: '#ffffff',
                padding: '2px 6px',
                borderRadius: '4px',
                marginTop: '6px',
                display: 'inline-block',
                border: '1px solid #e2e8f0'
              }}>
                {p.badge}
              </span>
            </button>
          ))}
        </div>

        {/* Pillar Detail Box */}
        <div style={{
          backgroundColor: '#f8fafc',
          borderRadius: '12px',
          padding: '22px',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
            <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#0f172a', margin: 0 }}>
              {pillarsInfo[selectedPillar].title}
            </h3>
            <span style={{
              backgroundColor: '#0f172a',
              color: '#86efac',
              fontFamily: 'monospace',
              fontSize: '12px',
              padding: '4px 10px',
              borderRadius: '6px'
            }}>
              Syntax: {pillarsInfo[selectedPillar].syntax}
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px', marginTop: '12px' }}>
            <div style={{ backgroundColor: '#ffffff', padding: '14px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>
                Why Engineers Use It
              </div>
              <p style={{ fontSize: '13px', color: '#1e293b', margin: '4px 0 0 0', lineHeight: '1.5' }}>
                {pillarsInfo[selectedPillar].whyNeeded}
              </p>
            </div>

            <div style={{ backgroundColor: '#ffffff', padding: '14px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#ea580c', textTransform: 'uppercase' }}>
                How It Powers React
              </div>
              <p style={{ fontSize: '13px', color: '#1e293b', margin: '4px 0 0 0', lineHeight: '1.5' }}>
                {pillarsInfo[selectedPillar].reactUsage}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION D: MINI INTERACTIVE EXPERIMENT (LINKING MODULE 1)             */}
      {/* ===================================================================== */}
      <section style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '28px 32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
      }}>
        <div style={{ marginBottom: '18px' }}>
          <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            HANDS-ON LABORATORY
          </span>
          <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '2px 0 6px 0' }}>
            Let's see it in action: Managing the Student Roster
          </h2>
          <p style={{ fontSize: '14.5px', color: '#475569', margin: 0, lineHeight: '1.6' }}>
            Notice how our Module 1 student (<strong>Aditya Rao &bull; 1JB22CS045</strong>) is the anchor record! Test adding students with spread and incrementing attendance with <code>.map()</code>.
          </p>
        </div>

        {/* Live Mini Roster Sandbox */}
        <div style={{ backgroundColor: '#f8fafc', borderRadius: '14px', padding: '20px', border: '1px solid #e2e8f0' }}>
          
          {/* Action Toolbar */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px' }}>
            <button
              onClick={handleExperimentAdd}
              style={{
                backgroundColor: '#f69322',
                color: '#ffffff',
                border: 'none',
                padding: '9px 16px',
                borderRadius: '8px',
                fontWeight: 800,
                fontSize: '13px',
                cursor: 'pointer'
              }}
            >
              + Add Student (Spread [...prev, new])
            </button>

            <button
              onClick={handleExperimentIncrementAll}
              style={{
                backgroundColor: '#ffffff',
                color: '#0f172a',
                border: '1px solid #cbd5e1',
                padding: '9px 16px',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '13px',
                cursor: 'pointer'
              }}
            >
              + Increment Attendance (Immutable .map())
            </button>

            <button
              onClick={handleExperimentReset}
              style={{
                backgroundColor: '#f1f5f9',
                color: '#64748b',
                border: 'none',
                padding: '9px 14px',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '12.5px',
                cursor: 'pointer'
              }}
            >
              Reset ↺
            </button>
          </div>

          {/* Table of Roster Items */}
          <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', border: '1px solid #e2e8f0', overflow: 'hidden', marginBottom: '14px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr 1fr 1.2fr', padding: '10px 16px', backgroundColor: '#f1f5f9', fontSize: '11px', fontWeight: 800, color: '#475569', textTransform: 'uppercase' }}>
              <div>USN</div>
              <div>Student Name</div>
              <div>Dept</div>
              <div>Attendance (Mod 1 State)</div>
            </div>

            {roster.map(student => (
              <div
                key={student.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.2fr 1.8fr 1fr 1.2fr',
                  padding: '12px 16px',
                  borderTop: '1px solid #f1f5f9',
                  alignItems: 'center',
                  fontSize: '13px',
                  color: '#0f172a'
                }}
              >
                <div style={{ fontFamily: 'monospace', fontWeight: 700, color: '#ea580c' }}>
                  {student.id}
                </div>
                <div style={{ fontWeight: 600 }}>
                  {student.name}
                </div>
                <div>
                  <span style={{ fontSize: '11px', backgroundColor: '#e2e8f0', padding: '2px 6px', borderRadius: '4px', fontWeight: 700 }}>
                    {student.dept}
                  </span>
                </div>
                <div>
                  <span style={{
                    fontSize: '12px',
                    fontWeight: 800,
                    backgroundColor: '#dcfce7',
                    color: '#15803d',
                    padding: '3px 8px',
                    borderRadius: '6px'
                  }}>
                    {student.attendance} Sessions
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Real-time Operation Log */}
          {experimentLog && (
            <div style={{
              backgroundColor: '#f0fdf4',
              border: '1px solid #bbf7d0',
              borderRadius: '8px',
              padding: '10px 14px',
              fontSize: '12.5px',
              color: '#166534',
              fontFamily: 'monospace'
            }}>
              ✓ {experimentLog}
            </div>
          )}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION E: 5 DIVERSE QUESTION TYPES                                   */}
      {/* ===================================================================== */}
      <section style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '28px 32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
          <div>
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              CONCEPT VERIFICATION
            </span>
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '2px 0 0 0' }}>
              Have you understood ES6+ & Immutability?
            </h2>
          </div>

          {/* Question Pills */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            {[1, 2, 3, 4, 5].map(qNum => {
              const isCurrent = quizStep === qNum;
              const hasAnswered = !!qAnswers[qNum];
              return (
                <button
                  key={qNum}
                  onClick={() => setQuizStep(qNum)}
                  style={{
                    padding: '5px 12px',
                    borderRadius: '20px',
                    fontSize: '11px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    border: isCurrent ? '2px solid #f69322' : '1px solid #cbd5e1',
                    backgroundColor: isCurrent ? '#fff7ed' : hasAnswered ? '#f0fdf4' : '#f8fafc',
                    color: isCurrent ? '#ea580c' : hasAnswered ? '#16a34a' : '#64748b'
                  }}
                >
                  Q{qNum} {hasAnswered && '✓'}
                </button>
              );
            })}
          </div>
        </div>

        {/* QUESTION 1: CONCEPT MCQ */}
        {quizStep === 1 && (
          <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, backgroundColor: '#e0f2fe', color: '#0369a1', padding: '3px 8px', borderRadius: '4px' }}>
                TYPE: SHALLOW EQUALITY CHECK (MCQ)
              </span>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Question 1 of 5</span>
            </div>

            <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#0f172a', margin: '0 0 14px 0' }}>
              Why does React check memory references (prev === next) rather than deeply comparing every property?
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { id: 'A', text: 'A. Because deep recursive comparison of large object trees is too slow and destroys 60 FPS performance.' },
                { id: 'B', text: 'B. Because JavaScript does not support objects.' },
                { id: 'C', text: 'C. Because React only runs on backend servers.' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setQAnswers(prev => ({ ...prev, 1: opt.id }))}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: qAnswers[1] === opt.id ? (opt.id === 'A' ? '2px solid #16a34a' : '2px solid #dc2626') : '1px solid #cbd5e1',
                    backgroundColor: qAnswers[1] === opt.id ? (opt.id === 'A' ? '#f0fdf4' : '#fef2f2') : '#ffffff',
                    color: '#0f172a',
                    fontWeight: qAnswers[1] === opt.id ? 700 : 500,
                    fontSize: '13.5px',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  {opt.text}
                </button>
              ))}
            </div>

            {qAnswers[1] === 'A' && (
              <div style={{ marginTop: '14px', backgroundColor: '#dcfce7', border: '1px solid #86efac', padding: '12px', borderRadius: '8px', color: '#166534', fontSize: '13px' }}>
                <strong>✓ Correct!</strong> Comparing memory addresses takes 1 CPU operation (0.0001ms), making React blazingly fast.
                <div style={{ marginTop: '10px' }}>
                  <button onClick={() => setQuizStep(2)} style={{ backgroundColor: '#16a34a', color: '#ffffff', border: 'none', padding: '8px 16px', borderRadius: '6px', fontWeight: 800, fontSize: '12.5px', cursor: 'pointer' }}>
                    Proceed to Question 2 (True/False) &rarr;
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* QUESTION 2: TRUE / FALSE */}
        {quizStep === 2 && (
          <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, backgroundColor: '#fef3c7', color: '#92400e', padding: '3px 8px', borderRadius: '4px' }}>
                TYPE: TRUE OR FALSE (SPREAD OPERATOR)
              </span>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Question 2 of 5</span>
            </div>

            <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#0f172a', margin: '0 0 14px 0' }}>
              True or False: The expression <code>const updated = [...students, newStudent]</code> modifies the original <code>students</code> array.
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
              {[
                { id: 'TRUE', text: 'TRUE — It appends the item to the original array.' },
                { id: 'FALSE', text: 'FALSE — It creates a brand-new array and leaves the original untouched.' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setQAnswers(prev => ({ ...prev, 2: opt.id }))}
                  style={{
                    padding: '14px 18px',
                    borderRadius: '8px',
                    border: qAnswers[2] === opt.id ? (opt.id === 'FALSE' ? '2px solid #16a34a' : '2px solid #dc2626') : '1px solid #cbd5e1',
                    backgroundColor: qAnswers[2] === opt.id ? (opt.id === 'FALSE' ? '#f0fdf4' : '#fef2f2') : '#ffffff',
                    color: '#0f172a',
                    fontWeight: qAnswers[2] === opt.id ? 700 : 500,
                    fontSize: '13.5px',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  {opt.text}
                </button>
              ))}
            </div>

            {qAnswers[2] === 'FALSE' && (
              <div style={{ marginTop: '14px', backgroundColor: '#dcfce7', border: '1px solid #86efac', padding: '12px', borderRadius: '8px', color: '#166534', fontSize: '13px' }}>
                <strong>✓ Exactly right!</strong> Spread is non-destructive. The original array remains pristine in memory.
                <div style={{ marginTop: '10px' }}>
                  <button onClick={() => setQuizStep(3)} style={{ backgroundColor: '#16a34a', color: '#ffffff', border: 'none', padding: '8px 16px', borderRadius: '6px', fontWeight: 800, fontSize: '12.5px', cursor: 'pointer' }}>
                    Proceed to Question 3 (Debugging Scenario) &rarr;
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* QUESTION 3: DEBUGGING SCENARIO */}
        {quizStep === 3 && (
          <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, backgroundColor: '#f3e8ff', color: '#7e22ce', padding: '3px 8px', borderRadius: '4px' }}>
                TYPE: DEBUGGING SCENARIO
              </span>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Question 3 of 5</span>
            </div>

            <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#0f172a', margin: '0 0 14px 0' }}>
              Scenario: A student codes <code>userProfile.attendance = 5; setUserProfile(userProfile);</code>. The database updates, but the card on screen does not change. What is the bug?
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { id: 'A', text: 'A. Direct mutation kept the same object reference, so React believed no update occurred.' },
                { id: 'B', text: 'B. The computer ran out of memory.' },
                { id: 'C', text: 'C. React requires jQuery to update numbers.' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setQAnswers(prev => ({ ...prev, 3: opt.id }))}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: qAnswers[3] === opt.id ? (opt.id === 'A' ? '2px solid #16a34a' : '2px solid #dc2626') : '1px solid #cbd5e1',
                    backgroundColor: qAnswers[3] === opt.id ? (opt.id === 'A' ? '#f0fdf4' : '#fef2f2') : '#ffffff',
                    color: '#0f172a',
                    fontWeight: qAnswers[3] === opt.id ? 700 : 500,
                    fontSize: '13.5px',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  {opt.text}
                </button>
              ))}
            </div>

            {qAnswers[3] === 'A' && (
              <div style={{ marginTop: '14px', backgroundColor: '#dcfce7', border: '1px solid #86efac', padding: '12px', borderRadius: '8px', color: '#166534', fontSize: '13px' }}>
                <strong>✓ Spot on!</strong> The fix is: <code>setUserProfile({`{ ...userProfile, attendance: 5 }`})</code>.
                <div style={{ marginTop: '10px' }}>
                  <button onClick={() => setQuizStep(4)} style={{ backgroundColor: '#16a34a', color: '#ffffff', border: 'none', padding: '8px 16px', borderRadius: '6px', fontWeight: 800, fontSize: '12.5px', cursor: 'pointer' }}>
                    Proceed to Question 4 (Syntax Matching) &rarr;
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* QUESTION 4: SYNTAX MATCHING */}
        {quizStep === 4 && (
          <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, backgroundColor: '#fed7aa', color: '#c2410c', padding: '3px 8px', borderRadius: '4px' }}>
                TYPE: ES6 OPERATOR MATCHING
              </span>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Question 4 of 5</span>
            </div>

            <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#0f172a', margin: '0 0 14px 0' }}>
              Which ES6 feature allows you to unpack <code>student.name</code> and <code>student.usn</code> into concise local variables?
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '10px' }}>
              {[
                { id: 'destructure', name: 'Destructuring Assignment', example: 'const { name, usn } = student;' },
                { id: 'eval', name: 'eval() function', example: 'eval("student")' },
                { id: 'forin', name: 'for...in loop', example: 'for (let key in student)' },
                { id: 'var', name: 'var hoisting', example: 'var name = student.name;' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setQAnswers(prev => ({ ...prev, 4: item.id }))}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: qAnswers[4] === item.id ? (item.id === 'destructure' ? '2px solid #16a34a' : '2px solid #dc2626') : '1px solid #cbd5e1',
                    backgroundColor: qAnswers[4] === item.id ? (item.id === 'destructure' ? '#f0fdf4' : '#fef2f2') : '#ffffff',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ fontWeight: 800, color: item.id === 'destructure' && qAnswers[4] === item.id ? '#16a34a' : '#0f172a' }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748b', marginTop: '3px', fontFamily: 'monospace' }}>
                    {item.example}
                  </div>
                </button>
              ))}
            </div>

            {qAnswers[4] === 'destructure' && (
              <div style={{ marginTop: '14px', backgroundColor: '#dcfce7', border: '1px solid #86efac', padding: '12px', borderRadius: '8px', color: '#166534', fontSize: '13px' }}>
                <strong>✓ Correct!</strong> Destructuring keeps React component headers clean and readable.
                <div style={{ marginTop: '10px' }}>
                  <button onClick={() => setQuizStep(5)} style={{ backgroundColor: '#16a34a', color: '#ffffff', border: 'none', padding: '8px 16px', borderRadius: '6px', fontWeight: 800, fontSize: '12.5px', cursor: 'pointer' }}>
                    Proceed to Question 5 (Array Transformation) &rarr;
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* QUESTION 5: ARRAY TRANSFORMATION */}
        {quizStep === 5 && (
          <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, backgroundColor: '#dcfce7', color: '#15803d', padding: '3px 8px', borderRadius: '4px' }}>
                TYPE: ARRAY TRANSFORMATION
              </span>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Question 5 of 5</span>
            </div>

            <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#0f172a', margin: '0 0 14px 0' }}>
              Which array method transforms an array of student objects into a list of JSX elements without mutating the array?
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { id: 'A', text: 'A. Array.prototype.splice()' },
                { id: 'B', text: 'B. Array.prototype.map()' },
                { id: 'C', text: 'C. Array.prototype.reverse()' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setQAnswers(prev => ({ ...prev, 5: opt.id }))}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: qAnswers[5] === opt.id ? (opt.id === 'B' ? '2px solid #16a34a' : '2px solid #dc2626') : '1px solid #cbd5e1',
                    backgroundColor: qAnswers[5] === opt.id ? (opt.id === 'B' ? '#f0fdf4' : '#fef2f2') : '#ffffff',
                    color: '#0f172a',
                    fontWeight: qAnswers[5] === opt.id ? 700 : 500,
                    fontSize: '13.5px',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  {opt.text}
                </button>
              ))}
            </div>

            {qAnswers[5] === 'B' && (
              <div style={{ marginTop: '14px', backgroundColor: '#dcfce7', border: '1px solid #86efac', padding: '12px', borderRadius: '8px', color: '#166534', fontSize: '13px' }}>
                <strong>✓ Mastered!</strong> <code>.map()</code> produces a new array of React elements without modifying the source data.
              </div>
            )}
          </div>
        )}

        {/* Completion Banner */}
        {qAnswers[1] === 'A' && qAnswers[2] === 'FALSE' && qAnswers[3] === 'A' && qAnswers[4] === 'destructure' && qAnswers[5] === 'B' && (
          <div style={{
            marginTop: '20px',
            background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
            color: '#ffffff',
            borderRadius: '12px',
            padding: '16px 22px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            boxShadow: '0 4px 12px rgba(22, 163, 74, 0.25)'
          }}>
            <div>
              <div style={{ fontWeight: 800, fontSize: '15px' }}>
                🎉 Outstanding! All 5 ES6+ Concepts Mastered!
              </div>
              <div style={{ fontSize: '12px', color: '#dcfce7', marginTop: '2px' }}>
                You understand reference equality, immutability, destructuring, and array transformations.
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => {
                  setQuizStep(1);
                  setQAnswers({});
                }}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  color: '#ffffff',
                  border: '1px solid rgba(255,255,255,0.4)',
                  padding: '8px 14px',
                  borderRadius: '6px',
                  fontWeight: 700,
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                Reset Questions ↺
              </button>
              <button
                onClick={onNext}
                style={{
                  backgroundColor: '#ffffff',
                  color: '#15803d',
                  border: 'none',
                  padding: '8px 18px',
                  borderRadius: '6px',
                  fontWeight: 800,
                  fontSize: '12.5px',
                  cursor: 'pointer',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
                }}
              >
                Proceed to Code Lab &rarr;
              </button>
            </div>
          </div>
        )}
      </section>

      {/* ===================================================================== */}
      {/* SECTION F: KEY TAKEAWAYS & PROGRESSION                                */}
      {/* ===================================================================== */}
      <section style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '28px 32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
      }}>
        <div style={{ marginBottom: '18px' }}>
          <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            ENGINEERING SUMMARY
          </span>
          <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '2px 0 4px 0' }}>
            Module 02 Key Takeaways
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          <div style={{ backgroundColor: '#f8fafc', padding: '18px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '18px', marginBottom: '6px' }}>⚡</div>
            <h3 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>Reference Equality</h3>
            <p style={{ fontSize: '13px', color: '#475569', margin: 0, lineHeight: '1.5' }}>
              React relies on fast shallow comparison (<code>prev !== next</code>). Modifying in-place keeps the old address and silences re-renders.
            </p>
          </div>

          <div style={{ backgroundColor: '#f8fafc', padding: '18px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '18px', marginBottom: '6px' }}>📦</div>
            <h3 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>Spread Operator (...)</h3>
            <p style={{ fontSize: '13px', color: '#475569', margin: 0, lineHeight: '1.5' }}>
              Use <code>[...prev, newItem]</code> for arrays and <code>{`{ ...prev, key: val }`}</code> for objects to safely generate new memory references.
            </p>
          </div>

          <div style={{ backgroundColor: '#f8fafc', padding: '18px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '18px', marginBottom: '6px' }}>🔄</div>
            <h3 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>Pure Transformations</h3>
            <p style={{ fontSize: '13px', color: '#475569', margin: 0, lineHeight: '1.5' }}>
              Transform arrays using <code>.map()</code> and <code>.filter()</code>. Avoid destructive legacy methods like <code>.push()</code> and <code>.splice()</code>.
            </p>
          </div>
        </div>

        {/* CTA to Step 2 */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid #f1f5f9' }}>
          <div style={{ fontSize: '13px', color: '#64748b' }}>
            Step 1 of 2 Complete &bull; Next: Interactive Code Lab with Line-by-Line Guide
          </div>
          <button
            onClick={onNext}
            style={{
              background: 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)',
              color: '#ffffff',
              border: 'none',
              padding: '12px 28px',
              borderRadius: '10px',
              fontSize: '14px',
              fontWeight: 800,
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(246, 147, 34, 0.35)'
            }}
          >
            Next: Module 02 Code Lab &rarr;
          </button>
        </div>
      </section>

    </div>
  );
};
