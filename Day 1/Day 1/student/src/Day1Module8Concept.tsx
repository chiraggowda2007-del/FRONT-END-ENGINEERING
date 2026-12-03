import React, { useState } from 'react';

interface Day1Module8ConceptProps {
  onNext: () => void;
}

export const Day1Module8Concept: React.FC<Day1Module8ConceptProps> = ({ onNext }) => {
  // --------------------------------------------------------------------------
  // SECTION A STATE (Hook Question)
  // --------------------------------------------------------------------------
  const [hookAnswer, setHookAnswer] = useState<'branch' | 'direct' | null>(null);

  // --------------------------------------------------------------------------
  // SECTION B STATE (Direct Main Commits vs Pull Request Workflow)
  // --------------------------------------------------------------------------
  const [archTab, setArchTab] = useState<'traditional' | 'gitflow'>('gitflow');

  // --------------------------------------------------------------------------
  // SECTION C STATE (4 Core Pillars of Git & GitHub)
  // --------------------------------------------------------------------------
  const [selectedPillar, setSelectedPillar] = useState<string>('branching');

  // --------------------------------------------------------------------------
  // SECTION D STATE (Mini Interactive Experiment - Conventional Commit & Conflict)
  // --------------------------------------------------------------------------
  const [commitType, setCommitType] = useState<'feat' | 'fix' | 'refactor' | 'docs' | 'chore'>('feat');
  const [commitScope, setCommitScope] = useState<string>('tracker');
  const [commitMessage, setCommitMessage] = useState<string>('add attendance verification status badge');
  const [conflictResolvedChoice, setConflictResolvedChoice] = useState<'current' | 'incoming' | 'both' | null>(null);

  // --------------------------------------------------------------------------
  // SECTION E STATE (5 Diverse Question Types)
  // --------------------------------------------------------------------------
  const [quizStep, setQuizStep] = useState<number>(1);
  const [qAnswers, setQAnswers] = useState<Record<number, string>>({});

  // Pillars detail dictionary
  const pillarsInfo: Record<string, { title: string; syntax: string; whyNeeded: string; reactUsage: string }> = {
    branching: {
      title: '1. Feature Branching & Trunk-Based Development',
      syntax: 'git checkout -b feature/attendance-v2\ngit push -u origin feature/attendance-v2',
      whyNeeded: 'Isolates work-in-progress code from production. Protects the main branch so customers always receive working builds.',
      reactUsage: 'Every student in a hackathon team creates a dedicated branch per feature (e.g. feature/student-api) to avoid stepping on teammates’ code.'
    },
    conventional: {
      title: '2. Conventional Commits Specification',
      syntax: 'feat(scope): brief description\nfix(scope): fix bug\nchore(deps): update packages',
      whyNeeded: 'Creates human-readable, machine-parseable Git logs that automatically generate automated changelogs and trigger SemVer bumps.',
      reactUsage: 'Standard industry convention used by React, Angular, and Vite teams worldwide for clear Git commit logs.'
    },
    pullRequests: {
      title: '3. Pull Requests & CI/CD Status Checks',
      syntax: 'Pull Request #42: feat(auth) -> main\nChecks: [✓ TypeScript Build] [✓ Unit Tests] [✓ Lint]',
      whyNeeded: 'Enables peer review, architectural feedback, and automated test execution before any line of code is merged into production.',
      reactUsage: 'Prevents broken builds or unformatted code from reaching the main branch via automated GitHub Actions workflows.'
    },
    conflicts: {
      title: '4. Merge Conflict Resolution',
      syntax: '<<<<<<< HEAD (Current on main)\nconst port = 5171;\n=======\nconst port = 5173;\n>>>>>>> feature/port-update',
      whyNeeded: 'Occurs when two developers edit the same lines in the same file. Git forces human engineers to explicitly choose the correct code.',
      reactUsage: 'Essential engineering skill when merging collaborative React component state updates or router path changes.'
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
            Day 01 &bull; Module 08
          </span>
          <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Git Version Control, Branching &amp; GitHub Workflows</span>
        </div>

        <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', margin: '4px 0 12px 0' }}>
          Why is committing directly to "main" like performing surgery on an active athlete?
        </h1>
        <p style={{ fontSize: '15px', color: '#475569', lineHeight: '1.6', margin: '0 0 24px 0' }}>
          Working directly on the main branch is dangerous—one typo breaks production for all users. 
          Branching takes code into an isolated sterile room where features can be developed, tested, reviewed, and certified before safely merging back.
        </p>

        {/* Interactive Hook Question Card */}
        <div style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '20px 24px'
        }}>
          <p style={{ fontSize: '14.5px', fontWeight: 700, color: '#1e293b', margin: '0 0 14px 0' }}>
            🤔 Engineering Team Question: How do professional software teams protect their production codebase?
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setHookAnswer('direct')}
              style={{
                flex: '1 1 240px',
                padding: '12px 18px',
                borderRadius: '10px',
                border: hookAnswer === 'direct' ? '2px solid #cbd5e1' : '1px solid #cbd5e1',
                backgroundColor: hookAnswer === 'direct' ? '#f1f5f9' : '#ffffff',
                color: '#475569',
                fontWeight: 600,
                fontSize: '13.5px',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              Option A: Give all 50 engineers direct push access to <code style={{ color: '#dc2626' }}>main</code> without code review.
            </button>
            <button
              onClick={() => setHookAnswer('branch')}
              style={{
                flex: '1 1 240px',
                padding: '12px 18px',
                borderRadius: '10px',
                border: hookAnswer === 'branch' ? '2px solid #2563eb' : '1px solid #cbd5e1',
                backgroundColor: hookAnswer === 'branch' ? '#eff6ff' : '#ffffff',
                color: '#0f172a',
                fontWeight: 700,
                fontSize: '13.5px',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              Option B: Require feature branches, automated CI checks, and Pull Request peer reviews before merging.
            </button>
          </div>

          {hookAnswer && (
            <div style={{
              marginTop: '16px',
              padding: '14px 18px',
              borderRadius: '8px',
              backgroundColor: hookAnswer === 'branch' ? '#ecfdf5' : '#fef2f2',
              border: `1px solid ${hookAnswer === 'branch' ? '#a7f3d0' : '#fecaca'}`,
              fontSize: '13.5px',
              lineHeight: '1.5',
              color: hookAnswer === 'branch' ? '#065f46' : '#991b1b'
            }}>
              {hookAnswer === 'branch' ? (
                <>
                  <strong>🎯 Spot on!</strong> Branch protection rules on GitHub ensure that no code reaches <code style={{ fontWeight: 700 }}>main</code> without passing TypeScript compilation, automated unit tests, and at least one peer code review.
                </>
              ) : (
                <>
                  <strong>⚠️ That leads to catastrophic production outages!</strong> If 50 developers push directly to main simultaneously, broken code, syntax errors, and merge collisions instantly break the live product.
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
              Direct Commits vs. Pull Request Gateways
            </h2>
            <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
              Compare high-risk cowboy coding with enterprise branch workflows.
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
              Cowboy Coding (Direct to Main)
            </button>
            <button
              onClick={() => setArchTab('gitflow')}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
                backgroundColor: archTab === 'gitflow' ? '#2563eb' : 'transparent',
                color: archTab === 'gitflow' ? '#ffffff' : '#64748b',
                boxShadow: archTab === 'gitflow' ? '0 2px 4px rgba(0,0,0,0.06)' : 'none'
              }}
            >
              Enterprise Pull Request Workflow
            </button>
          </div>
        </div>

        {/* Visual Comparison Box */}
        <div style={{
          backgroundColor: '#0f172a',
          borderRadius: '12px',
          padding: '20px',
          color: '#f8fafc',
          fontFamily: 'Consolas, Monaco, monospace',
          fontSize: '13px',
          lineHeight: '1.6'
        }}>
          {archTab === 'gitflow' ? (
            <>
              <div style={{ color: '#94a3b8' }}>// ✅ Enterprise Git Flow: Isolated &amp; Gatekept</div>
              <div style={{ color: '#38bdf8' }}>1. Developer creates branch: git checkout -b feature/student-registry</div>
              <div style={{ color: '#e2e8f0' }}>2. Makes Conventional Commits: git commit -m "feat(registry): add typed roster"</div>
              <div style={{ color: '#e2e8f0' }}>3. Pushes to remote: git push -u origin feature/student-registry</div>
              <div style={{ color: '#f59e0b' }}>4. Opens Pull Request #14 &bull; CI triggers: [tsc && vite build] &bull; Status: PASS</div>
              <div style={{ color: '#a3e635' }}>5. Senior Engineer reviews &amp; approves &bull; Squash &amp; Merge into main</div>
            </>
          ) : (
            <>
              <div style={{ color: '#ef4444' }}>// ❌ Cowboy Coding Anti-Pattern: Chaos on Main</div>
              <div style={{ color: '#fca5a5' }}>git checkout main</div>
              <div style={{ color: '#fca5a5' }}>git commit -m "fixed stuff" // Unclear message</div>
              <div style={{ color: '#fca5a5' }}>git push origin main        // Overwrites classmate's changes, breaks build for team</div>
            </>
          )}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* SECTION C: 4 Pillars of Enterprise Git & GitHub                       */}
      {/* ===================================================================== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
          The 4 Pillars of Enterprise Version Control
        </h2>
        <p style={{ fontSize: '14px', color: '#64748b', margin: '0 0 20px 0' }}>
          Click each pillar to discover how collaborative engineering teams ship code reliably.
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
      {/* SECTION D: Mini Interactive Experiment (Commit & Conflict)           */}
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
          <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Conventional Commit Builder &amp; Merge Conflict Resolver</span>
        </div>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>
          Interactive Conventional Commit Builder &amp; Conflict Test Bench
        </h2>
        <p style={{ fontSize: '14px', color: '#64748b', margin: '0 0 20px 0' }}>
          Configure a conventional commit for our Student Portal project and test resolving a simulated Git merge conflict.
        </p>

        {/* Experiment Controls Grid */}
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
              1. Select Commit Type:
            </label>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
              {(['feat', 'fix', 'refactor', 'docs', 'chore'] as const).map(type => (
                <button
                  key={type}
                  onClick={() => setCommitType(type)}
                  style={{
                    padding: '5px 12px',
                    borderRadius: '6px',
                    border: commitType === type ? '2px solid #2563eb' : '1px solid #cbd5e1',
                    backgroundColor: commitType === type ? '#eff6ff' : '#ffffff',
                    color: commitType === type ? '#1d4ed8' : '#475569',
                    fontWeight: 700,
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  {type}
                </button>
              ))}
            </div>

            <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '6px' }}>
              2. Scope (e.g. tracker, directory, async, types):
            </label>
            <input
              type="text"
              value={commitScope}
              onChange={e => setCommitScope(e.target.value)}
              style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '13px', marginBottom: '14px', boxSizing: 'border-box' }}
            />

            <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '6px' }}>
              3. Description:
            </label>
            <input
              type="text"
              value={commitMessage}
              onChange={e => setCommitMessage(e.target.value)}
              style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '13px', boxSizing: 'border-box' }}
            />
          </div>

          {/* Formatted Conventional Commit Output & Conflict Resolver */}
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
                Conventional Commit Output
              </span>
              <div style={{ backgroundColor: '#0f172a', color: '#a3e635', padding: '10px 14px', borderRadius: '6px', fontSize: '13px', fontFamily: 'monospace', margin: '8px 0 14px 0' }}>
                git commit -m "{commitType}({commitScope}): {commitMessage}"
              </div>

              {/* Conflict Simulation */}
              <span style={{ fontSize: '11px', fontWeight: 800, color: '#dc2626', textTransform: 'uppercase' }}>
                Simulate Merge Conflict Resolution:
              </span>
              <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '6px', padding: '10px', marginTop: '6px', fontSize: '12px', fontFamily: 'monospace' }}>
                <div>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD (main branch)</div>
                <div style={{ color: '#2563eb' }}>const studentName = 'Aditya Rao (Anchor)';</div>
                <div>=======</div>
                <div style={{ color: '#059669' }}>const studentName = 'Aditya Rao, B.E. (CSE)';</div>
                <div>&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature/profile-titles</div>
              </div>

              <div style={{ display: 'flex', gap: '6px', marginTop: '10px' }}>
                <button
                  onClick={() => setConflictResolvedChoice('current')}
                  style={{ flex: 1, padding: '5px', borderRadius: '4px', border: '1px solid #cbd5e1', backgroundColor: conflictResolvedChoice === 'current' ? '#eff6ff' : '#ffffff', color: '#1d4ed8', fontSize: '11px', fontWeight: 700, cursor: 'pointer' }}
                >
                  Accept Current
                </button>
                <button
                  onClick={() => setConflictResolvedChoice('incoming')}
                  style={{ flex: 1, padding: '5px', borderRadius: '4px', border: '1px solid #cbd5e1', backgroundColor: conflictResolvedChoice === 'incoming' ? '#ecfdf5' : '#ffffff', color: '#065f46', fontSize: '11px', fontWeight: 700, cursor: 'pointer' }}
                >
                  Accept Incoming
                </button>
                <button
                  onClick={() => setConflictResolvedChoice('both')}
                  style={{ flex: 1, padding: '5px', borderRadius: '4px', border: '1px solid #cbd5e1', backgroundColor: conflictResolvedChoice === 'both' ? '#faf5ff' : '#ffffff', color: '#7e22ce', fontSize: '11px', fontWeight: 700, cursor: 'pointer' }}
                >
                  Accept Both
                </button>
              </div>
            </div>

            {conflictResolvedChoice && (
              <div style={{ marginTop: '12px', padding: '8px 12px', borderRadius: '6px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', fontSize: '12px', color: '#166534' }}>
                ✅ Conflict Resolved: Merged cleanly into main branch. Ready to git push!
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
              Module 08 Knowledge Checkpoint
            </span>
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '2px 0 0 0' }}>
              Verify Your Git &amp; GitHub Mastery (Question {quizStep} of 5)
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

        {/* Question 1: MCQ (Branching Purpose) */}
        {quizStep === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              1. Multiple Choice: Why do software engineering teams create feature branches instead of committing to main?
            </p>
            {[
              { id: 'A', text: 'To isolate work-in-progress code and allow peer review before affecting production stability.' },
              { id: 'B', text: 'To delete previous git commits from server history.' },
              { id: 'C', text: 'Because Git prohibits committing to main.' }
            ].map(opt => (
              <button
                key={opt.id}
                onClick={() => setQAnswers({ ...qAnswers, 1: opt.id })}
                style={{
                  padding: '12px 18px',
                  borderRadius: '10px',
                  border: qAnswers[1] === opt.id ? (opt.id === 'A' ? '2px solid #10b981' : '2px solid #ef4444') : '1px solid #cbd5e1',
                  backgroundColor: qAnswers[1] === opt.id ? (opt.id === 'A' ? '#ecfdf5' : '#fef2f2') : '#ffffff',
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
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: qAnswers[1] === 'A' ? '#ecfdf5' : '#fef2f2', color: qAnswers[1] === 'A' ? '#065f46' : '#991b1b', fontSize: '13px' }}>
                {qAnswers[1] === 'A' ? '✅ Correct! Feature branches isolate changes, allowing tests and reviews to certify quality before merging.' : '❌ Feature branches protect production stability.'}
              </div>
            )}
          </div>
        )}

        {/* Question 2: True/False (.gitignore) */}
        {quizStep === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              2. True or False: You should commit the <code style={{ color: '#2563eb' }}>node_modules/</code> directory and <code style={{ color: '#2563eb' }}>.env</code> files containing secret API keys to public GitHub repositories.
            </p>
            {[
              { id: 'T', text: 'True: Everything in the project directory must be pushed to GitHub.' },
              { id: 'F', text: 'False: node_modules (gigabytes of dependencies) and .env (secret credentials) MUST be listed in .gitignore.' }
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
                {qAnswers[2] === 'F' ? '✅ Correct! Never commit node_modules or secrets. Always list them in .gitignore.' : '❌ Committing secrets or node_modules is a severe security vulnerability.'}
              </div>
            )}
          </div>
        )}

        {/* Question 3: Conventional Commit Diagnosis */}
        {quizStep === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              3. Conventional Commits: Which commit message follows the Conventional Commit specification?
            </p>
            {[
              { id: 'A', text: 'fix(auth): prevent null token crash on student logout' },
              { id: 'B', text: 'fixed stuff and updated files' },
              { id: 'C', text: 'WIP: trying to make attendance work' }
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
                {qAnswers[3] === 'A' ? '✅ Spot on! "fix(auth): prevent null token crash" follows the type(scope): description structure.' : '❌ Conventional commits require a formal type(scope): message format.'}
              </div>
            )}
          </div>
        )}

        {/* Question 4: Merge Conflict Markers */}
        {quizStep === 4 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              4. Conflict Markers: In a Git merge conflict, what does the code between <code style={{ color: '#2563eb' }}>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code> and <code style={{ color: '#2563eb' }}>=======</code> represent?
            </p>
            {[
              { id: 'A', text: 'The current changes on the branch you are currently standing on (e.g. main).' },
              { id: 'B', text: 'Deleted code that cannot be recovered.' },
              { id: 'C', text: 'Code downloaded from a virus scanner.' }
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
                {qAnswers[4] === 'A' ? '✅ Correct! HEAD marks your local/current branch code, while the lower block represents incoming changes.' : '❌ HEAD represents the active branch being merged into.'}
              </div>
            )}
          </div>
        )}

        {/* Question 5: CI/CD Checks */}
        {quizStep === 5 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              5. GitHub Workflows: What is the primary purpose of running automated GitHub Actions on a Pull Request?
            </p>
            {[
              { id: 'A', text: 'To automatically run tests, type checking (tsc), and linting before allowing a merge, preventing broken builds.' },
              { id: 'B', text: 'To email all teachers whenever a student types a comment.' },
              { id: 'C', text: 'To restart the student’s computer.' }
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
                {qAnswers[5] === 'A' ? '✅ 100% correct! CI status checks automate quality assurance and safeguard the production branch.' : '❌ Automated CI workflows verify code quality before merging.'}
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
          <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>🌿</span>
          <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>1. Feature Branching</h4>
          <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            Never commit directly to main. Create isolated branches for every feature and bugfix.
          </p>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>✍️</span>
          <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>2. Conventional Commits</h4>
          <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            Use type(scope): message for crystal-clear history and automated SemVer release notes.
          </p>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>🔍</span>
          <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>3. PR Peer Reviews</h4>
          <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            Automate CI checks and leverage code reviews to maintain high engineering standards.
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
            Ready to inspect the Git Workflow Code?
          </h3>
          <p style={{ fontSize: '13.5px', color: '#64748b', margin: 0 }}>
            Inspect Git commit contracts, merge resolution algorithms, and interactive commit logs.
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
          Enter Module 08 Code Lab &rarr;
        </button>
      </div>

    </div>
  );
};
