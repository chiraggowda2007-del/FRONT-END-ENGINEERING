import React, { useState } from 'react';

interface Day1Module9ConceptProps {
  onNext: () => void;
}

export const Day1Module9Concept: React.FC<Day1Module9ConceptProps> = ({ onNext }) => {
  // --------------------------------------------------------------------------
  // SECTION A STATE (Hook Question)
  // --------------------------------------------------------------------------
  const [hookAnswer, setHookAnswer] = useState<'createRoot' | 'manual' | null>(null);

  // --------------------------------------------------------------------------
  // SECTION B STATE (Manual DOM vs React 18 createRoot Mount)
  // --------------------------------------------------------------------------
  const [archTab, setArchTab] = useState<'traditional' | 'react18'>('react18');

  // --------------------------------------------------------------------------
  // SECTION C STATE (4 Core Pillars of Scaffolding)
  // --------------------------------------------------------------------------
  const [selectedPillar, setSelectedPillar] = useState<string>('createRoot');

  // --------------------------------------------------------------------------
  // SECTION D STATE (Mini Interactive Experiment - Scaffolding & Props)
  // --------------------------------------------------------------------------
  const [collegeName, setCollegeName] = useState<string>('SJB Institute of Technology');
  const [courseTitle, setCourseTitle] = useState<string>('Advanced Frontend React & TypeScript');
  const [trainerName, setTrainerName] = useState<string>('ParvaM Lead Trainer');
  const [sessionDay, setSessionDay] = useState<number>(1);
  const [isRootMounted, setIsRootMounted] = useState<boolean>(true);

  // --------------------------------------------------------------------------
  // SECTION E STATE (5 Diverse Question Types)
  // --------------------------------------------------------------------------
  const [quizStep, setQuizStep] = useState<number>(1);
  const [qAnswers, setQAnswers] = useState<Record<number, string>>({});

  // Pillars detail dictionary
  const pillarsInfo: Record<string, { title: string; syntax: string; whyNeeded: string; reactUsage: string }> = {
    createRoot: {
      title: '1. ReactDOM.createRoot Entry Point',
      syntax: 'ReactDOM.createRoot(document.getElementById("root")!).render(\n  <React.StrictMode>\n    <App />\n  </React.StrictMode>\n);',
      whyNeeded: 'Creates the concurrent React 18 fiber root attached to the #root container in index.html, taking over rendering from the browser DOM.',
      reactUsage: 'The single master gateway file (main.tsx) where global providers, React Router, and top-level theme styles are mounted.'
    },
    indexHtml: {
      title: '2. The index.html Host Shell',
      syntax: '<div id="root"></div>\n<script type="module" src="/src/main.tsx"></script>',
      whyNeeded: 'Serves as the initial single HTML payload returned by the server. Contains the #root mount point and boots the Vite ESM loader.',
      reactUsage: 'Unlike legacy Create React App which hid index.html in public/, Vite places it in the project root as the primary entry point.'
    },
    tsconfig: {
      title: '3. tsconfig.json Compiler Settings',
      syntax: '{\n  "compilerOptions": {\n    "target": "ES2020",\n    "jsx": "react-jsx",\n    "strict": true\n  }\n}',
      whyNeeded: 'Instructs the TypeScript compiler how to transpile JSX, enforce strict null checks, and resolve modern bundler module paths.',
      reactUsage: '"strict": true guarantees null/undefined safety, while "jsx": "react-jsx" automatically transforms JSX without manual React imports.'
    },
    typedProps: {
      title: '4. Typed Component Props Contracts',
      syntax: 'export interface WelcomeCardProps {\n  collegeName: string;\n  currentDay: number;\n}\nexport const WelcomeCard: React.FC<WelcomeCardProps> = ...',
      whyNeeded: 'Eliminates guesswork when passing data across components. Parent components receive compiler errors if required props are missing.',
      reactUsage: 'Ensures bulletproof prop passing from top-level App shell down to child student widgets.'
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
            Day 01 &bull; Module 09
          </span>
          <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; React + TypeScript Project Scaffolding from Scratch</span>
        </div>

        <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', margin: '4px 0 12px 0' }}>
          What happens in the first 40 milliseconds when a React app boots?
        </h1>
        <p style={{ fontSize: '15px', color: '#475569', lineHeight: '1.6', margin: '0 0 24px 0' }}>
          Scaffolding a project is like laying the foundation, plumbing, and electrical grid before constructing a skyscraper. 
          When your browser loads <code style={{ backgroundColor: '#f1f5f9', padding: '2px 6px', borderRadius: '4px' }}>index.html</code>, 
          it finds a single empty <code style={{ color: '#2563eb', fontWeight: 700 }}>&lt;div id="root"&gt;</code>. React attaches to this node and renders the entire component hierarchy in memory.
        </p>

        {/* Interactive Hook Question Card */}
        <div style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '20px 24px'
        }}>
          <p style={{ fontSize: '14.5px', fontWeight: 700, color: '#1e293b', margin: '0 0 14px 0' }}>
            🤔 Architectural Bootstrap Question: What role does <code style={{ color: '#2563eb' }}>ReactDOM.createRoot</code> play in modern React 18?
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setHookAnswer('manual')}
              style={{
                flex: '1 1 240px',
                padding: '12px 18px',
                borderRadius: '10px',
                border: hookAnswer === 'manual' ? '2px solid #cbd5e1' : '1px solid #cbd5e1',
                backgroundColor: hookAnswer === 'manual' ? '#f1f5f9' : '#ffffff',
                color: '#475569',
                fontWeight: 600,
                fontSize: '13.5px',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              Option A: It writes HTML directly to the user's hard drive.
            </button>
            <button
              onClick={() => setHookAnswer('createRoot')}
              style={{
                flex: '1 1 240px',
                padding: '12px 18px',
                borderRadius: '10px',
                border: hookAnswer === 'createRoot' ? '2px solid #2563eb' : '1px solid #cbd5e1',
                backgroundColor: hookAnswer === 'createRoot' ? '#eff6ff' : '#ffffff',
                color: '#0f172a',
                fontWeight: 700,
                fontSize: '13.5px',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              Option B: It grabs the browser DOM node (#root) and mounts the concurrent React Virtual DOM reconciler into it.
            </button>
          </div>

          {hookAnswer && (
            <div style={{
              marginTop: '16px',
              padding: '14px 18px',
              borderRadius: '8px',
              backgroundColor: hookAnswer === 'createRoot' ? '#ecfdf5' : '#fef2f2',
              border: `1px solid ${hookAnswer === 'createRoot' ? '#a7f3d0' : '#fecaca'}`,
              fontSize: '13.5px',
              lineHeight: '1.5',
              color: hookAnswer === 'createRoot' ? '#065f46' : '#991b1b'
            }}>
              {hookAnswer === 'createRoot' ? (
                <>
                  <strong>🎯 Spot on!</strong> In React 18, <code style={{ fontWeight: 700 }}>ReactDOM.createRoot</code> creates the Concurrent Mode root container. From that single moment onward, React owns all DOM manipulations inside <code style={{ fontWeight: 700 }}>#root</code> declaratively.
                </>
              ) : (
                <>
                  <strong>⚠️ That is incorrect!</strong> React operates purely in client browser memory and the DOM; it never touches the user's hard drive.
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
              Manual DOM Scripting vs. React 18 Virtual DOM Mount
            </h2>
            <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
              Compare fragile manual DOM element insertion with declarative concurrent component mounting.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '6px', backgroundColor: '#f1f5f9', padding: '4px', borderRadius: '10px' }}>
            <button
              onClick={() => setArchTab('traditional')}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
                backgroundColor: archTab === 'traditional' ? '#ffffff' : 'transparent',
                color: archTab === 'traditional' ? '#dc2626' : '#64748b',
                boxShadow: archTab === 'traditional' ? '0 2px 4px rgba(0,0,0,0.06)' : 'none'
              }}
            >
              Old Way: Manual DOM Scripting
            </button>
            <button
              onClick={() => setArchTab('react18')}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
                backgroundColor: archTab === 'react18' ? '#2563eb' : 'transparent',
                color: archTab === 'react18' ? '#ffffff' : '#64748b',
                boxShadow: archTab === 'react18' ? '0 2px 4px rgba(0,0,0,0.06)' : 'none'
              }}
            >
              Modern: React 18 createRoot
            </button>
          </div>
        </div>

        {/* Code Comparison Box */}
        <div style={{
          backgroundColor: '#0f172a',
          borderRadius: '12px',
          padding: '20px',
          color: '#f8fafc',
          fontFamily: 'Consolas, Monaco, monospace',
          fontSize: '13px',
          lineHeight: '1.6'
        }}>
          {archTab === 'react18' ? (
            <>
              <div style={{ color: '#94a3b8' }}>// ✅ Modern main.tsx: Declarative Concurrent React 18 Boot</div>
              <div><span style={{ color: '#f43f5e' }}>import</span> React <span style={{ color: '#f43f5e' }}>from</span> <span style={{ color: '#a3e635' }}>'react'</span>;</div>
              <div><span style={{ color: '#f43f5e' }}>import</span> ReactDOM <span style={{ color: '#f43f5e' }}>from</span> <span style={{ color: '#a3e635' }}>'react-dom/client'</span>;</div>
              <div><span style={{ color: '#f43f5e' }}>import</span> {'{ App }'} <span style={{ color: '#f43f5e' }}>from</span> <span style={{ color: '#a3e635' }}>'./App'</span>;</div>
              <br />
              <div>ReactDOM.createRoot(document.getElementById(<span style={{ color: '#a3e635' }}>'root'</span>)!).render(</div>
              <div style={{ paddingLeft: '18px' }}>&lt;<span style={{ color: '#38bdf8' }}>React.StrictMode</span>&gt;</div>
              <div style={{ paddingLeft: '36px' }}>&lt;<span style={{ color: '#38bdf8' }}>App</span> /&gt;</div>
              <div style={{ paddingLeft: '18px' }}>&lt;/<span style={{ color: '#38bdf8' }}>React.StrictMode</span>&gt;</div>
              <div>);</div>
              <br />
              <div style={{ color: '#38bdf8' }}>// Result: Concurrent rendering, Automatic batching, Pure fiber reconciliation</div>
            </>
          ) : (
            <>
              <div style={{ color: '#ef4444' }}>// ❌ Old Way: Manual innerHTML manipulation (Imperative, error-prone)</div>
              <div>const root = document.getElementById('root');</div>
              <div>root.innerHTML = '&lt;h1&gt;' + collegeName + '&lt;/h1&gt;';</div>
              <div>root.innerHTML += '&lt;button onclick="handleClick()"&gt;Click&lt;/button&gt;';</div>
              <br />
              <div style={{ color: '#fca5a5' }}>// ⚠️ Risks: XSS vulnerabilities, destroys event listeners on re-render, memory leaks</div>
            </>
          )}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* SECTION C: 4 Pillars of Scaffolding                                   */}
      {/* ===================================================================== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
          The 4 Pillars of React + TypeScript Scaffolding
        </h2>
        <p style={{ fontSize: '14px', color: '#64748b', margin: '0 0 20px 0' }}>
          Click each pillar to discover how enterprise architecture scales from bare metal.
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
      {/* SECTION D: Mini Interactive Experiment (Props & Scaffolding)          */}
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
          <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Live Scaffolding &amp; Component Props Customization</span>
        </div>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>
          Interactive WelcomeCard Component Scaffold
        </h2>
        <p style={{ fontSize: '14px', color: '#64748b', margin: '0 0 20px 0' }}>
          Customize the typed props below to see how React declaratively renders into the DOM root.
        </p>

        {/* Experiment Grid */}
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
            <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>
              College Name Prop (string):
            </label>
            <input
              type="text"
              value={collegeName}
              onChange={e => setCollegeName(e.target.value)}
              style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '13px', marginBottom: '12px', boxSizing: 'border-box' }}
            />

            <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>
              Course Title Prop (string):
            </label>
            <input
              type="text"
              value={courseTitle}
              onChange={e => setCourseTitle(e.target.value)}
              style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '13px', marginBottom: '12px', boxSizing: 'border-box' }}
            />

            <div style={{ display: 'flex', gap: '10px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>
                  Trainer Name:
                </label>
                <input
                  type="text"
                  value={trainerName}
                  onChange={e => setTrainerName(e.target.value)}
                  style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '13px', boxSizing: 'border-box' }}
                />
              </div>
              <div style={{ width: '90px' }}>
                <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>
                  Day (number):
                </label>
                <input
                  type="number"
                  min="1"
                  max="5"
                  value={sessionDay}
                  onChange={e => setSessionDay(Number(e.target.value))}
                  style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '13px', textAlign: 'center', boxSizing: 'border-box' }}
                />
              </div>
            </div>

            <div style={{ marginTop: '16px' }}>
              <button
                onClick={() => setIsRootMounted(!isRootMounted)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '6px',
                  border: isRootMounted ? '1px solid #059669' : '1px solid #dc2626',
                  backgroundColor: isRootMounted ? '#ecfdf5' : '#fee2e2',
                  color: isRootMounted ? '#065f46' : '#991b1b',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {isRootMounted ? '✓ #root Mounted (ReactDOM Active)' : '⚠️ Unmount #root (Simulate Missing Root)'}
              </button>
            </div>
          </div>

          {/* Mounted Component Preview */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '10px',
            padding: '20px',
            border: isRootMounted ? '1px solid #cbd5e1' : '2px dashed #ef4444',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            {isRootMounted ? (
              <div>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#2563eb', textTransform: 'uppercase' }}>
                  Rendered Inside &lt;div id="root"&gt;
                </span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: '6px 0 2px 0' }}>
                  {collegeName}
                </h3>
                <h4 style={{ fontSize: '14px', fontWeight: 700, color: '#2563eb', margin: '0 0 10px 0' }}>
                  {courseTitle}
                </h4>
                <div style={{ fontSize: '12.5px', color: '#64748b', lineHeight: '1.5' }}>
                  <strong>Lead Corporate Trainer:</strong> {trainerName}
                  <br />
                  <strong>Current Session:</strong> Day {sessionDay} of 5 &bull; <span style={{ color: '#059669', fontWeight: 700 }}>Active Training Cohort</span>
                </div>

                <div style={{ marginTop: '14px', padding: '10px 12px', borderRadius: '6px', backgroundColor: '#f1f5f9', fontSize: '12px', color: '#334155' }}>
                  🚀 <strong>Setup Verified:</strong> React 18 createRoot reconciler mounted cleanly with zero runtime warnings.
                </div>
              </div>
            ) : (
              <div style={{ padding: '30px 20px', textAlign: 'center', color: '#dc2626' }}>
                <span style={{ fontSize: '24px', display: 'block', marginBottom: '8px' }}>⚠️</span>
                <strong>Uncaught TypeError: Cannot read properties of null (reading 'render')</strong>
                <p style={{ fontSize: '12px', color: '#64748b', marginTop: '6px' }}>
                  index.html is missing &lt;div id="root"&gt;. React has nowhere to attach!
                </p>
              </div>
            )}

            <div style={{ fontSize: '11.5px', color: '#94a3b8', borderTop: '1px solid #e2e8f0', paddingTop: '8px', marginTop: '12px' }}>
              Component Signature: <code>&lt;WelcomeCard collegeName=... courseTitle=... /&gt;</code>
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
              Module 09 Knowledge Checkpoint
            </span>
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '2px 0 0 0' }}>
              Verify Your Scaffolding Mastery (Question {quizStep} of 5)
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

        {/* Question 1: MCQ (createRoot Role) */}
        {quizStep === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              1. Multiple Choice: What happens if you forget to include <code style={{ color: '#2563eb' }}>&lt;div id="root"&gt;&lt;/div&gt;</code> in <code style={{ color: '#2563eb' }}>index.html</code>?
            </p>
            {[
              { id: 'A', text: 'React creates an invisible root element automatically.' },
              { id: 'B', text: 'document.getElementById("root") returns null, throwing a runtime TypeError and rendering a blank white screen.' },
              { id: 'C', text: 'The browser converts the page into a PDF document.' }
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
                {qAnswers[1] === 'B' ? '✅ Correct! The #root DOM node is the essential anchor where the entire React fiber tree attaches.' : '❌ Without #root, React cannot mount and causes a blank screen.'}
              </div>
            )}
          </div>
        )}

        {/* Question 2: True/False (StrictMode Double-Invoke) */}
        {quizStep === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              2. True or False: In development mode, wrapping components in <code style={{ color: '#2563eb' }}>&lt;React.StrictMode&gt;</code> intentionally executes useEffect hooks twice to help detect side-effect bugs.
            </p>
            {[
              { id: 'T', text: 'True: React.StrictMode double-invokes lifecycle hooks in development to uncover memory leaks and uncleaned subscriptions.' },
              { id: 'F', text: 'False: Executing twice is a bug in the Chrome browser.' }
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
                {qAnswers[2] === 'T' ? '✅ Spot on! StrictMode helps engineers write resilient cleanup functions so components unmount cleanly.' : '❌ StrictMode intentionally executes twice in development.'}
              </div>
            )}
          </div>
        )}

        {/* Question 3: Code Diagnosis */}
        {quizStep === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              3. Code Diagnosis: Identify why the compiler flags an error on line 4:
            </p>
            <div style={{ backgroundColor: '#0f172a', padding: '12px 16px', borderRadius: '8px', color: '#f8fafc', fontFamily: 'monospace', fontSize: '13px' }}>
              <div>interface CardProps {'{'} title: string; day: number; {'}'}</div>
              <div>const Card: React.FC&lt;CardProps&gt; = ({'{'} title, day {'}'}) =&gt; ...;</div>
              <div>// In parent component:</div>
              <div>&lt;Card title="Frontend Workshop" /&gt; // ⚠️ TS2322 Error</div>
            </div>
            {[
              { id: 'A', text: 'Required prop "day" was omitted. In TypeScript, all interface fields are required by default unless marked with "?".' },
              { id: 'B', text: 'title must be written in lowercase.' },
              { id: 'C', text: 'React.FC cannot receive props.' }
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
                {qAnswers[3] === 'A' ? '✅ Correct! TypeScript contracts enforce that all mandatory props must be passed, eliminating missing data bugs.' : '❌ All interface fields without "?" are required.'}
              </div>
            )}
          </div>
        )}

        {/* Question 4: tsconfig settings */}
        {quizStep === 4 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              4. TypeScript Compiler: What does setting <code style={{ color: '#2563eb' }}>"strict": true</code> in <code style={{ color: '#2563eb' }}>tsconfig.json</code> accomplish?
            </p>
            {[
              { id: 'A', text: 'Enables all strict type checking flags, including strictNullChecks, noImplicitAny, and strictFunctionTypes.' },
              { id: 'B', text: 'Forces developers to type code in uppercase.' },
              { id: 'C', text: 'Disables Vite hot reloading.' }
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
                {qAnswers[4] === 'A' ? '✅ Exactly! Strict mode activates maximum type safety across the entire engineering codebase.' : '❌ "strict": true enables strictNullChecks, noImplicitAny, etc.'}
              </div>
            )}
          </div>
        )}

        {/* Question 5: Folder Scaffold Architecture */}
        {quizStep === 5 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              5. Project Architecture: Where do reusable child components (like student trackers and cards) typically reside in a production React project?
            </p>
            {[
              { id: 'A', text: 'Inside src/components/ organized by domain module.' },
              { id: 'B', text: 'Inside node_modules/' },
              { id: 'C', text: 'Inside the browser bookmarks bar.' }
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
                {qAnswers[5] === 'A' ? '✅ Correct! Standard architecture places reusable presentation elements inside src/components/.' : '❌ Components belong in src/components/.'}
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
          <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>🌱</span>
          <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>1. The #root Anchor</h4>
          <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            ReactDOM.createRoot mounts the entire Virtual DOM fiber tree into a single HTML div container.
          </p>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>📐</span>
          <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>2. Strict Types</h4>
          <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            tsconfig.json with "strict": true guarantees null/undefined safety across the whole application.
          </p>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>🧩</span>
          <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>3. Typed Props</h4>
          <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            Define interface contracts for every component to ensure clean, maintainable parent-child data flow.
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
            Ready to inspect the Scaffolding Code?
          </h3>
          <p style={{ fontSize: '13.5px', color: '#64748b', margin: 0 }}>
            Inspect main.tsx, App.tsx, and the live WelcomeCard component in real time.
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
          Enter Module 09 Code Lab &rarr;
        </button>
      </div>

    </div>
  );
};
