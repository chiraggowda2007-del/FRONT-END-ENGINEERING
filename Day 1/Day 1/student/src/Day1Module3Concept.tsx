import React, { useState } from 'react';

interface Day1Module3ConceptProps {
  onNext: () => void;
}

export const Day1Module3Concept: React.FC<Day1Module3ConceptProps> = ({ onNext }) => {
  // --------------------------------------------------------------------------
  // SECTION A STATE (Hook Question)
  // --------------------------------------------------------------------------
  const [hookAnswer, setHookAnswer] = useState<'freeze' | 'nonblocking' | null>(null);

  // --------------------------------------------------------------------------
  // SECTION B STATE (Sync vs Async Event Loop Simulator)
  // --------------------------------------------------------------------------
  const [archTab, setArchTab] = useState<'sync' | 'async'>('async');
  const [syncFrozen, setSyncFrozen] = useState<boolean>(false);
  const [asyncRunning, setAsyncRunning] = useState<boolean>(false);
  const [asyncLog, setAsyncLog] = useState<string[]>([]);

  // --------------------------------------------------------------------------
  // SECTION C STATE (4 Core Async Pillars)
  // --------------------------------------------------------------------------
  const [selectedPillar, setSelectedPillar] = useState<string>('eventLoop');

  // --------------------------------------------------------------------------
  // SECTION D STATE (Mini Interactive Experiment - Linking Modules 1 & 2)
  // --------------------------------------------------------------------------
  const [networkStatus, setNetworkStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [fetchedStudents, setFetchedStudents] = useState<{ id: string; name: string; dept: string; attendance: number }[]>([]);
  const [fetchLatency, setFetchLatency] = useState<number>(600);
  const [telemetryLog, setTelemetryLog] = useState<string | null>(null);

  // --------------------------------------------------------------------------
  // SECTION E STATE (5 Diverse Question Types)
  // --------------------------------------------------------------------------
  const [quizStep, setQuizStep] = useState<number>(1);
  const [qAnswers, setQAnswers] = useState<Record<number, string>>({});

  // Pillars detail dictionary
  const pillarsInfo: Record<string, { title: string; syntax: string; whyNeeded: string; reactUsage: string }> = {
    eventLoop: {
      title: '1. The JavaScript Event Loop',
      syntax: 'Call Stack -> Web APIs -> Microtask Queue -> Call Stack',
      whyNeeded: 'JavaScript is single-threaded. The Event Loop delegates network timers and HTTP requests to the browser engine so the UI thread never freezes.',
      reactUsage: 'Allows user clicks, animations, and inputs to stay completely responsive at 60 FPS while background fetch requests are in-flight.'
    },
    promises: {
      title: '2. Promises & Lifecycle States',
      syntax: 'new Promise((resolve, reject) => { ... })',
      whyNeeded: 'A Promise represents a future value with 3 deterministic states: Pending, Fulfilled, or Rejected.',
      reactUsage: 'Maps directly to UI states: Pending -> <LoadingSpinner />, Fulfilled -> <StudentRoster />, Rejected -> <ErrorMessage />.'
    },
    asyncAwait: {
      title: '3. Async / Await Syntax',
      syntax: 'const response = await fetch("/api/students");',
      whyNeeded: 'Syntactic sugar over Promises that makes asynchronous code read cleanly like synchronous top-to-bottom procedural code.',
      reactUsage: 'Used inside useEffect, React Query, and custom hooks to load data without messy nested .then() callback hell.'
    },
    tryCatch: {
      title: '4. Error Handling with try / catch',
      syntax: 'try { await fetch(); } catch (err) { setStatus("error"); }',
      whyNeeded: 'Network calls fail frequently (offline, HTTP 500/503). Robust error boundaries prevent unexpected app crashes.',
      reactUsage: 'Guarantees the user sees a helpful retry banner instead of a blank white screen when an API goes down.'
    }
  };

  const handleTestSyncFreeze = () => {
    setSyncFrozen(true);
    setTimeout(() => {
      setSyncFrozen(false);
    }, 1200);
  };

  const handleTestAsyncSimulation = () => {
    setAsyncRunning(true);
    setAsyncLog(['[1] Main thread dispatches fetch() to Web APIs', '[2] Main thread continues UI rendering (0ms lag)', '[3] Microtask Queue delivers resolved data']);
    setTimeout(() => {
      setAsyncRunning(false);
    }, 700);
  };

  const handleRunExperimentFetch = (shouldFail: boolean = false) => {
    setNetworkStatus('loading');
    setTelemetryLog(`Dispatching GET /api/v1/students (Latency: ${fetchLatency}ms)...`);
    
    setTimeout(() => {
      if (shouldFail) {
        setNetworkStatus('error');
        setTelemetryLog('HTTP 503: SJBIT Cloud Service Unavailable (Caught by catch block).');
      } else {
        setNetworkStatus('success');
        setFetchedStudents([
          { id: '1JB22CS045', name: 'Aditya Rao (Mod 1 & 2 Anchor)', dept: 'CSE', attendance: 3 },
          { id: '1JB22CS012', name: 'Bhavana Sharma', dept: 'ISE', attendance: 2 },
          { id: '1JB22CS089', name: 'Chetan Kumar', dept: 'ECE', attendance: 1 }
        ]);
        setTelemetryLog(`HTTP 200 OK: Delivered 3 student records in ${fetchLatency}ms without main thread blockage.`);
      }
    }, fetchLatency);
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
            DAY 01 / MODULE 03
          </span>
          <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Interactive Concept Discovery</span>
        </div>

        <h1 style={{ fontSize: '26px', fontWeight: 800, color: '#0f172a', margin: '4px 0 10px 0' }}>
          How does JavaScript handle Network Latency without Freezing?
        </h1>
        <p style={{ fontSize: '15px', color: '#475569', margin: 0, lineHeight: '1.6', maxWidth: '860px' }}>
          In Module 1, we built an attendance tracker. In Module 2, we managed an immutable student roster. But in real-world enterprise apps, data comes across the internet from remote cloud APIs. Because JavaScript has only <strong>one single thread</strong>, how does it fetch data without freezing buttons and scrolling?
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
              Think for a moment: If an API takes 2 seconds to respond, what would happen if JavaScript waited synchronously?
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
            <button
              onClick={() => setHookAnswer('freeze')}
              style={{
                padding: '14px 18px',
                borderRadius: '10px',
                border: hookAnswer === 'freeze' ? '2px solid #16a34a' : '1px solid #cbd5e1',
                backgroundColor: hookAnswer === 'freeze' ? '#f0fdf4' : '#ffffff',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ fontWeight: 800, fontSize: '13.5px', color: '#0f172a', marginBottom: '4px' }}>
                Option A: The entire browser locks up and freezes!
              </div>
              <div style={{ fontSize: '12px', color: '#64748b', lineHeight: '1.4' }}>
                Because JavaScript is single-threaded, waiting synchronously halts clicks, animations, and typing until data arrives.
              </div>
            </button>

            <button
              onClick={() => setHookAnswer('nonblocking')}
              style={{
                padding: '14px 18px',
                borderRadius: '10px',
                border: hookAnswer === 'nonblocking' ? '2px solid #dc2626' : '1px solid #cbd5e1',
                backgroundColor: hookAnswer === 'nonblocking' ? '#fef2f2' : '#ffffff',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ fontWeight: 800, fontSize: '13.5px', color: '#0f172a', marginBottom: '4px' }}>
                Option B: JavaScript automatically splits into 16 CPU threads
              </div>
              <div style={{ fontSize: '12px', color: '#64748b', lineHeight: '1.4' }}>
                JavaScript spawns multiple threads automatically so nothing ever freezes.
              </div>
            </button>
          </div>

          {/* Feedback */}
          {hookAnswer === 'freeze' && (
            <div style={{
              marginTop: '16px',
              backgroundColor: '#dcfce7',
              border: '1px solid #86efac',
              borderRadius: '8px',
              padding: '12px 16px',
              fontSize: '13.5px',
              color: '#166534'
            }}>
              <strong>✓ Exactly right!</strong> JavaScript runs on a single main thread. If it blocked synchronously on network requests, user interfaces would completely freeze. That is why JavaScript invented <strong>Asynchronous Promises and the Event Loop</strong>!
            </div>
          )}

          {hookAnswer === 'nonblocking' && (
            <div style={{
              marginTop: '16px',
              backgroundColor: '#fee2e2',
              border: '1px solid #fca5a5',
              borderRadius: '8px',
              padding: '12px 16px',
              fontSize: '13.5px',
              color: '#991b1b'
            }}>
              <strong>Incorrect!</strong> JavaScript in the browser is strictly single-threaded. It achieves non-blocking concurrency via the Event Loop and Web APIs, not by spawning OS threads.
            </div>
          )}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION B: SYNC BLOCKING VS ASYNC EVENT LOOP                         */}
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
              RUNTIME ARCHITECTURE
            </span>
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '2px 0 0 0' }}>
              Synchronous Blocking vs Asynchronous Non-Blocking
            </h2>
          </div>

          <div style={{
            display: 'flex',
            backgroundColor: '#f1f5f9',
            padding: '4px',
            borderRadius: '10px',
            border: '1px solid #e2e8f0'
          }}>
            <button
              onClick={() => setArchTab('sync')}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: archTab === 'sync' ? '#ffffff' : 'transparent',
                color: archTab === 'sync' ? '#dc2626' : '#64748b',
                fontWeight: 800,
                fontSize: '12.5px',
                cursor: 'pointer'
              }}
            >
              🚫 Synchronous (Blocking)
            </button>
            <button
              onClick={() => setArchTab('async')}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: archTab === 'async' ? '#ffffff' : 'transparent',
                color: archTab === 'async' ? '#16a34a' : '#64748b',
                fontWeight: 800,
                fontSize: '12.5px',
                cursor: 'pointer'
              }}
            >
              ⚡ Asynchronous (Event Loop)
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          
          {/* Explanation Panel */}
          <div style={{
            backgroundColor: archTab === 'sync' ? '#fff1f2' : '#f0fdf4',
            border: archTab === 'sync' ? '1px solid #fecdd3' : '1px solid #bbf7d0',
            borderRadius: '14px',
            padding: '20px'
          }}>
            <h3 style={{ fontSize: '16px', fontWeight: 800, color: archTab === 'sync' ? '#9f1239' : '#166534', margin: '0 0 10px 0' }}>
              {archTab === 'sync' ? 'Synchronous Execution (Thread Blocked)' : 'Asynchronous Execution (Event Loop)'}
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
              {archTab === 'sync' ? (
                <>
                  <div style={{ color: '#ef4444' }}>// 🚫 SYNCHRONOUS: Blocks the browser</div>
                  <div>console.log("Start");</div>
                  <div style={{ color: '#f87171' }}>blockThreadForSeconds(2); // UI FREEZES!</div>
                  <div>console.log("End");</div>
                </>
              ) : (
                <>
                  <div style={{ color: '#86efac' }}>// ⚡ ASYNC / AWAIT: Non-blocking</div>
                  <div>console.log("Start");</div>
                  <div style={{ color: '#86efac' }}>const data = await fetch("/api/students");</div>
                  <div>console.log("Data Received");</div>
                </>
              )}
            </div>

            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: '#334155', lineHeight: '1.6' }}>
              {archTab === 'sync' ? (
                <>
                  <li>Every operation occupies the single Call Stack until complete.</li>
                  <li>Network latency halts rendering, button clicks, and typing.</li>
                  <li>Browser may show the dreaded "Page Unresponsive" popup.</li>
                  <li>Never acceptable in professional web engineering.</li>
                </>
              ) : (
                <>
                  <li>Offloads network requests to the browser's background Web APIs.</li>
                  <li>The main Call Stack remains free to handle 60 FPS user interactions.</li>
                  <li>When the network responds, data enters the Microtask Queue.</li>
                  <li>Component smoothly transitions: <code>idle &rarr; loading &rarr; success</code>.</li>
                </>
              )}
            </ul>
          </div>

          {/* Interactive Simulation Sandbox */}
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
                INTERACTIVE THREAD SIMULATOR
              </div>

              {archTab === 'sync' ? (
                <div>
                  <div style={{
                    backgroundColor: syncFrozen ? '#fef2f2' : '#f8fafc',
                    border: syncFrozen ? '2px solid #ef4444' : '1px solid #cbd5e1',
                    padding: '14px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    color: syncFrozen ? '#991b1b' : '#334155',
                    marginBottom: '14px',
                    transition: 'all 0.2s ease'
                  }}>
                    {syncFrozen ? '⏳ THREAD FROZEN! Call Stack blocked for 1200ms... UI unresponsive!' : 'Main Call Stack is currently idle.'}
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>
                    Notice how UI interactions freeze during synchronous operations.
                  </div>
                </div>
              ) : (
                <div>
                  <div style={{
                    backgroundColor: asyncRunning ? '#fff7ed' : '#f0fdf4',
                    border: asyncRunning ? '2px solid #f69322' : '1px solid #bbf7d0',
                    padding: '14px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    color: asyncRunning ? '#ea580c' : '#166534',
                    marginBottom: '14px'
                  }}>
                    {asyncRunning ? '⚡ Request active in Web API background! Main thread remains 100% interactive!' : 'Event Loop: Ready to dispatch non-blocking promises.'}
                  </div>
                  {asyncLog.length > 0 && (
                    <div style={{ fontSize: '11.5px', color: '#166534', fontFamily: 'monospace' }}>
                      {asyncLog.map((log, idx) => <div key={idx}>&bull; {log}</div>)}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div style={{ marginTop: '16px' }}>
              {archTab === 'sync' ? (
                <button
                  onClick={handleTestSyncFreeze}
                  disabled={syncFrozen}
                  style={{
                    width: '100%',
                    backgroundColor: '#dc2626',
                    color: '#ffffff',
                    border: 'none',
                    padding: '10px 16px',
                    borderRadius: '8px',
                    fontWeight: 800,
                    fontSize: '13px',
                    cursor: syncFrozen ? 'not-allowed' : 'pointer'
                  }}
                >
                  {syncFrozen ? 'Simulating Frozen Thread...' : '⚡ Simulate Blocking Synchronous Call'}
                </button>
              ) : (
                <button
                  onClick={handleTestAsyncSimulation}
                  disabled={asyncRunning}
                  style={{
                    width: '100%',
                    backgroundColor: '#16a34a',
                    color: '#ffffff',
                    border: 'none',
                    padding: '10px 16px',
                    borderRadius: '8px',
                    fontWeight: 800,
                    fontSize: '13px',
                    cursor: asyncRunning ? 'not-allowed' : 'pointer'
                  }}
                >
                  {asyncRunning ? 'Fetching via Web APIs...' : '⚡ Simulate Non-Blocking Async Call'}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION C: 4 CORE ASYNC PILLARS IN REACT                             */}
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
            FOUNDATIONAL ASYNC CONCEPTS
          </span>
          <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '2px 0 6px 0' }}>
            The 4 Asynchronous Pillars Powering React Data Fetching
          </h2>
          <p style={{ fontSize: '14.5px', color: '#475569', margin: 0, lineHeight: '1.6' }}>
            Click each pillar to explore its engineering rationale and how it maps to component lifecycles.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', marginBottom: '20px' }}>
          {[
            { id: 'eventLoop', name: '1. The Event Loop', badge: 'Concurrency' },
            { id: 'promises', name: '2. Promises (3 States)', badge: 'Future Values' },
            { id: 'asyncAwait', name: '3. Async / Await', badge: 'Modern Syntax' },
            { id: 'tryCatch', name: '4. Error Boundaries', badge: 'Resilience' }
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

        {/* Detail Box */}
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
                How It Works Under the Hood
              </div>
              <p style={{ fontSize: '13px', color: '#1e293b', margin: '4px 0 0 0', lineHeight: '1.5' }}>
                {pillarsInfo[selectedPillar].whyNeeded}
              </p>
            </div>

            <div style={{ backgroundColor: '#ffffff', padding: '14px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#ea580c', textTransform: 'uppercase' }}>
                How It Connects to React
              </div>
              <p style={{ fontSize: '13px', color: '#1e293b', margin: '4px 0 0 0', lineHeight: '1.5' }}>
                {pillarsInfo[selectedPillar].reactUsage}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION D: MINI INTERACTIVE EXPERIMENT (LINKING MODULES 1 & 2)        */}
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
            Let's see it in action: Fetching the Module 1 & 2 Student Roster
          </h2>
          <p style={{ fontSize: '14.5px', color: '#475569', margin: 0, lineHeight: '1.6' }}>
            In Module 2, our roster was hardcoded in local memory. Now, watch it load asynchronously over a simulated HTTP connection from the SJBIT cloud server!
          </p>
        </div>

        {/* Experiment Sandbox */}
        <div style={{ backgroundColor: '#f8fafc', borderRadius: '14px', padding: '20px', border: '1px solid #e2e8f0' }}>
          
          {/* Controls */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px', alignItems: 'center' }}>
            <button
              onClick={() => handleRunExperimentFetch(false)}
              disabled={networkStatus === 'loading'}
              style={{
                backgroundColor: '#f69322',
                color: '#ffffff',
                border: 'none',
                padding: '9px 18px',
                borderRadius: '8px',
                fontWeight: 800,
                fontSize: '13px',
                cursor: networkStatus === 'loading' ? 'not-allowed' : 'pointer'
              }}
            >
              {networkStatus === 'loading' ? '⏳ Fetching Data...' : '⚡ Fetch Roster (async/await)'}
            </button>

            <button
              onClick={() => handleRunExperimentFetch(true)}
              disabled={networkStatus === 'loading'}
              style={{
                backgroundColor: '#fee2e2',
                color: '#b91c1c',
                border: '1px solid #fca5a5',
                padding: '9px 14px',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '12.5px',
                cursor: networkStatus === 'loading' ? 'not-allowed' : 'pointer'
              }}
            >
              Simulate 503 Server Error
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginLeft: 'auto' }}>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Simulated Latency:</span>
              {[300, 600, 1200].map(ms => (
                <button
                  key={ms}
                  onClick={() => setFetchLatency(ms)}
                  style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    border: fetchLatency === ms ? '2px solid #f69322' : '1px solid #cbd5e1',
                    backgroundColor: fetchLatency === ms ? '#fff7ed' : '#ffffff',
                    color: fetchLatency === ms ? '#ea580c' : '#475569',
                    fontSize: '11px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {ms}ms
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Result Area */}
          <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', border: '1px solid #e2e8f0', padding: '16px', minHeight: '130px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {networkStatus === 'idle' && (
              <div style={{ textAlign: 'center', color: '#64748b', fontSize: '13.5px' }}>
                Network is <strong>IDLE</strong>. Click the button above to initiate an asynchronous HTTP request.
              </div>
            )}

            {networkStatus === 'loading' && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                <div style={{ fontSize: '24px' }}>⏳</div>
                <div style={{ fontSize: '13.5px', color: '#ea580c', fontWeight: 700 }}>
                  Promise State: PENDING &bull; Request in-flight ({fetchLatency}ms latency)...
                </div>
              </div>
            )}

            {networkStatus === 'error' && (
              <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '14px', color: '#991b1b' }}>
                <div style={{ fontWeight: 800, fontSize: '14px' }}>⚠️ Error Caught via try / catch:</div>
                <div style={{ fontSize: '12.5px', marginTop: '4px' }}>
                  HTTP 503 Service Unavailable: Remote college attendance API timed out. (Application safely protected!)
                </div>
              </div>
            )}

            {networkStatus === 'success' && (
              <div>
                <div style={{ fontSize: '12px', fontWeight: 800, color: '#16a34a', marginBottom: '8px', textTransform: 'uppercase' }}>
                  ✓ PROMISE RESOLVED: Student Roster Delivered
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '8px' }}>
                  {fetchedStudents.map(s => (
                    <div key={s.id} style={{ padding: '8px 12px', backgroundColor: '#f8fafc', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                      <div style={{ fontWeight: 800, fontSize: '12.5px', color: '#0f172a' }}>{s.name}</div>
                      <div style={{ fontSize: '11px', color: '#64748b' }}>USN: {s.id} &bull; {s.attendance} Sessions</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Telemetry Output */}
          {telemetryLog && (
            <div style={{
              marginTop: '12px',
              backgroundColor: networkStatus === 'error' ? '#fff1f2' : '#f0fdf4',
              border: networkStatus === 'error' ? '1px solid #fecdd3' : '1px solid #bbf7d0',
              borderRadius: '8px',
              padding: '10px 14px',
              fontSize: '12px',
              color: networkStatus === 'error' ? '#9f1239' : '#166534',
              fontFamily: 'monospace'
            }}>
              &gt; {telemetryLog}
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
              Have you understood Asynchronous JavaScript?
            </h2>
          </div>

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

        {/* Q1: AWAIT KEYWORD (MCQ) */}
        {quizStep === 1 && (
          <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, backgroundColor: '#e0f2fe', color: '#0369a1', padding: '3px 8px', borderRadius: '4px' }}>
                TYPE: ASYNC MECHANICS (MCQ)
              </span>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Question 1 of 5</span>
            </div>

            <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#0f172a', margin: '0 0 14px 0' }}>
              What does the <code>await</code> keyword actually do inside an <code>async</code> function?
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { id: 'A', text: 'A. It freezes the entire operating system until data arrives.' },
                { id: 'B', text: 'B. It pauses execution of the local async function until the Promise settles, while keeping the main browser UI thread responsive.' },
                { id: 'C', text: 'C. It converts JavaScript code into C++ binary.' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setQAnswers(prev => ({ ...prev, 1: opt.id }))}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: qAnswers[1] === opt.id ? (opt.id === 'B' ? '2px solid #16a34a' : '2px solid #dc2626') : '1px solid #cbd5e1',
                    backgroundColor: qAnswers[1] === opt.id ? (opt.id === 'B' ? '#f0fdf4' : '#fef2f2') : '#ffffff',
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

            {qAnswers[1] === 'B' && (
              <div style={{ marginTop: '14px', backgroundColor: '#dcfce7', border: '1px solid #86efac', padding: '12px', borderRadius: '8px', color: '#166534', fontSize: '13px' }}>
                <strong>✓ Correct!</strong> <code>await</code> yields control back to the Event Loop, allowing other tasks to run smoothly.
                <div style={{ marginTop: '10px' }}>
                  <button onClick={() => setQuizStep(2)} style={{ backgroundColor: '#16a34a', color: '#ffffff', border: 'none', padding: '8px 16px', borderRadius: '6px', fontWeight: 800, fontSize: '12.5px', cursor: 'pointer' }}>
                    Proceed to Question 2 (True/False) &rarr;
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Q2: TRUE / FALSE */}
        {quizStep === 2 && (
          <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, backgroundColor: '#fef3c7', color: '#92400e', padding: '3px 8px', borderRadius: '4px' }}>
                TYPE: TRUE OR FALSE (PROMISE CONCURRENCY)
              </span>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Question 2 of 5</span>
            </div>

            <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#0f172a', margin: '0 0 14px 0' }}>
              True or False: A pending Promise will block the user from typing in text inputs or clicking buttons on a React webpage.
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
              {[
                { id: 'TRUE', text: 'TRUE — Pending promises lock the user interface.' },
                { id: 'FALSE', text: 'FALSE — Pending promises run non-blockingly; the user can continue typing and interacting normally.' }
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
                <strong>✓ Exactly right!</strong> Promises are non-blocking; the browser continues rendering smooth 60 FPS frames while awaiting data.
                <div style={{ marginTop: '10px' }}>
                  <button onClick={() => setQuizStep(3)} style={{ backgroundColor: '#16a34a', color: '#ffffff', border: 'none', padding: '8px 16px', borderRadius: '6px', fontWeight: 800, fontSize: '12.5px', cursor: 'pointer' }}>
                    Proceed to Question 3 (Bug Diagnosis) &rarr;
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Q3: BUG DIAGNOSIS */}
        {quizStep === 3 && (
          <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, backgroundColor: '#f3e8ff', color: '#7e22ce', padding: '3px 8px', borderRadius: '4px' }}>
                TYPE: ASYNC BUG DIAGNOSIS
              </span>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Question 3 of 5</span>
            </div>

            <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#0f172a', margin: '0 0 14px 0' }}>
              A student writes <code>const response = fetch('/api/students'); console.log(response.data);</code> and gets <code>undefined</code>. Why?
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { id: 'A', text: 'A. Because fetch() returns a Promise immediately, not the resolved data payload. They forgot the "await" keyword!' },
                { id: 'B', text: 'B. Because the browser turned off Wi-Fi.' },
                { id: 'C', text: 'C. Because fetch() is deprecated in JavaScript.' }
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
                <strong>✓ Spot on!</strong> Without <code>await</code>, you are inspecting the pending Promise container, not the resolved response body.
                <div style={{ marginTop: '10px' }}>
                  <button onClick={() => setQuizStep(4)} style={{ backgroundColor: '#16a34a', color: '#ffffff', border: 'none', padding: '8px 16px', borderRadius: '6px', fontWeight: 800, fontSize: '12.5px', cursor: 'pointer' }}>
                    Proceed to Question 4 (State Matching) &rarr;
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Q4: STATE MATCHING */}
        {quizStep === 4 && (
          <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, backgroundColor: '#fed7aa', color: '#c2410c', padding: '3px 8px', borderRadius: '4px' }}>
                TYPE: LIFECYCLE STATE MATCHING
              </span>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Question 4 of 5</span>
            </div>

            <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#0f172a', margin: '0 0 14px 0' }}>
              Which React UI element should be displayed when an asynchronous network call is in the <code>status === 'loading'</code> stage?
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '10px' }}>
              {[
                { id: 'skeleton', name: '<LoadingSkeleton /> / Spinner', desc: 'Informs user data is travelling over the network.' },
                { id: 'blank', name: 'Completely Blank Screen', desc: 'No indication of progress or activity.' },
                { id: 'error', name: '<CrashErrorModal />', desc: 'Tells the user their system broke.' },
                { id: 'form', name: '<DeleteAccountForm />', desc: 'Irrelevant action.' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setQAnswers(prev => ({ ...prev, 4: item.id }))}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: qAnswers[4] === item.id ? (item.id === 'skeleton' ? '2px solid #16a34a' : '2px solid #dc2626') : '1px solid #cbd5e1',
                    backgroundColor: qAnswers[4] === item.id ? (item.id === 'skeleton' ? '#f0fdf4' : '#fef2f2') : '#ffffff',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ fontWeight: 800, color: item.id === 'skeleton' && qAnswers[4] === item.id ? '#16a34a' : '#0f172a' }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748b', marginTop: '3px' }}>
                    {item.desc}
                  </div>
                </button>
              ))}
            </div>

            {qAnswers[4] === 'skeleton' && (
              <div style={{ marginTop: '14px', backgroundColor: '#dcfce7', border: '1px solid #86efac', padding: '12px', borderRadius: '8px', color: '#166534', fontSize: '13px' }}>
                <strong>✓ Correct!</strong> Loading skeletons provide immediate visual feedback and improve perceived performance.
                <div style={{ marginTop: '10px' }}>
                  <button onClick={() => setQuizStep(5)} style={{ backgroundColor: '#16a34a', color: '#ffffff', border: 'none', padding: '8px 16px', borderRadius: '6px', fontWeight: 800, fontSize: '12.5px', cursor: 'pointer' }}>
                    Proceed to Question 5 (Event Loop Order) &rarr;
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Q5: EVENT LOOP ORDER */}
        {quizStep === 5 && (
          <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, backgroundColor: '#dcfce7', color: '#15803d', padding: '3px 8px', borderRadius: '4px' }}>
                TYPE: EVENT LOOP EXECUTION ORDER
              </span>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Question 5 of 5</span>
            </div>

            <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#0f172a', margin: '0 0 14px 0' }}>
              What is the output order of: <code>console.log('A'); setTimeout(() =&gt; console.log('B'), 0); console.log('C');</code>?
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { id: 'ACB', text: 'A &rarr; C &rarr; B (Synchronous logs run first; setTimeout callback queues in task queue)' },
                { id: 'ABC', text: 'A &rarr; B &rarr; C (Runs strictly in line order)' },
                { id: 'BCA', text: 'B &rarr; C &rarr; A (Timers have higher priority than code)' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setQAnswers(prev => ({ ...prev, 5: opt.id }))}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: qAnswers[5] === opt.id ? (opt.id === 'ACB' ? '2px solid #16a34a' : '2px solid #dc2626') : '1px solid #cbd5e1',
                    backgroundColor: qAnswers[5] === opt.id ? (opt.id === 'ACB' ? '#f0fdf4' : '#fef2f2') : '#ffffff',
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

            {qAnswers[5] === 'ACB' && (
              <div style={{ marginTop: '14px', backgroundColor: '#dcfce7', border: '1px solid #86efac', padding: '12px', borderRadius: '8px', color: '#166534', fontSize: '13px' }}>
                <strong>✓ Mastered!</strong> Even with <code>0ms</code> delay, <code>setTimeout</code> is pushed to the Task Queue and executes only after the Call Stack clears.
              </div>
            )}
          </div>
        )}

        {/* Completion Banner */}
        {qAnswers[1] === 'B' && qAnswers[2] === 'FALSE' && qAnswers[3] === 'A' && qAnswers[4] === 'skeleton' && qAnswers[5] === 'ACB' && (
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
                🎉 Outstanding! All 5 Asynchronous Concepts Mastered!
              </div>
              <div style={{ fontSize: '12px', color: '#dcfce7', marginTop: '2px' }}>
                You understand non-blocking concurrency, Promises, async/await, and error handling.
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
            Module 03 Key Takeaways
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          <div style={{ backgroundColor: '#f8fafc', padding: '18px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '18px', marginBottom: '6px' }}>⚡</div>
            <h3 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>Single Thread Concurrency</h3>
            <p style={{ fontSize: '13px', color: '#475569', margin: 0, lineHeight: '1.5' }}>
              The Event Loop delegates slow network I/O to background Web APIs, keeping user clicks and scrolling fluid at 60 FPS.
            </p>
          </div>

          <div style={{ backgroundColor: '#f8fafc', padding: '18px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '18px', marginBottom: '6px' }}>📦</div>
            <h3 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>Async / Await Flow</h3>
            <p style={{ fontSize: '13px', color: '#475569', margin: 0, lineHeight: '1.5' }}>
              Write asynchronous API calls with clean <code>try / catch</code> blocks instead of deeply nested <code>.then()</code> callbacks.
            </p>
          </div>

          <div style={{ backgroundColor: '#f8fafc', padding: '18px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '18px', marginBottom: '6px' }}>🛡️</div>
            <h3 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>Deterministic States</h3>
            <p style={{ fontSize: '13px', color: '#475569', margin: 0, lineHeight: '1.5' }}>
              Every network request must handle 3 states in React: <code>loading</code> (spinner), <code>success</code> (data list), and <code>error</code> (retry).
            </p>
          </div>
        </div>

        {/* CTA to Step 2 */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid #f1f5f9' }}>
          <div style={{ fontSize: '13px', color: '#64748b' }}>
            Step 1 of 2 Complete &bull; Next: Interactive Async Code Lab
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
            Next: Module 03 Code Lab &rarr;
          </button>
        </div>
      </section>

    </div>
  );
};
