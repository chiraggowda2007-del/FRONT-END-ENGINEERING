import React, { useState } from 'react';

interface Day1Module7ConceptProps {
  onNext: () => void;
}

export const Day1Module7Concept: React.FC<Day1Module7ConceptProps> = ({ onNext }) => {
  // --------------------------------------------------------------------------
  // SECTION A STATE (Hook Question)
  // --------------------------------------------------------------------------
  const [hookAnswer, setHookAnswer] = useState<'bundle' | 'esm' | null>(null);

  // --------------------------------------------------------------------------
  // SECTION B STATE (Webpack vs Vite Architecture Comparison)
  // --------------------------------------------------------------------------
  const [archTab, setArchTab] = useState<'webpack' | 'vite'>('vite');

  // --------------------------------------------------------------------------
  // SECTION C STATE (4 Core Pillars of Vite)
  // --------------------------------------------------------------------------
  const [selectedPillar, setSelectedPillar] = useState<string>('esm');

  // --------------------------------------------------------------------------
  // SECTION D STATE (Mini Interactive Experiment - HMR State Preservation)
  // --------------------------------------------------------------------------
  const [studentCounter, setStudentCounter] = useState<number>(7);
  const [badgeTheme, setBadgeTheme] = useState<'blue' | 'emerald' | 'orange'>('orange');
  const [simulatedUpdateMode, setSimulatedUpdateMode] = useState<'reload' | 'hmr'>('hmr');
  const [hmrLog, setHmrLog] = useState<string>('[vite] Connected. Ready to demonstrate instant HMR without state loss.');

  // --------------------------------------------------------------------------
  // SECTION E STATE (5 Diverse Question Types)
  // --------------------------------------------------------------------------
  const [quizStep, setQuizStep] = useState<number>(1);
  const [qAnswers, setQAnswers] = useState<Record<number, string>>({});

  // Pillars detail dictionary
  const pillarsInfo: Record<string, { title: string; syntax: string; whyNeeded: string; reactUsage: string }> = {
    esm: {
      title: '1. Native ES Modules (ESM) On-Demand',
      syntax: '<script type="module" src="/src/main.tsx"></script>',
      whyNeeded: 'Instead of bundling all 500 files upfront before the server starts, Vite lets the browser request only the exact files currently rendered on screen.',
      reactUsage: 'Server starts in ~200ms regardless of project size. Editing one file only compiles that single file, delivering instant developer feedback.'
    },
    hmr: {
      title: '2. Lightning Hot Module Replacement (HMR)',
      syntax: 'import.meta.hot.accept((newModule) => { ... })',
      whyNeeded: 'Replaces updated modules over a high-speed WebSocket connection without wiping out React component state (inputs, counters, modals stay intact).',
      reactUsage: 'When you style or tweak JSX in <StudentAttendanceTracker />, the counter does not reset to 0, saving hours of manual re-testing.'
    },
    esbuild: {
      title: '3. esbuild Pre-Bundling Engine',
      syntax: 'esbuild (written in Go) -> 10x-100x faster than JavaScript-based bundlers',
      whyNeeded: 'Pre-bundles CommonJS npm packages (like React) into clean ESM before dev server launch using multi-threaded compiled Go.',
      reactUsage: 'Eliminates thousands of tiny network requests by combining vendor packages into single cached chunks.'
    },
    config: {
      title: '4. vite.config.ts & Rollup Build Pipeline',
      syntax: 'export default defineConfig({\n  plugins: [react()],\n  resolve: { alias: { "@": "/src" } }\n});',
      whyNeeded: 'Provides clean TypeScript configuration for developer dev servers while delegating production bundling to Rollup for optimal minification.',
      reactUsage: 'Defines path aliases so you can write import from "@/components" instead of messy relative paths like "../../../components".'
    }
  };

  const handleSimulateEdit = () => {
    if (simulatedUpdateMode === 'reload') {
      // Traditional reload wipes state
      setStudentCounter(0);
      setHmrLog('⚠️ Full Browser Page Reload: Server re-compiled entire bundle. Page reloaded, wiping component state back to 0 (Latency: 1,840ms).');
    } else {
      // Vite HMR preserves state
      setHmrLog(`⚡ [vite] hot updated: /src/StudentTracker.tsx in 24ms. UI re-rendered; component state (Counter = ${studentCounter}) preserved!`);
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
            Day 01 &bull; Module 07
          </span>
          <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Vite Tooling &amp; Lightning Hot Module Replacement</span>
        </div>

        <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', margin: '4px 0 12px 0' }}>
          Why does saving a file in Webpack take 15 seconds, but Vite updates in 20 milliseconds?
        </h1>
        <p style={{ fontSize: '15px', color: '#475569', lineHeight: '1.6', margin: '0 0 24px 0' }}>
          In traditional bundlers, changing a single line of CSS forces the tool to rebuild the entire application bundle. 
          Vite pioneered <strong>Native ES Modules (ESM)</strong>: the dev server starts instantly in ~200ms, and updates happen in <code style={{ color: '#2563eb', fontWeight: 700 }}>20ms</code> over WebSocket without resetting your React component state.
        </p>

        {/* Interactive Hook Question Card */}
        <div style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '20px 24px'
        }}>
          <p style={{ fontSize: '14.5px', fontWeight: 700, color: '#1e293b', margin: '0 0 14px 0' }}>
            🤔 Architectural Question: How does Vite achieve near-instantaneous startup times compared to legacy bundlers?
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setHookAnswer('bundle')}
              style={{
                flex: '1 1 240px',
                padding: '12px 18px',
                borderRadius: '10px',
                border: hookAnswer === 'bundle' ? '2px solid #cbd5e1' : '1px solid #cbd5e1',
                backgroundColor: hookAnswer === 'bundle' ? '#f1f5f9' : '#ffffff',
                color: '#475569',
                fontWeight: 600,
                fontSize: '13.5px',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              Option A: It bundles all 500 files into a single giant memory file before turning on the HTTP port.
            </button>
            <button
              onClick={() => setHookAnswer('esm')}
              style={{
                flex: '1 1 240px',
                padding: '12px 18px',
                borderRadius: '10px',
                border: hookAnswer === 'esm' ? '2px solid #2563eb' : '1px solid #cbd5e1',
                backgroundColor: hookAnswer === 'esm' ? '#eff6ff' : '#ffffff',
                color: '#0f172a',
                fontWeight: 700,
                fontSize: '13.5px',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              Option B: It starts the server instantly and serves raw files on-demand as Native ES Modules when the browser asks for them.
            </button>
          </div>

          {hookAnswer && (
            <div style={{
              marginTop: '16px',
              padding: '14px 18px',
              borderRadius: '8px',
              backgroundColor: hookAnswer === 'esm' ? '#ecfdf5' : '#fef2f2',
              border: `1px solid ${hookAnswer === 'esm' ? '#a7f3d0' : '#fecaca'}`,
              fontSize: '13.5px',
              lineHeight: '1.5',
              color: hookAnswer === 'esm' ? '#065f46' : '#991b1b'
            }}>
              {hookAnswer === 'esm' ? (
                <>
                  <strong>🎯 Spot on!</strong> Vite never bundles your source code during development. It lets your modern browser do the heavy lifting of importing modules natively over HTTP. That is why Vite boots in 200ms whether you have 10 files or 10,000 files!
                </>
              ) : (
                <>
                  <strong>⚠️ That is the legacy Webpack model!</strong> Bundling everything before boot is why developers had to wait 30–60 seconds every morning for dev servers to turn on.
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
              Bundle-Based (Webpack) vs. Native ESM (Vite)
            </h2>
            <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
              Compare full-dependency graph compilation with on-demand module delivery.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '6px', backgroundColor: '#f1f5f9', padding: '4px', borderRadius: '10px' }}>
            <button
              onClick={() => setArchTab('webpack')}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
                backgroundColor: archTab === 'webpack' ? '#ffffff' : 'transparent',
                color: archTab === 'webpack' ? '#dc2626' : '#64748b',
                boxShadow: archTab === 'webpack' ? '0 2px 4px rgba(0,0,0,0.06)' : 'none'
              }}
            >
              Legacy Webpack (Bundle-Based)
            </button>
            <button
              onClick={() => setArchTab('vite')}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
                backgroundColor: archTab === 'vite' ? '#2563eb' : 'transparent',
                color: archTab === 'vite' ? '#ffffff' : '#64748b',
                boxShadow: archTab === 'vite' ? '0 2px 4px rgba(0,0,0,0.06)' : 'none'
              }}
            >
              Modern Vite (Native ESM)
            </button>
          </div>
        </div>

        {/* Comparison Code Block */}
        <div style={{
          backgroundColor: '#0f172a',
          borderRadius: '12px',
          padding: '20px',
          color: '#f8fafc',
          fontFamily: 'Consolas, Monaco, monospace',
          fontSize: '13px',
          lineHeight: '1.6'
        }}>
          {archTab === 'vite' ? (
            <>
              <div style={{ color: '#94a3b8' }}>// ⚡ Vite Architecture: On-Demand Compilation &amp; Lightning HMR</div>
              <div style={{ color: '#38bdf8' }}>Dev Server Boot: ~200ms (Starts immediately, zero bundling needed)</div>
              <div style={{ color: '#a3e635' }}>File Edit Feedback: ~20ms (Re-transforms only the edited file over WebSocket)</div>
              <div style={{ color: '#f59e0b' }}>State Preservation: 100% (React Fast Refresh keeps inputs &amp; state alive)</div>
              <br />
              <div style={{ color: '#e2e8f0' }}>Browser Request Flow:</div>
              <div>Browser asks: <span style={{ color: '#38bdf8' }}>GET /src/StudentAttendanceTracker.tsx</span> &rarr; Vite compiles only that file &rarr; returns ESM.</div>
            </>
          ) : (
            <>
              <div style={{ color: '#ef4444' }}>// ❌ Webpack Architecture: Full-Graph Bundling</div>
              <div style={{ color: '#fca5a5' }}>Dev Server Boot: 15,000ms - 45,000ms (Must crawl and bundle all 500 files)</div>
              <div style={{ color: '#fca5a5' }}>File Edit Feedback: 2,000ms - 5,000ms (Must recalculate bundle chunks)</div>
              <div style={{ color: '#fca5a5' }}>State Preservation: Often fails and triggers a full page reload wiping user state</div>
              <br />
              <div style={{ color: '#94a3b8' }}>// As the codebase grows, Webpack becomes progressively slower.</div>
            </>
          )}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* SECTION C: 4 Pillars of Vite Tooling                                  */}
      {/* ===================================================================== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
          The 4 Pillars of Vite Build Tooling
        </h2>
        <p style={{ fontSize: '14px', color: '#64748b', margin: '0 0 20px 0' }}>
          Click each pillar to discover how modern developer ergonomics are constructed.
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
      {/* SECTION D: Mini Interactive Experiment (HMR State Preservation)      */}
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
          <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Linking Module 1 Student Tracker to Live HMR Mechanics</span>
        </div>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>
          Interactive HMR vs. Full Reload Test Bench
        </h2>
        <p style={{ fontSize: '14px', color: '#64748b', margin: '0 0 20px 0' }}>
          Increment the student counter below. Then simulate editing a theme color under <strong>Vite HMR</strong> versus a <strong>Full Page Reload</strong> to see why developers love HMR.
        </p>

        {/* Playground Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
          backgroundColor: '#f8fafc',
          padding: '24px',
          borderRadius: '12px',
          border: '1px solid #e2e8f0'
        }}>
          <div>
            <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '6px' }}>
              1. Component Local State (Aditya Rao Attendance Count):
            </label>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '16px' }}>
              <button
                onClick={() => setStudentCounter(c => c + 1)}
                style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', backgroundColor: '#2563eb', color: '#ffffff', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}
              >
                + Increment State ({studentCounter})
              </button>
              <button
                onClick={() => setStudentCounter(0)}
                style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', color: '#64748b', fontSize: '12px', cursor: 'pointer' }}
              >
                Reset
              </button>
            </div>

            <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '6px' }}>
              2. Select Edit Mode:
            </label>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              <button
                onClick={() => setSimulatedUpdateMode('hmr')}
                style={{
                  padding: '6px 12px',
                  borderRadius: '6px',
                  border: simulatedUpdateMode === 'hmr' ? '2px solid #059669' : '1px solid #cbd5e1',
                  backgroundColor: simulatedUpdateMode === 'hmr' ? '#ecfdf5' : '#ffffff',
                  color: simulatedUpdateMode === 'hmr' ? '#065f46' : '#475569',
                  fontWeight: 700,
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                ⚡ Vite HMR (Preserves State)
              </button>
              <button
                onClick={() => setSimulatedUpdateMode('reload')}
                style={{
                  padding: '6px 12px',
                  borderRadius: '6px',
                  border: simulatedUpdateMode === 'reload' ? '2px solid #dc2626' : '1px solid #cbd5e1',
                  backgroundColor: simulatedUpdateMode === 'reload' ? '#fee2e2' : '#ffffff',
                  color: simulatedUpdateMode === 'reload' ? '#991b1b' : '#475569',
                  fontWeight: 700,
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                ⚠️ Full Reload (Wipes State)
              </button>
            </div>

            <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '6px' }}>
              3. Simulate Code Edit (Change Theme):
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              {(['orange', 'blue', 'emerald'] as const).map(theme => (
                <button
                  key={theme}
                  onClick={() => { setBadgeTheme(theme); handleSimulateEdit(); }}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: badgeTheme === theme ? '2px solid #0f172a' : '1px solid #cbd5e1',
                    backgroundColor: theme === 'orange' ? '#fff7ed' : theme === 'blue' ? '#eff6ff' : '#ecfdf5',
                    color: theme === 'orange' ? '#ea580c' : theme === 'blue' ? '#2563eb' : '#059669',
                    fontWeight: 700,
                    fontSize: '12px',
                    cursor: 'pointer',
                    textTransform: 'capitalize'
                  }}
                >
                  Save as {theme}
                </button>
              ))}
            </div>
          </div>

          {/* Live Component Preview under HMR */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '10px',
            padding: '18px',
            border: '1px solid #cbd5e1',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>
                  Student Component Preview
                </span>
                <span style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  padding: '3px 8px',
                  borderRadius: '4px',
                  backgroundColor: badgeTheme === 'orange' ? '#fff7ed' : badgeTheme === 'blue' ? '#eff6ff' : '#ecfdf5',
                  color: badgeTheme === 'orange' ? '#ea580c' : badgeTheme === 'blue' ? '#2563eb' : '#059669'
                }}>
                  Theme: {badgeTheme}
                </span>
              </div>

              <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>
                Aditya Rao &bull; 1JB22CS045
              </h4>
              <div style={{ fontSize: '14px', color: '#475569', margin: '8px 0' }}>
                Current Attendance Count: <strong style={{ fontSize: '18px', color: '#0f172a' }}>{studentCounter}</strong>
              </div>
            </div>

            <div style={{ backgroundColor: '#0f172a', color: '#38bdf8', padding: '10px 12px', borderRadius: '6px', fontSize: '12px', fontFamily: 'monospace' }}>
              {hmrLog}
            </div>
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
              Module 07 Knowledge Checkpoint
            </span>
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '2px 0 0 0' }}>
              Verify Your Vite &amp; HMR Mastery (Question {quizStep} of 5)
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

        {/* Question 1: MCQ (Vite Speed Advantage) */}
        {quizStep === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              1. Multiple Choice: Why does the Vite development server start in milliseconds regardless of project size?
            </p>
            {[
              { id: 'A', text: 'It ignores all JavaScript files and only renders plain HTML.' },
              { id: 'B', text: 'It avoids ahead-of-time bundling and serves source files on-demand as Native ES Modules directly to the browser.' },
              { id: 'C', text: 'It uploads your code to the cloud for processing.' }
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
                {qAnswers[1] === 'B' ? '✅ Correct! Vite serves native ES modules on-demand over HTTP, eliminating ahead-of-time bundling.' : '❌ Incorrect. Vite leverages native browser ES modules.'}
              </div>
            )}
          </div>
        )}

        {/* Question 2: True/False (HMR State Retention) */}
        {quizStep === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              2. True or False: When Hot Module Replacement (HMR) updates a component in Vite, it preserves React useState data without resetting counters or form inputs.
            </p>
            {[
              { id: 'T', text: 'True: React Fast Refresh swaps the component code in-memory while retaining component state.' },
              { id: 'F', text: 'False: Any file edit causes a full page reload and wipes all component state.' }
            ].map(opt => (
              <button
                key={opt.id}
                onClick={() => setQAnswers({ ...qAnswers, 2: opt.id })}
                style={{
                  padding: '12px 18px',
                  borderRadius: '10px',
                  border: qAnswers[2] === opt.id ? (opt.id === 'T' ? '2px solid #10b981' : '2px solid #ef4444') : '1px solid #cbd5e1',
                  backgroundColor: qAnswers[2] === opt.id ? (opt.id === 'T' ? '#ecfdf5' : '#fef2f2') : '#ffffff',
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
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: qAnswers[2] === 'T' ? '#ecfdf5' : '#fef2f2', color: qAnswers[2] === 'T' ? '#065f46' : '#991b1b', fontSize: '13px' }}>
                {qAnswers[2] === 'T' ? '✅ Spot on! React Fast Refresh preserves local state so you never lose your place during development.' : '❌ Incorrect. HMR explicitly preserves component state.'}
              </div>
            )}
          </div>
        )}

        {/* Question 3: Code Diagnosis */}
        {quizStep === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              3. Code Diagnosis: Why will this line fail in standard Vite without legacy CommonJS configuration?
            </p>
            <div style={{ backgroundColor: '#0f172a', padding: '12px 16px', borderRadius: '8px', color: '#f8fafc', fontFamily: 'monospace', fontSize: '13px' }}>
              <div>const express = require('express'); // ⚠️ ReferenceError: require is not defined</div>
            </div>
            {[
              { id: 'A', text: 'Vite runs strictly on modern ES Module (ESM) standards (import/export); CommonJS require() is not defined in modern browser environments.' },
              { id: 'B', text: 'express must be imported in all-caps.' },
              { id: 'C', text: 'Vite only supports Python syntax.' }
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
                {qAnswers[3] === 'A' ? '✅ Correct! Modern frontend tooling relies exclusively on standard ES Modules (import ... from ...).' : '❌ CommonJS require() is not supported natively in browser ESM.'}
              </div>
            )}
          </div>
        )}

        {/* Question 4: esbuild Role */}
        {quizStep === 4 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              4. Tooling Architecture: What engine does Vite use for ultra-fast dependency pre-bundling?
            </p>
            {[
              { id: 'A', text: 'esbuild (compiled Go binary that executes 10x-100x faster than JavaScript bundlers).' },
              { id: 'B', text: 'Babel parser running on slow single-threaded Node.js.' },
              { id: 'C', text: 'A C++ compiler installed on Windows.' }
            ].map(opt => (
              <button
                key={opt.id}
                onClick={() => setQAnswers({ ...qAnswers, 4: opt.id })}
                style={{
                  padding: '12px 18px',
                  borderRadius: '10px',
                  border: qAnswers[4] === opt.id ? (opt.id === 'A' ? '2px solid #10b981' : '2px solid #ef4444') : '1px solid #cbd5e1',
                  backgroundColor: qAnswers[4] === opt.id ? (opt.id === 'A' ? '#ecfdf5' : '#fef2f2') : '#ffffff',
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
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: qAnswers[4] === 'A' ? '#ecfdf5' : '#fef2f2', color: qAnswers[4] === 'A' ? '#065f46' : '#991b1b', fontSize: '13px' }}>
                {qAnswers[4] === 'A' ? '✅ Exactly! esbuild is written in Go and parallelizes dependency compilation across all CPU cores.' : '❌ Vite uses esbuild for dependency pre-bundling.'}
              </div>
            )}
          </div>
        )}

        {/* Question 5: Path Aliasing in vite.config.ts */}
        {quizStep === 5 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              5. Configuration: What is the primary purpose of defining path aliases in <code style={{ color: '#2563eb' }}>vite.config.ts</code>?
            </p>
            {[
              { id: 'A', text: 'To replace brittle relative import paths (like "../../../components") with clean absolute prefixes (like "@/components").' },
              { id: 'B', text: 'To hide your source code from Google.' },
              { id: 'C', text: 'To delete unused CSS files from the repository.' }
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
                {qAnswers[5] === 'A' ? '✅ Correct! Path aliases make refactoring and moving files painless across enterprise codebases.' : '❌ Path aliases simplify module import paths.'}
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
          <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>⚡</span>
          <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>1. Native ESM Speed</h4>
          <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            Zero ahead-of-time dev bundling; servers start in 200ms regardless of application scale.
          </p>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>🔄</span>
          <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>2. State Preservation</h4>
          <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            React Fast Refresh swaps updated modules in-memory while keeping component state and form inputs intact.
          </p>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>🛠️</span>
          <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>3. esbuild + Rollup</h4>
          <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            Fast Go-powered esbuild for development pre-bundling; mature Rollup engine for production minification.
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
            Ready to inspect the Vite HMR &amp; Config Code?
          </h3>
          <p style={{ fontSize: '13.5px', color: '#64748b', margin: 0 }}>
            Inspect vite.config.ts, simulated HMR WebSocket connections, and real-time state retention.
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
          Enter Module 07 Code Lab &rarr;
        </button>
      </div>

    </div>
  );
};
