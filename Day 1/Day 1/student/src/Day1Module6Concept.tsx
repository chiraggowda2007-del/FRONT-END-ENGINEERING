import React, { useState } from 'react';

interface Day1Module6ConceptProps {
  onNext: () => void;
}

export const Day1Module6Concept: React.FC<Day1Module6ConceptProps> = ({ onNext }) => {
  // --------------------------------------------------------------------------
  // SECTION A STATE (Hook Question)
  // --------------------------------------------------------------------------
  const [hookAnswer, setHookAnswer] = useState<'lockfile' | 'manual' | null>(null);

  // --------------------------------------------------------------------------
  // SECTION B STATE (Ad-hoc vs Deterministic Package Management)
  // --------------------------------------------------------------------------
  const [archTab, setArchTab] = useState<'traditional' | 'npm'>('npm');

  // --------------------------------------------------------------------------
  // SECTION C STATE (4 Core Pillars of npm & SemVer)
  // --------------------------------------------------------------------------
  const [selectedPillar, setSelectedPillar] = useState<string>('semver');

  // --------------------------------------------------------------------------
  // SECTION D STATE (Mini Interactive Experiment - SemVer Resolver)
  // --------------------------------------------------------------------------
  const [testPrefix, setTestPrefix] = useState<'^' | '~' | '='>('^');
  const [testMajor, setTestMajor] = useState<number>(18);
  const [testMinor, setTestMinor] = useState<number>(3);
  const [testPatch, setTestPatch] = useState<number>(1);
  const [selectedDepType, setSelectedDepType] = useState<'dependencies' | 'devDependencies'>('dependencies');

  // --------------------------------------------------------------------------
  // SECTION E STATE (5 Diverse Question Types)
  // --------------------------------------------------------------------------
  const [quizStep, setQuizStep] = useState<number>(1);
  const [qAnswers, setQAnswers] = useState<Record<number, string>>({});

  // Pillars detail dictionary
  const pillarsInfo: Record<string, { title: string; syntax: string; whyNeeded: string; reactUsage: string }> = {
    semver: {
      title: '1. Semantic Versioning (SemVer: MAJOR.MINOR.PATCH)',
      syntax: 'v18.3.1 -> [18 = Breaking Change] . [3 = New Feature] . [1 = Bug Fix]',
      whyNeeded: 'Establishes a universal mathematical contract between package creators and developers so updates do not silently break production.',
      reactUsage: 'Governs every React package upgrade. Caret (^) permits compatible minor/patch upgrades, while tilde (~) locks down minor versions.'
    },
    depTypes: {
      title: '2. dependencies vs devDependencies',
      syntax: 'npm install react --save (dependencies)\nnpm install typescript vite --save-dev (devDependencies)',
      whyNeeded: 'devDependencies are stripped from the final production bundle. Placing build tools in dependencies needlessly balloons client download sizes.',
      reactUsage: 'Production dependencies contain React & ReactDOM; devDependencies hold TypeScript, Vite, ESLint, and @types/react.'
    },
    lockfile: {
      title: '3. Deterministic Builds (package-lock.json)',
      syntax: '{\n  "version": "18.3.1",\n  "integrity": "sha512-H...xyz=="\n}',
      whyNeeded: 'Guarantees that 100 students in the SJBIT computer lab downloading packages on different days receive the exact identical byte-for-byte packages.',
      reactUsage: 'Always commit package-lock.json to Git. CI/CD production pipelines use "npm ci" to enforce zero unexpected drift.'
    },
    scripts: {
      title: '4. npm Scripts Pipeline',
      syntax: '"scripts": {\n  "dev": "vite",\n  "build": "tsc && vite build",\n  "preview": "vite preview"\n}',
      whyNeeded: 'Provides standardized entry-point commands so developers and CI servers do not need to memorize complex CLI flags.',
      reactUsage: '"npm run dev" boots your local HMR server, while "npm run build" triggers type checking and production minification.'
    }
  };

  // SemVer Range Calculation
  const getSemVerResolution = () => {
    if (testPrefix === '^') {
      return `>= ${testMajor}.${testMinor}.${testPatch} < ${testMajor + 1}.0.0 (Allows minor features & patches; blocks breaking changes)`;
    }
    if (testPrefix === '~') {
      return `>= ${testMajor}.${testMinor}.${testPatch} < ${testMajor}.${testMinor + 1}.0 (Allows patch fixes only; locks minor version)`;
    }
    return `Exactly = ${testMajor}.${testMinor}.${testPatch} (Strict pinned version; zero automatic updates)`;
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
            Day 01 &bull; Module 06
          </span>
          <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Node.js, npm Package Management &amp; SemVer</span>
        </div>

        <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', margin: '4px 0 12px 0' }}>
          Why does "npm install" work on your laptop but crash on your classmate's machine?
        </h1>
        <p style={{ fontSize: '15px', color: '#475569', lineHeight: '1.6', margin: '0 0 24px 0' }}>
          Without understanding <code style={{ backgroundColor: '#f1f5f9', padding: '2px 6px', borderRadius: '4px' }}>package.json</code> and <code style={{ backgroundColor: '#f1f5f9', padding: '2px 6px', borderRadius: '4px' }}>package-lock.json</code>, 
          a simple <code style={{ color: '#2563eb', fontWeight: 700 }}>^</code> (caret) symbol can quietly pull in an unvetted package update overnight that breaks the entire application.
        </p>

        {/* Interactive Hook Question Card */}
        <div style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '20px 24px'
        }}>
          <p style={{ fontSize: '14.5px', fontWeight: 700, color: '#1e293b', margin: '0 0 14px 0' }}>
            🤔 Real-World Engineering Scenario: What prevents a third-party library update from breaking production on a Friday night?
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
              Option A: Hoping developers don't release bugs and running "npm update" blindly before deployment.
            </button>
            <button
              onClick={() => setHookAnswer('lockfile')}
              style={{
                flex: '1 1 240px',
                padding: '12px 18px',
                borderRadius: '10px',
                border: hookAnswer === 'lockfile' ? '2px solid #2563eb' : '1px solid #cbd5e1',
                backgroundColor: hookAnswer === 'lockfile' ? '#eff6ff' : '#ffffff',
                color: '#0f172a',
                fontWeight: 700,
                fontSize: '13.5px',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              Option B: Committing <code style={{ color: '#2563eb' }}>package-lock.json</code> and understanding SemVer (<code style={{ color: '#2563eb' }}>^</code> vs <code style={{ color: '#2563eb' }}>~</code>) ranges.
            </button>
          </div>

          {hookAnswer && (
            <div style={{
              marginTop: '16px',
              padding: '14px 18px',
              borderRadius: '8px',
              backgroundColor: hookAnswer === 'lockfile' ? '#ecfdf5' : '#fef2f2',
              border: `1px solid ${hookAnswer === 'lockfile' ? '#a7f3d0' : '#fecaca'}`,
              fontSize: '13.5px',
              lineHeight: '1.5',
              color: hookAnswer === 'lockfile' ? '#065f46' : '#991b1b'
            }}>
              {hookAnswer === 'lockfile' ? (
                <>
                  <strong>🎯 Spot on!</strong> <code style={{ fontWeight: 700 }}>package-lock.json</code> records the exact cryptographic hash (integrity) and exact version of every single nested dependency. It transforms probabilistic dependency trees into deterministic, reproducible production builds.
                </>
              ) : (
                <>
                  <strong>⚠️ Never rely on luck in production!</strong> Thousands of npm packages are published every hour. Without lockfile pinning, two developers running <code style={{ color: '#991b1b' }}>npm install</code> 5 minutes apart can end up with incompatible nested packages.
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
              Two Approaches to Managing Code Dependencies
            </h2>
            <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
              Manual script downloading vs. modern deterministic npm package management.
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
              Old Way: Manual Script Tags (CDN)
            </button>
            <button
              onClick={() => setArchTab('npm')}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
                backgroundColor: archTab === 'npm' ? '#2563eb' : 'transparent',
                color: archTab === 'npm' ? '#ffffff' : '#64748b',
                boxShadow: archTab === 'npm' ? '0 2px 4px rgba(0,0,0,0.06)' : 'none'
              }}
            >
              Modern: Node.js &amp; npm Package Manifest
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
          {archTab === 'npm' ? (
            <>
              <div style={{ color: '#94a3b8' }}>// ✅ Modern package.json: Explicit, version-locked, reproducible manifest</div>
              <div>{'{'}</div>
              <div style={{ paddingLeft: '18px' }}><span style={{ color: '#38bdf8' }}>"name"</span>: <span style={{ color: '#a3e635' }}>"sjbit-student-portal"</span>,</div>
              <div style={{ paddingLeft: '18px' }}><span style={{ color: '#38bdf8' }}>"version"</span>: <span style={{ color: '#a3e635' }}>"1.0.0"</span>,</div>
              <div style={{ paddingLeft: '18px' }}><span style={{ color: '#f59e0b' }}>"dependencies"</span>: {'{'}</div>
              <div style={{ paddingLeft: '36px' }}><span style={{ color: '#e2e8f0' }}>"react"</span>: <span style={{ color: '#a3e635' }}>"^18.3.1"</span>,</div>
              <div style={{ paddingLeft: '36px' }}><span style={{ color: '#e2e8f0' }}>"react-dom"</span>: <span style={{ color: '#a3e635' }}>"^18.3.1"</span></div>
              <div style={{ paddingLeft: '18px' }}>{'}'},</div>
              <div style={{ paddingLeft: '18px' }}><span style={{ color: '#f59e0b' }}>"devDependencies"</span>: {'{'}</div>
              <div style={{ paddingLeft: '36px' }}><span style={{ color: '#e2e8f0' }}>"typescript"</span>: <span style={{ color: '#a3e635' }}>"^5.5.3"</span>,</div>
              <div style={{ paddingLeft: '36px' }}><span style={{ color: '#e2e8f0' }}>"vite"</span>: <span style={{ color: '#a3e635' }}>"^5.4.2"</span></div>
              <div style={{ paddingLeft: '18px' }}>{'}'}</div>
              <div>{'}'}</div>
              <br />
              <div style={{ color: '#38bdf8' }}>// Run: npm install &bull; Installs exact cryptographic hashes from package-lock.json</div>
            </>
          ) : (
            <>
              <div style={{ color: '#ef4444' }}>// ❌ Old Anti-Pattern: Ad-hoc unversioned script tags in index.html</div>
              <div>&lt;script src="https://cdn.jsdelivr.net/npm/react/umd/react.development.js"&gt;&lt;/script&gt;</div>
              <div>&lt;script src="https://cdn.jsdelivr.net/npm/react-dom/umd/react-dom.development.js"&gt;&lt;/script&gt;</div>
              <br />
              <div style={{ color: '#fca5a5' }}>// ⚠️ Risks: Zero offline support, no tree-shaking, CDN downtime, global window pollution</div>
            </>
          )}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* SECTION C: 4 Pillars of npm & SemVer                                  */}
      {/* ===================================================================== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
          The 4 Pillars of npm &amp; Package Architecture
        </h2>
        <p style={{ fontSize: '14px', color: '#64748b', margin: '0 0 20px 0' }}>
          Click each pillar to discover how enterprise engineering teams configure build systems.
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
      {/* SECTION D: Mini Interactive Experiment (SemVer Resolver)             */}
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
          <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Linking the Workshop Project to Real npm Package Resolution</span>
        </div>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>
          Interactive SemVer Resolver &amp; Bundle Cost Analyzer
        </h2>
        <p style={{ fontSize: '14px', color: '#64748b', margin: '0 0 20px 0' }}>
          Adjust the SemVer prefix and version numbers below to observe how npm mathematically computes valid package update ranges.
        </p>

        {/* Experiment Controls */}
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
              Select SemVer Operator:
            </label>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              {(['^', '~', '='] as const).map(p => (
                <button
                  key={p}
                  onClick={() => setTestPrefix(p)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: testPrefix === p ? '2px solid #2563eb' : '1px solid #cbd5e1',
                    backgroundColor: testPrefix === p ? '#eff6ff' : '#ffffff',
                    color: testPrefix === p ? '#1d4ed8' : '#475569',
                    fontWeight: 800,
                    fontSize: '13px',
                    cursor: 'pointer'
                  }}
                >
                  {p === '^' ? '^ Caret (Compatible)' : p === '~' ? '~ Tilde (Patch only)' : '= Exact (Pinned)'}
                </button>
              ))}
            </div>

            <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '6px' }}>
              Version (MAJOR . MINOR . PATCH):
            </label>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '16px' }}>
              <input
                type="number"
                value={testMajor}
                onChange={e => setTestMajor(Math.max(0, Number(e.target.value)))}
                style={{ width: '60px', padding: '6px 8px', borderRadius: '6px', border: '1px solid #cbd5e1', textAlign: 'center', fontWeight: 700 }}
              />
              <span>.</span>
              <input
                type="number"
                value={testMinor}
                onChange={e => setTestMinor(Math.max(0, Number(e.target.value)))}
                style={{ width: '60px', padding: '6px 8px', borderRadius: '6px', border: '1px solid #cbd5e1', textAlign: 'center', fontWeight: 700 }}
              />
              <span>.</span>
              <input
                type="number"
                value={testPatch}
                onChange={e => setTestPatch(Math.max(0, Number(e.target.value)))}
                style={{ width: '60px', padding: '6px 8px', borderRadius: '6px', border: '1px solid #cbd5e1', textAlign: 'center', fontWeight: 700 }}
              />
            </div>

            <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '6px' }}>
              Dependency Classification:
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              {(['dependencies', 'devDependencies'] as const).map(type => (
                <button
                  key={type}
                  onClick={() => setSelectedDepType(type)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: selectedDepType === type ? '2px solid #059669' : '1px solid #cbd5e1',
                    backgroundColor: selectedDepType === type ? '#ecfdf5' : '#ffffff',
                    color: selectedDepType === type ? '#065f46' : '#475569',
                    fontWeight: 700,
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Computed Resolution Output Card */}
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
              <span style={{ fontSize: '11px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>
                npm Resolver Output
              </span>
              <h4 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: '4px 0 10px 0' }}>
                {testPrefix === '=' ? '' : testPrefix}{testMajor}.{testMinor}.{testPatch}
              </h4>

              <div style={{ backgroundColor: '#0f172a', color: '#38bdf8', padding: '10px 12px', borderRadius: '6px', fontSize: '12.5px', fontFamily: 'monospace', marginBottom: '12px' }}>
                {getSemVerResolution()}
              </div>

              <div style={{ fontSize: '13px', color: '#475569' }}>
                Production Bundle Impact:{' '}
                <strong style={{ color: selectedDepType === 'dependencies' ? '#dc2626' : '#059669' }}>
                  {selectedDepType === 'dependencies' ? 'Included in client bundle (Ship to user)' : 'Stripped at compile-time (Zero KB in bundle)'}
                </strong>
              </div>
            </div>

            <div style={{ fontSize: '11.5px', color: '#94a3b8', borderTop: '1px solid #e2e8f0', paddingTop: '8px', marginTop: '12px' }}>
              Applies to: {selectedDepType === 'dependencies' ? 'react, react-dom' : 'typescript, vite, @types/react'}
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
              Module 06 Knowledge Checkpoint
            </span>
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '2px 0 0 0' }}>
              Verify Your npm &amp; SemVer Mastery (Question {quizStep} of 5)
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

        {/* Question 1: MCQ (dependencies vs devDependencies) */}
        {quizStep === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              1. Multiple Choice: Where should build tools like TypeScript and Vite be placed in <code style={{ color: '#2563eb' }}>package.json</code>?
            </p>
            {[
              { id: 'A', text: 'In "dependencies", because every package must be shipped to end users.' },
              { id: 'B', text: 'In "devDependencies", because they are only needed during compilation and not inside the final client browser bundle.' },
              { id: 'C', text: 'In the index.html <head> section.' }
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
                {qAnswers[1] === 'B' ? '✅ Correct! Placing build tools in devDependencies keeps production client bundles small and fast.' : '❌ Incorrect. Build tools belong in devDependencies.'}
              </div>
            )}
          </div>
        )}

        {/* Question 2: True/False (SemVer Patch Rule) */}
        {quizStep === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              2. True or False: According to official SemVer rules, a PATCH release (e.g. from 18.3.1 to 18.3.2) is allowed to introduce breaking API changes.
            </p>
            {[
              { id: 'T', text: 'True: Any release can contain breaking changes.' },
              { id: 'F', text: 'False: PATCH releases must be backwards-compatible bug fixes only. Breaking changes require a MAJOR version bump.' }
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
                {qAnswers[2] === 'F' ? '✅ Correct! SemVer contract: MAJOR = breaking, MINOR = new feature (backwards-compatible), PATCH = bug fix.' : '❌ Incorrect. Breaking changes strictly require a MAJOR bump.'}
              </div>
            )}
          </div>
        )}

        {/* Question 3: Code Diagnosis */}
        {quizStep === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              3. Code Diagnosis: Identify the architectural mistake in this <code style={{ color: '#2563eb' }}>package.json</code>:
            </p>
            <div style={{ backgroundColor: '#0f172a', padding: '12px 16px', borderRadius: '8px', color: '#f8fafc', fontFamily: 'monospace', fontSize: '13px' }}>
              <div>"dependencies": {'{'}</div>
              <div>  "react": "^18.3.1",</div>
              <div>  "@types/react": "^18.3.5" // ⚠️ Architectural smell!</div>
              <div>{'}'}</div>
            </div>
            {[
              { id: 'A', text: '@types/react is a TypeScript compile-time type declaration and should be in devDependencies, not production dependencies.' },
              { id: 'B', text: 'React cannot be used alongside TypeScript.' },
              { id: 'C', text: 'The caret symbol (^) is illegal in npm.' }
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
                {qAnswers[3] === 'A' ? '✅ Spot on! Type definitions exist purely for the TypeScript compiler and should always live in devDependencies.' : '❌ @types packages are purely development dependencies.'}
              </div>
            )}
          </div>
        )}

        {/* Question 4: Caret vs Tilde */}
        {quizStep === 4 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              4. SemVer Resolution: If a package specifies <code style={{ color: '#2563eb' }}>^2.4.0</code>, will npm automatically update it to <code style={{ color: '#dc2626' }}>3.0.0</code> when published?
            </p>
            {[
              { id: 'A', text: 'Yes, caret allows all updates including major version jumps.' },
              { id: 'B', text: 'No, caret restricts updates to < 3.0.0 (blocks major breaking releases).' },
              { id: 'C', text: 'It will downgrade to 1.0.0.' }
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
                {qAnswers[4] === 'B' ? '✅ Exactly! The caret operator blocks breaking changes by capping the upper bound at the next major version.' : '❌ Caret prevents major breaking version bumps.'}
              </div>
            )}
          </div>
        )}

        {/* Question 5: Lockfile Value */}
        {quizStep === 5 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              5. Production Best Practice: Why must <code style={{ color: '#2563eb' }}>package-lock.json</code> always be committed to version control (Git)?
            </p>
            {[
              { id: 'A', text: 'It guarantees every team member and production server installs the exact same nested dependency tree with verified checksums.' },
              { id: 'B', text: 'Git requires every repository to have a file ending in .lock.' },
              { id: 'C', text: 'It makes the node_modules folder delete itself automatically.' }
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
                {qAnswers[5] === 'A' ? '✅ 100% correct! Lockfiles eliminate the "works on my machine" syndrome in software engineering.' : '❌ Lockfiles guarantee reproducible builds across all environments.'}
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
          <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>🔢</span>
          <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>1. Strict SemVer Contract</h4>
          <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            MAJOR = breaking changes, MINOR = backwards-compatible features, PATCH = bug fixes.
          </p>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>🛡️</span>
          <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>2. Lockfile Security</h4>
          <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            package-lock.json guarantees reproducible builds and cryptographically verified dependency trees.
          </p>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>⚡</span>
          <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>3. Bundle Optimization</h4>
          <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            Keep compilers and test harnesses in devDependencies to avoid bloating client download sizes.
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
            Ready to inspect the package.json manifest code?
          </h3>
          <p style={{ fontSize: '13.5px', color: '#64748b', margin: 0 }}>
            Inspect the live SemVer Dependency Inspector and test script pipelines in real time.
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
          Enter Module 06 Code Lab &rarr;
        </button>
      </div>

    </div>
  );
};
