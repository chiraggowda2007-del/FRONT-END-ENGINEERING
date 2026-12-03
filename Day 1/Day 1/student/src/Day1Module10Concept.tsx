import React, { useState } from 'react';

// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 10: Hands-On Capstone: Building & Publishing to GitHub
// Concept Discovery Page: ASK → EXPLORE → UNDERSTAND → EXPERIMENT → MASTER
// ============================================================================

interface Day1Module10ConceptProps {
  onNext: () => void;
}

export const Day1Module10Concept: React.FC<Day1Module10ConceptProps> = ({ onNext }) => {
  // --------------------------------------------------------------------------
  // SECTION A: HOOK QUESTION STATE
  // --------------------------------------------------------------------------
  const [hookAnswer, setHookAnswer] = useState<'build' | 'raw' | null>(null);

  // --------------------------------------------------------------------------
  // SECTION B: ARCHITECTURE COMPARISON (Dev vs Production Build)
  // --------------------------------------------------------------------------
  const [archTab, setArchTab] = useState<'traditional' | 'production'>('production');

  // --------------------------------------------------------------------------
  // SECTION C: 4 CORE PILLARS OF PRODUCTION RELEASE
  // --------------------------------------------------------------------------
  const [selectedPillar, setSelectedPillar] = useState<string>('pipeline');

  // --------------------------------------------------------------------------
  // SECTION D: INTERACTIVE MINI-EXPERIMENT (Build & Publish Simulator)
  // --------------------------------------------------------------------------
  const [activeStep, setActiveStep] = useState<number>(1);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set([1]));
  const [isPublishing, setIsPublishing] = useState<boolean>(false);
  const [repoUrl, setRepoUrl] = useState<string>('https://github.com/sjbit-cse/student-portal-2026');
  const [simLogs, setSimLogs] = useState<string[]>([
    '✓ Pre-flight: Node.js v20.18.0 detected',
    '✓ Environment verified: Windows x64'
  ]);

  // --------------------------------------------------------------------------
  // SECTION E: 5 DIVERSE QUIZ QUESTIONS
  // --------------------------------------------------------------------------
  const [quizStep, setQuizStep] = useState<number>(1);
  const [qAnswers, setQAnswers] = useState<Record<number, string>>({});

  // 4 Pillars Dictionary
  const pillarsInfo: Record<string, { title: string; syntax: string; whyNeeded: string; enterpriseUsage: string }> = {
    pipeline: {
      title: '1. Dual-Stage Build Pipeline (tsc + vite build)',
      syntax: '"scripts": {\n  "build": "tsc && vite build"\n}',
      whyNeeded: 'Vite uses esbuild for transpilation during development (which skips type-checking for speed). In production, tsc guarantees 100% type safety before Rollup bundles static assets.',
      enterpriseUsage: 'CI/CD automation pipelines (GitHub Actions, Jenkins) fail immediately if tsc finds a single type defect, preventing faulty builds from shipping to production.'
    },
    bundling: {
      title: '2. Asset Hashing & Tree-Shaking (/dist)',
      syntax: 'dist/\n├── index.html               (0.47 kB)\n└── assets/\n    ├── index-CwcsqkAR.css   (0.68 kB)\n    └── index-CI0v3_Tz.js    (1,196 kB)',
      whyNeeded: 'Eliminates dead code (tree-shaking), minifies JavaScript/CSS, and appends cryptographic content hashes (e.g., -CI0v3_Tz) to enable permanent CDN HTTP caching.',
      enterpriseUsage: 'When code updates, only changed file hashes change. Browsers cache unchanged chunks forever, yielding sub-100ms load times worldwide.'
    },
    gitProtocol: {
      title: '3. Clean Git Release Protocol & .gitignore',
      syntax: '# .gitignore\nnode_modules/\ndist/\n.env\n*.local',
      whyNeeded: 'Never commit node_modules (100MB+ of third-party source) or production artifacts (/dist) to source control. Commit only source files, lockfiles, and configs.',
      enterpriseUsage: 'A clean repository clones in 2 seconds, keeps Git history compact, and prevents accidental leakage of API credentials and secrets.'
    },
    codeDefense: {
      title: '4. Capstone Code Defense & Engineering Verification',
      syntax: 'git log --oneline\na1b2c3d feat: add student attendance tracker (Mod 01)\ne4f5g6h feat: add immutable directory (Mod 02)\n...\ny9z0a1b chore: configure project scaffolding (Mod 09)',
      whyNeeded: 'Engineers must defend architectural trade-offs: why TypeScript over JS, why immutability over mutation, why Vite over CRA, and how components scale.',
      enterpriseUsage: 'Lead architects conduct code reviews evaluating architectural integrity, conventional commit rigor, and type contracts.'
    }
  };

  // Step Runner for Mini-Experiment
  const deploymentStepsList = [
    { step: 1, cmd: 'npm.cmd install', desc: 'Resolve package.json dependencies and lockfile' },
    { step: 2, cmd: 'tsc --noEmit', desc: 'Strict TypeScript static type validation' },
    { step: 3, cmd: 'vite build', desc: 'Rollup bundling, tree-shaking, and minification into /dist' },
    { step: 4, cmd: 'git status', desc: 'Verify .gitignore and inspect unstaged changes' },
    { step: 5, cmd: 'git add .', desc: 'Stage application source and configuration files' },
    { step: 6, cmd: 'git commit -m "feat: complete Day 1 foundation"', desc: 'Atomic conventional commit snapshot' },
    { step: 7, cmd: 'git remote add origin <url>', desc: 'Link local repository to remote GitHub endpoint' },
    { step: 8, cmd: 'git push -u origin main', desc: 'Publish master branch to GitHub cloud origin' }
  ];

  const handleRunNextStep = () => {
    if (activeStep < 8) {
      const next = activeStep + 1;
      setActiveStep(next);
      const updated = new Set(completedSteps);
      updated.add(next);
      setCompletedSteps(updated);
      setSimLogs(prev => [
        `✓ Executed: ${deploymentStepsList[activeStep - 1].cmd} (${deploymentStepsList[activeStep - 1].desc})`,
        ...prev
      ]);
    } else {
      setIsPublishing(true);
      setSimLogs(prev => [
        `🎉 SUCCESS: Repository published to ${repoUrl}!`,
        '✓ All 9 modules packaged and verified for Day 1 sign-off.',
        ...prev
      ]);
    }
  };

  return (
    <div style={{
      fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      padding: '28px 36px',
      backgroundColor: '#f8fafc',
      minHeight: '100vh',
      color: '#0f172a',
      width: '100%',
      boxSizing: 'border-box'
    }}>
      {/* Module 10 Top Header Banner */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '24px 30px',
        border: '1px solid #e2e8f0',
        marginBottom: '28px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span style={{
              backgroundColor: '#f69322',
              color: '#ffffff',
              fontSize: '11px',
              fontWeight: 800,
              padding: '3px 10px',
              borderRadius: '6px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              Day 1 • Module 10 (Grand Finale Capstone)
            </span>
            <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600 }}>
              • Production Build, GitHub Publishing & Code Defense
            </span>
          </div>
          <h1 style={{ margin: 0, fontSize: '26px', fontWeight: 800, color: '#0f172a' }}>
            Shipping Enterprise Software: From Localhost to GitHub & Production
          </h1>
          <p style={{ margin: '6px 0 0 0', fontSize: '14px', color: '#475569' }}>
            Learn how professional engineering teams package, bundle, verify, and publish mission-critical React + TypeScript applications.
          </p>
        </div>

        <button
          onClick={onNext}
          style={{
            backgroundColor: '#0f172a',
            color: '#ffffff',
            padding: '12px 24px',
            borderRadius: '10px',
            border: 'none',
            fontSize: '13px',
            fontWeight: 700,
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(15,23,42,0.15)',
            transition: 'all 0.15s ease'
          }}
        >
          Open Capstone Code Lab & Live Publisher &rarr;
        </button>
      </div>

      {/* ====================================================================== */}
      {/* SECTION A: THE ARCHITECTURAL HOOK                                      */}
      {/* ====================================================================== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '24px 30px',
        border: '1px solid #e2e8f0',
        marginBottom: '24px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <span style={{ fontSize: '18px' }}>🎯</span>
          <h3 style={{ margin: 0, fontSize: '17px', fontWeight: 700, color: '#0f172a' }}>
            Architectural Question: Why does code that runs fine on localhost fail in production?
          </h3>
        </div>

        <p style={{ margin: '0 0 16px 0', fontSize: '14px', color: '#475569', lineHeight: 1.6 }}>
          During local development, your browser loads unminified files directly via Vite's lightning-fast native ES modules. But in production, you have no local dev server. If you commit untested types, push broken node_modules, or forget to build static assets, production deployments crash immediately.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
          <div
            onClick={() => setHookAnswer('raw')}
            style={{
              padding: '16px 20px',
              borderRadius: '12px',
              border: hookAnswer === 'raw' ? '2px solid #ef4444' : '1px solid #e2e8f0',
              backgroundColor: hookAnswer === 'raw' ? '#fef2f2' : '#ffffff',
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span style={{ fontSize: '16px' }}>❌</span>
              <strong style={{ fontSize: '14px', color: '#991b1b' }}>The Amateur Trap: Direct Raw Upload</strong>
            </div>
            <p style={{ margin: 0, fontSize: '12px', color: '#64748b', lineHeight: 1.5 }}>
              Pushing raw TypeScript code and 300MB of node_modules directly to GitHub, expecting cloud hosts to magically compile it without build scripts.
            </p>
          </div>

          <div
            onClick={() => setHookAnswer('build')}
            style={{
              padding: '16px 20px',
              borderRadius: '12px',
              border: hookAnswer === 'build' ? '2px solid #10b981' : '1px solid #e2e8f0',
              backgroundColor: hookAnswer === 'build' ? '#f0fdf4' : '#ffffff',
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span style={{ fontSize: '16px' }}>✅</span>
              <strong style={{ fontSize: '14px', color: '#166534' }}>The Enterprise Standard: Verified Build Pipeline</strong>
            </div>
            <p style={{ margin: 0, fontSize: '12px', color: '#64748b', lineHeight: 1.5 }}>
              Running strict static type verification (<code>tsc</code>), compiling into an optimized hashed <code>/dist</code> bundle, and tracking source via clean Git commits.
            </p>
          </div>
        </div>

        {hookAnswer && (
          <div style={{
            marginTop: '16px',
            padding: '12px 16px',
            borderRadius: '8px',
            backgroundColor: hookAnswer === 'build' ? '#ecfdf5' : '#fff1f2',
            border: '1px solid ' + (hookAnswer === 'build' ? '#a7f3d0' : '#fecdd3'),
            fontSize: '13px',
            color: hookAnswer === 'build' ? '#065f46' : '#9f1239'
          }}>
            {hookAnswer === 'build' ? (
              <span><strong>Correct!</strong> In enterprise systems, you never ship dev dependencies or unverified code. Running <code>npm run build</code> proves your TypeScript contracts are sound before code ever hits Git!</span>
            ) : (
              <span><strong>Common Anti-pattern:</strong> Uploading raw uncompiled files breaks production CDNs. Production requires compiled HTML, minified JS, and optimized CSS bundles!</span>
            )}
          </div>
        )}
      </div>

      {/* ====================================================================== */}
      {/* SECTION B: VISUAL ARCHITECTURE COMPARISON                              */}
      {/* ====================================================================== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '24px 30px',
        border: '1px solid #e2e8f0',
        marginBottom: '24px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Architecture Deep Dive
            </span>
            <h3 style={{ margin: '2px 0 0 0', fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
              Local Development vs. Production Release Artifact
            </h3>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => setArchTab('traditional')}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
                backgroundColor: archTab === 'traditional' ? '#ef4444' : '#f1f5f9',
                color: archTab === 'traditional' ? '#ffffff' : '#64748b'
              }}
            >
              ❌ Unverified Localhost Push
            </button>
            <button
              onClick={() => setArchTab('production')}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
                backgroundColor: archTab === 'production' ? '#10b981' : '#f1f5f9',
                color: archTab === 'production' ? '#ffffff' : '#64748b'
              }}
            >
              ✅ Enterprise Build & Dist Pipeline
            </button>
          </div>
        </div>

        {archTab === 'traditional' ? (
          <div style={{ backgroundColor: '#0f172a', padding: '18px', borderRadius: '12px', color: '#f8fafc', fontFamily: 'monospace', fontSize: '12px' }}>
            <div style={{ color: '#f87171', fontWeight: 700, marginBottom: '8px' }}>// Anti-Pattern: Pushing local dev tree without building</div>
            <div style={{ color: '#94a3b8' }}>$ git add node_modules/ .env.local</div>
            <div style={{ color: '#ef4444' }}>fatal: file exceeds GitHub 100MB limit: node_modules/typescript/lib/typescript.js</div>
            <div style={{ color: '#f87171', marginTop: '6px' }}>❌ Result: Repository bloated to 450MB, security keys leaked, production CDN cannot render raw .tsx files!</div>
          </div>
        ) : (
          <div style={{ backgroundColor: '#0f172a', padding: '18px', borderRadius: '12px', color: '#f8fafc', fontFamily: 'monospace', fontSize: '12px' }}>
            <div style={{ color: '#34d399', fontWeight: 700, marginBottom: '8px' }}>// Enterprise Standard: Verified Static Compilation</div>
            <div style={{ color: '#38bdf8' }}>$ npm run build</div>
            <div style={{ color: '#94a3b8' }}>&gt; tsc &amp;&amp; vite build</div>
            <div style={{ color: '#a7f3d0' }}>✓ 58 modules transformed.</div>
            <div style={{ color: '#f8fafc' }}>dist/index.html                     0.47 kB │ gzip: 0.32 kB</div>
            <div style={{ color: '#f8fafc' }}>dist/assets/index-CwcsqkAR.css      0.68 kB │ gzip: 0.42 kB</div>
            <div style={{ color: '#f8fafc' }}>dist/assets/index-CI0v3_Tz.js   1,196.52 kB │ gzip: 229.51 kB</div>
            <div style={{ color: '#34d399', marginTop: '6px' }}>✓ Built in 4.03s &bull; Ready for GitHub Pages, AWS S3, or Vercel static hosting!</div>
          </div>
        )}
      </div>

      {/* ====================================================================== */}
      {/* SECTION C: 4 CORE PILLARS OF PRODUCTION RELEASE                        */}
      {/* ====================================================================== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '24px 30px',
        border: '1px solid #e2e8f0',
        marginBottom: '24px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          4 Core Pillars
        </span>
        <h3 style={{ margin: '4px 0 16px 0', fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
          The Enterprise Publishing Lifecycle
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px', marginBottom: '18px' }}>
          {Object.keys(pillarsInfo).map(key => {
            const pillar = pillarsInfo[key];
            const isSelected = selectedPillar === key;
            return (
              <button
                key={key}
                onClick={() => setSelectedPillar(key)}
                style={{
                  padding: '12px 14px',
                  borderRadius: '10px',
                  border: isSelected ? '2px solid #0f172a' : '1px solid #e2e8f0',
                  backgroundColor: isSelected ? '#0f172a' : '#f8fafc',
                  color: isSelected ? '#ffffff' : '#334155',
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: '13px',
                  transition: 'all 0.15s ease'
                }}
              >
                {pillar.title}
              </button>
            );
          })}
        </div>

        <div style={{
          backgroundColor: '#f8fafc',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid #e2e8f0'
        }}>
          <h4 style={{ margin: '0 0 8px 0', fontSize: '16px', fontWeight: 700, color: '#0f172a' }}>
            {pillarsInfo[selectedPillar].title}
          </h4>
          <pre style={{
            backgroundColor: '#0f172a',
            color: '#38bdf8',
            padding: '12px 16px',
            borderRadius: '8px',
            fontSize: '12px',
            fontFamily: 'monospace',
            overflowX: 'auto',
            margin: '0 0 12px 0'
          }}>
            <code>{pillarsInfo[selectedPillar].syntax}</code>
          </pre>
          <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#475569', lineHeight: 1.5 }}>
            <strong>Why It Matters:</strong> {pillarsInfo[selectedPillar].whyNeeded}
          </p>
          <p style={{ margin: 0, fontSize: '13px', color: '#166534', lineHeight: 1.5 }}>
            <strong>Enterprise Standard:</strong> {pillarsInfo[selectedPillar].enterpriseUsage}
          </p>
        </div>
      </div>

      {/* ====================================================================== */}
      {/* SECTION D: INTERACTIVE MINI-EXPERIMENT (BUILD & PUBLISH SIMULATOR)     */}
      {/* ====================================================================== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '24px 30px',
        border: '1px solid #e2e8f0',
        marginBottom: '24px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Interactive Mini-Experiment
            </span>
            <h3 style={{ margin: '2px 0 0 0', fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
              Day 1 Capstone 8-Step Publishing Protocol
            </h3>
          </div>
          <button
            onClick={handleRunNextStep}
            disabled={isPublishing}
            style={{
              padding: '8px 18px',
              backgroundColor: isPublishing ? '#10b981' : '#f69322',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '12px',
              cursor: isPublishing ? 'default' : 'pointer'
            }}
          >
            {isPublishing ? '✓ Published to GitHub' : `Execute Step ${activeStep}: ${deploymentStepsList[activeStep - 1].cmd} →`}
          </button>
        </div>

        {/* Step progression pill bar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: '8px',
          marginBottom: '18px'
        }}>
          {deploymentStepsList.map(s => {
            const isDone = completedSteps.has(s.step);
            const isCurrent = activeStep === s.step;
            return (
              <div
                key={s.step}
                style={{
                  padding: '8px 10px',
                  borderRadius: '8px',
                  backgroundColor: isDone ? '#ecfdf5' : '#f8fafc',
                  border: isCurrent ? '2px solid #f69322' : '1px solid ' + (isDone ? '#a7f3d0' : '#e2e8f0'),
                  textAlign: 'center'
                }}
              >
                <div style={{ fontSize: '10px', fontWeight: 800, color: isDone ? '#059669' : '#64748b' }}>
                  STEP {s.step} {isDone ? '✓' : ''}
                </div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#0f172a', fontFamily: 'monospace', marginTop: '2px' }}>
                  {s.cmd}
                </div>
              </div>
            );
          })}
        </div>

        {/* Terminal Logs Viewport */}
        <div style={{
          backgroundColor: '#0f172a',
          borderRadius: '12px',
          padding: '16px',
          fontFamily: 'monospace',
          fontSize: '11px',
          color: '#38bdf8',
          maxHeight: '160px',
          overflowY: 'auto'
        }}>
          <div style={{ color: '#94a3b8', borderBottom: '1px solid #1e293b', paddingBottom: '6px', marginBottom: '8px' }}>
            // Deployment Terminal Session Output:
          </div>
          {simLogs.map((log, idx) => (
            <div key={idx} style={{ color: log.startsWith('✓') || log.startsWith('🎉') ? '#34d399' : '#e2e8f0', marginBottom: '3px' }}>
              {log}
            </div>
          ))}
        </div>
      </div>

      {/* ====================================================================== */}
      {/* SECTION E: 5 DIVERSE CHECKPOINT QUESTIONS                             */}
      {/* ====================================================================== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '24px 30px',
        border: '1px solid #e2e8f0',
        marginBottom: '24px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Module 10 Assessment
            </span>
            <h3 style={{ margin: '2px 0 0 0', fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
              5 Checkpoint Questions (Build, Bundling & GitHub Publishing)
            </h3>
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            {[1, 2, 3, 4, 5].map(stepNum => (
              <button
                key={stepNum}
                onClick={() => setQuizStep(stepNum)}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  border: 'none',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  backgroundColor: quizStep === stepNum ? '#f69322' : qAnswers[stepNum] ? '#10b981' : '#f1f5f9',
                  color: quizStep === stepNum || qAnswers[stepNum] ? '#ffffff' : '#64748b'
                }}
              >
                {stepNum}
              </button>
            ))}
          </div>
        </div>

        {/* Q1: Fill in blank */}
        {quizStep === 1 && (
          <div>
            <h4 style={{ margin: '0 0 8px 0', fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>
              Q1 (Keyword): What is the output folder name created when running <code>vite build</code>?
            </h4>
            <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
              {['dist', 'build', 'out', 'bin'].map(opt => (
                <button
                  key={opt}
                  onClick={() => setQAnswers({ ...qAnswers, 1: opt })}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: qAnswers[1] === opt ? '2px solid #0f172a' : '1px solid #cbd5e1',
                    backgroundColor: qAnswers[1] === opt ? '#0f172a' : '#ffffff',
                    color: qAnswers[1] === opt ? '#ffffff' : '#334155',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: '13px'
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
            {qAnswers[1] && (
              <p style={{ marginTop: '12px', fontSize: '12px', color: qAnswers[1] === 'dist' ? '#16a34a' : '#dc2626' }}>
                {qAnswers[1] === 'dist' ? '✓ Correct! Vite compiles production assets into /dist (distribution).' : '✗ Incorrect. Vite standard is "dist".'}
              </p>
            )}
          </div>
        )}

        {/* Q2: Architectural Decision */}
        {quizStep === 2 && (
          <div>
            <h4 style={{ margin: '0 0 8px 0', fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>
              Q2 (Architecture): Why is <code>tsc && vite build</code> executed instead of just <code>vite build</code>?
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' }}>
              {[
                { id: 'A', text: 'A: Vite transpiles with esbuild without type-checking; tsc is required to ensure 100% type safety' },
                { id: 'B', text: 'B: Vite cannot bundle JavaScript without tsc running first' },
                { id: 'C', text: 'C: tsc reduces the bundle size by 50%' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setQAnswers({ ...qAnswers, 2: opt.id })}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: qAnswers[2] === opt.id ? '2px solid #0f172a' : '1px solid #cbd5e1',
                    backgroundColor: qAnswers[2] === opt.id ? '#0f172a' : '#ffffff',
                    color: qAnswers[2] === opt.id ? '#ffffff' : '#334155',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontSize: '12px'
                  }}
                >
                  {opt.text}
                </button>
              ))}
            </div>
            {qAnswers[2] && (
              <p style={{ marginTop: '12px', fontSize: '12px', color: qAnswers[2] === 'A' ? '#16a34a' : '#dc2626' }}>
                {qAnswers[2] === 'A' ? '✓ Correct! esbuild is blazing fast because it ignores types. Running tsc beforehand guarantees strict type verification.' : '✗ Try again! Think about Vite dev speed vs static type checking.'}
              </p>
            )}
          </div>
        )}

        {/* Q3: Bug Fix */}
        {quizStep === 3 && (
          <div>
            <h4 style={{ margin: '0 0 8px 0', fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>
              Q3 (Bug Fix): A student runs <code>git add .</code> and accidentally stages <code>node_modules/</code>. How do they fix it?
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' }}>
              {[
                { id: 'A', text: 'A: Add node_modules to .gitignore and run git rm -r --cached node_modules' },
                { id: 'B', text: 'B: Delete the repository folder and start over' },
                { id: 'C', text: 'C: Run git push --force' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setQAnswers({ ...qAnswers, 3: opt.id })}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: qAnswers[3] === opt.id ? '2px solid #0f172a' : '1px solid #cbd5e1',
                    backgroundColor: qAnswers[3] === opt.id ? '#0f172a' : '#ffffff',
                    color: qAnswers[3] === opt.id ? '#ffffff' : '#334155',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontSize: '12px'
                  }}
                >
                  {opt.text}
                </button>
              ))}
            </div>
            {qAnswers[3] && (
              <p style={{ marginTop: '12px', fontSize: '12px', color: qAnswers[3] === 'A' ? '#16a34a' : '#dc2626' }}>
                {qAnswers[3] === 'A' ? '✓ Correct! .gitignore blocks future adds, and git rm --cached unstages files from the index.' : '✗ Incorrect. Use git rm --cached with .gitignore.'}
              </p>
            )}
          </div>
        )}

        {/* Q4: Anti-Pattern Identification */}
        {quizStep === 4 && (
          <div>
            <h4 style={{ margin: '0 0 8px 0', fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>
              Q4 (Anti-Pattern): Which file should NEVER be committed to a public GitHub repository?
            </h4>
            <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
              {['.env', 'package.json', 'tsconfig.json', 'README.md'].map(opt => (
                <button
                  key={opt}
                  onClick={() => setQAnswers({ ...qAnswers, 4: opt })}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: qAnswers[4] === opt ? '2px solid #0f172a' : '1px solid #cbd5e1',
                    backgroundColor: qAnswers[4] === opt ? '#0f172a' : '#ffffff',
                    color: qAnswers[4] === opt ? '#ffffff' : '#334155',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: '13px'
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
            {qAnswers[4] && (
              <p style={{ marginTop: '12px', fontSize: '12px', color: qAnswers[4] === '.env' ? '#16a34a' : '#dc2626' }}>
                {qAnswers[4] === '.env' ? '✓ Correct! .env files contain confidential API secrets, tokens, and database keys.' : '✗ Incorrect. Only .env should be protected.'}
              </p>
            )}
          </div>
        )}

        {/* Q5: VTU Engineering Defense */}
        {quizStep === 5 && (
          <div>
            <h4 style={{ margin: '0 0 8px 0', fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>
              Q5 (VTU Defense): In Day 1 Code Defense, how do you prove your architecture scales?
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' }}>
              {[
                { id: 'A', text: 'A: Demonstrate typed props contracts (WelcomeCardProps), GenericRepository<T>, pure state immutability, and zero tsc build errors' },
                { id: 'B', text: 'B: Show that the webpage has lots of animated CSS transitions' },
                { id: 'C', text: 'C: Show how many total lines of code were written' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setQAnswers({ ...qAnswers, 5: opt.id })}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: qAnswers[5] === opt.id ? '2px solid #0f172a' : '1px solid #cbd5e1',
                    backgroundColor: qAnswers[5] === opt.id ? '#0f172a' : '#ffffff',
                    color: qAnswers[5] === opt.id ? '#ffffff' : '#334155',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontSize: '12px'
                  }}
                >
                  {opt.text}
                </button>
              ))}
            </div>
            {qAnswers[5] && (
              <p style={{ marginTop: '12px', fontSize: '12px', color: qAnswers[5] === 'A' ? '#16a34a' : '#dc2626' }}>
                {qAnswers[5] === 'A' ? '✓ Mastered! That is the definitive enterprise engineering defense benchmark for SJBIT 3rd Sem.' : '✗ Try again! Think about architectural contracts.'}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Footer CTA */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 20px',
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        border: '1px solid #e2e8f0',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        <span style={{ fontSize: '13px', color: '#64748b' }}>
          Completed Concept Discovery for Day 1 Capstone? Proceed to the Interactive Code Lab!
        </span>
        <button
          onClick={onNext}
          style={{
            backgroundColor: '#f69322',
            color: '#ffffff',
            padding: '10px 20px',
            borderRadius: '8px',
            border: 'none',
            fontSize: '13px',
            fontWeight: 700,
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(246, 147, 34, 0.3)'
          }}
        >
          Open Capstone Code Lab &rarr;
        </button>
      </div>
    </div>
  );
};
