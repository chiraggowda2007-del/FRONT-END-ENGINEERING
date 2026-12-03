import React, { useState } from 'react';

// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 10: Hands-On Capstone: Building & Publishing to GitHub
// Interactive Component: Day1CapstonePublisher
// Live Terminal Build Runner + GitHub Cloud Simulator + Day 1 Defense Rubric
// ============================================================================

export interface CapstoneChecklistItem {
  moduleId: number;
  moduleName: string;
  technologies: string;
  verified: boolean;
}

export const Day1CapstonePublisher: React.FC = () => {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<'build' | 'github' | 'defense'>('build');

  // Terminal build runner state
  const [buildProgress, setBuildProgress] = useState<number>(0);
  const [isBuilding, setIsBuilding] = useState<boolean>(false);
  const [buildSuccess, setBuildSuccess] = useState<boolean>(false);
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    '$ sjbit-portal-cli status',
    'Repository: sjbit-cse/student-portal-2026',
    'Status: Ready for Capstone production build verification.',
    'Click "Run Capstone Production Build" to execute tsc && vite build.'
  ]);

  // GitHub repo simulator state
  const [activeBranch, setActiveBranch] = useState<string>('main');
  const [copiedUrl, setCopiedUrl] = useState<boolean>(false);

  // Day 1 Engineering Defense Checklist state
  const [defenseItems, setDefenseItems] = useState<CapstoneChecklistItem[]>([
    { moduleId: 1, moduleName: 'Attendance Tracker', technologies: 'React State & Synthetic Events', verified: true },
    { moduleId: 2, moduleName: 'Student Directory', technologies: 'Immutable Arrays (...spread, .filter)', verified: true },
    { moduleId: 3, moduleName: 'Async Cloud Portal', technologies: 'Promises, Async/Await & AbortController', verified: true },
    { moduleId: 4, moduleName: 'Typed Student Registry', technologies: 'TypeScript Interfaces & Literal Unions', verified: true },
    { moduleId: 5, moduleName: 'Generic Data Repository', technologies: 'Reusable Generics <T> & Pagination', verified: true },
    { moduleId: 6, moduleName: 'SemVer & Dependencies', technologies: 'package.json, Caret vs Tilde, Lockfiles', verified: true },
    { moduleId: 7, moduleName: 'Vite & Lightning HMR', technologies: 'Native ESM, Vite Server & Fast Refresh', verified: true },
    { moduleId: 8, moduleName: 'Git Version Control', technologies: 'Conventional Commits, Branches & Pull Requests', verified: true },
    { moduleId: 9, moduleName: 'Project Scaffolding', technologies: 'createRoot(), tsconfig.json & WelcomeCardProps', verified: true },
    { moduleId: 10, moduleName: 'Production Capstone', technologies: 'tsc && vite build, /dist Bundle & GitHub Push', verified: true }
  ]);

  // Handle running simulated build
  const handleRunBuild = () => {
    setIsBuilding(true);
    setBuildProgress(10);
    setBuildSuccess(false);
    setTerminalOutput([
      '$ tsc && vite build',
      '> Compiling TypeScript AST with strict null checks (tsconfig.json)...'
    ]);

    setTimeout(() => {
      setBuildProgress(35);
      setTerminalOutput(prev => [
        ...prev,
        '✓ TypeScript validation: 0 errors found in 58 source files.',
        '> Handing off AST to Vite & Rollup production bundler...'
      ]);
    }, 600);

    setTimeout(() => {
      setBuildProgress(70);
      setTerminalOutput(prev => [
        ...prev,
        '✓ vite v5.4.21 building for production...',
        '✓ transforming (58 modules)...',
        '✓ tree-shaking dead code and minifying CSS/JS assets...'
      ]);
    }, 1200);

    setTimeout(() => {
      setBuildProgress(100);
      setIsBuilding(false);
      setBuildSuccess(true);
      setTerminalOutput(prev => [
        ...prev,
        'dist/index.html                           0.47 kB │ gzip: 0.32 kB',
        'dist/assets/index-CwcsqkAR.css            0.68 kB │ gzip: 0.42 kB',
        'dist/assets/index-CI0v3_Tz.js         1,196.52 kB │ gzip: 229.51 kB',
        '✓ Built in 4.03s',
        '🎉 SUCCESS: Production bundle verified in /dist! Ready for GitHub Pages / Vercel.'
      ]);
    }, 1900);
  };

  const toggleDefenseItem = (modId: number) => {
    setDefenseItems(prev =>
      prev.map(item =>
        item.moduleId === modId ? { ...item, verified: !item.verified } : item
      )
    );
  };

  const verifiedCount = defenseItems.filter(i => i.verified).length;

  return (
    <div style={{
      fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      padding: '24px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
      width: '100%',
      boxSizing: 'border-box'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0', paddingBottom: '14px', marginBottom: '18px' }}>
        <div>
          <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Day 1 • Module 10 Capstone Suite
          </span>
          <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '4px 0 0 0' }}>
            Production Build, GitHub Publisher & Code Defense
          </h2>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setActiveTab('build')}
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
              border: 'none',
              backgroundColor: activeTab === 'build' ? '#0f172a' : '#f1f5f9',
              color: activeTab === 'build' ? '#ffffff' : '#64748b'
            }}
          >
            ⚡ Terminal Build
          </button>
          <button
            onClick={() => setActiveTab('github')}
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
              border: 'none',
              backgroundColor: activeTab === 'github' ? '#0f172a' : '#f1f5f9',
              color: activeTab === 'github' ? '#ffffff' : '#64748b'
            }}
          >
            🐙 GitHub Simulator
          </button>
          <button
            onClick={() => setActiveTab('defense')}
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
              border: 'none',
              backgroundColor: activeTab === 'defense' ? '#0f172a' : '#f1f5f9',
              color: activeTab === 'defense' ? '#ffffff' : '#64748b'
            }}
          >
            🛡️ Code Defense ({verifiedCount}/10)
          </button>
        </div>
      </div>

      {/* TAB 1: TERMINAL BUILD & BUNDLE */}
      {activeTab === 'build' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <p style={{ margin: 0, fontSize: '13px', color: '#475569' }}>
                Simulate the production build pipeline: TypeScript type-check followed by Vite asset bundling.
              </p>
            </div>
            <button
              onClick={handleRunBuild}
              disabled={isBuilding}
              style={{
                padding: '8px 18px',
                backgroundColor: isBuilding ? '#94a3b8' : '#0f172a',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '12px',
                cursor: isBuilding ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              {isBuilding ? 'Compiling AST...' : '🚀 Run Capstone Build (tsc && vite build)'}
            </button>
          </div>

          {/* Progress Bar */}
          {isBuilding && (
            <div style={{ width: '100%', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ width: `${buildProgress}%`, height: '100%', backgroundColor: '#f69322', transition: 'width 0.4s ease' }} />
            </div>
          )}

          {/* Terminal Console Viewport */}
          <div style={{
            backgroundColor: '#0f172a',
            borderRadius: '12px',
            padding: '16px',
            fontFamily: 'Fira Code, Consolas, monospace',
            fontSize: '11px',
            lineHeight: 1.6,
            color: '#38bdf8',
            maxHeight: '260px',
            overflowY: 'auto',
            border: '1px solid #1e293b'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #334155', paddingBottom: '6px', marginBottom: '8px' }}>
              <span style={{ color: '#94a3b8' }}>powershell.exe • SJBIT Day 1 Build Terminal</span>
              <span style={{ color: buildSuccess ? '#34d399' : isBuilding ? '#facc15' : '#94a3b8' }}>
                {buildSuccess ? '● 0 Errors' : isBuilding ? '◐ Compiling' : '○ Idle'}
              </span>
            </div>
            {terminalOutput.map((line, idx) => (
              <div key={idx} style={{
                color: line.startsWith('✓') || line.startsWith('🎉') ? '#34d399' : line.startsWith('>') ? '#fbbf24' : line.startsWith('$') ? '#38bdf8' : '#e2e8f0'
              }}>
                {line}
              </div>
            ))}
          </div>

          {/* Dist Output Summary Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
            <div style={{ backgroundColor: '#f0fdf4', padding: '12px 14px', borderRadius: '8px', border: '1px solid #bbf7d0' }}>
              <span style={{ fontSize: '10px', color: '#166534', fontWeight: 800, textTransform: 'uppercase' }}>HTML Host Shell</span>
              <div style={{ fontSize: '14px', fontWeight: 800, color: '#15803d', marginTop: '2px' }}>dist/index.html</div>
              <span style={{ fontSize: '11px', color: '#166534' }}>0.47 kB (0.32 kB gzip)</span>
            </div>
            <div style={{ backgroundColor: '#eff6ff', padding: '12px 14px', borderRadius: '8px', border: '1px solid #bfdbfe' }}>
              <span style={{ fontSize: '10px', color: '#1e40af', fontWeight: 800, textTransform: 'uppercase' }}>CSS Stylesheet</span>
              <div style={{ fontSize: '14px', fontWeight: 800, color: '#1d4ed8', marginTop: '2px' }}>assets/index-*.css</div>
              <span style={{ fontSize: '11px', color: '#1e40af' }}>0.68 kB (0.42 kB gzip)</span>
            </div>
            <div style={{ backgroundColor: '#fdf4ff', padding: '12px 14px', borderRadius: '8px', border: '1px solid #f5d0fe' }}>
              <span style={{ fontSize: '10px', color: '#86198f', fontWeight: 800, textTransform: 'uppercase' }}>Bundled JavaScript</span>
              <div style={{ fontSize: '14px', fontWeight: 800, color: '#a21caf', marginTop: '2px' }}>assets/index-*.js</div>
              <span style={{ fontSize: '11px', color: '#86198f' }}>1.19 MB (229 kB gzip)</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: GITHUB REPO SIMULATOR */}
      {activeTab === 'github' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Mock GitHub Repository Header */}
          <div style={{ backgroundColor: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '20px' }}>📦</span>
                <span style={{ fontSize: '15px', fontWeight: 700, color: '#0969da' }}>
                  sjbit-cse / student-portal-day1-capstone
                </span>
                <span style={{ fontSize: '10px', padding: '2px 8px', borderRadius: '12px', border: '1px solid #cbd5e1', color: '#64748b' }}>
                  Public
                </span>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText('https://github.com/sjbit-cse/student-portal-day1-capstone.git');
                    setCopiedUrl(true);
                    setTimeout(() => setCopiedUrl(false), 2000);
                  }}
                  style={{
                    padding: '6px 12px',
                    backgroundColor: copiedUrl ? '#10b981' : '#ffffff',
                    color: copiedUrl ? '#ffffff' : '#24292f',
                    border: '1px solid #d0d7de',
                    borderRadius: '6px',
                    fontSize: '11px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  {copiedUrl ? '✓ URL Copied!' : '📋 Clone HTTPS'}
                </button>
              </div>
            </div>

            {/* Branch selector & conventional commit history */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px', borderTop: '1px solid #e2e8f0', paddingTop: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '12px', color: '#64748b' }}>Branch:</span>
                <select
                  value={activeBranch}
                  onChange={e => setActiveBranch(e.target.value)}
                  style={{ padding: '4px 8px', borderRadius: '6px', border: '1px solid #d0d7de', fontSize: '12px', backgroundColor: '#ffffff' }}
                >
                  <option value="main">main (Production)</option>
                  <option value="feature/attendance">feature/attendance-tracker</option>
                  <option value="feature/generics">feature/generic-repository</option>
                </select>
              </div>
              <span style={{ fontSize: '11px', color: '#16a34a', fontWeight: 600 }}>
                ● 10 Commits across 9 Modules Verified
              </span>
            </div>
          </div>

          {/* Commits table */}
          <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden', fontSize: '12px' }}>
            {[
              { sha: 'y9z0a1b', msg: 'chore: configure project scaffolding and WelcomeCardProps (Mod 09)', author: 'Student Team', time: '10m ago' },
              { sha: 'u6v7w8x', msg: 'feat: add git workflow simulator and PR contracts (Mod 08)', author: 'Student Team', time: '25m ago' },
              { sha: 'q3r4s5t', msg: 'feat: configure vite lightning HMR and aliases (Mod 07)', author: 'Student Team', time: '40m ago' },
              { sha: 'm0n1o2p', msg: 'feat: implement GenericRepository<T> & pagination (Mod 05)', author: 'Student Team', time: '1h ago' },
              { sha: 'a1b2c3d', msg: 'feat: initialize student portal attendance tracker (Mod 01)', author: 'Student Team', time: '2h ago' }
            ].map(c => (
              <div
                key={c.sha}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 14px',
                  borderBottom: '1px solid #f1f5f9',
                  backgroundColor: '#ffffff'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontFamily: 'monospace', color: '#0969da', fontWeight: 600 }}>{c.sha}</span>
                  <span style={{ color: '#24292f' }}>{c.msg}</span>
                </div>
                <div style={{ display: 'flex', gap: '12px', color: '#64748b', fontSize: '11px' }}>
                  <span>{c.author}</span>
                  <span>{c.time}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Production Deployment Badge */}
          <div style={{
            padding: '10px 14px',
            backgroundColor: '#f0fdf4',
            borderRadius: '8px',
            border: '1px solid #bbf7d0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '11px',
            color: '#166534'
          }}>
            <span>🌐 <strong>Live Production Environment:</strong> https://sjbit-cse.github.io/student-portal/</span>
            <span style={{ fontWeight: 700, backgroundColor: '#dcfce7', padding: '3px 8px', borderRadius: '4px' }}>ACTIVE 🟢</span>
          </div>
        </div>
      )}

      {/* TAB 3: CODE DEFENSE CHECKLIST */}
      {activeTab === 'defense' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ margin: 0, fontSize: '13px', color: '#475569' }}>
              Verify every architectural concept mastered during Day 1 before final trainer evaluation:
            </p>
            <span style={{
              fontSize: '12px',
              fontWeight: 800,
              color: verifiedCount === 10 ? '#16a34a' : '#f69322',
              backgroundColor: verifiedCount === 10 ? '#dcfce7' : '#fff7ed',
              padding: '4px 10px',
              borderRadius: '6px'
            }}>
              {verifiedCount} / 10 Milestones Signed Off
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
            {defenseItems.map(item => (
              <div
                key={item.moduleId}
                onClick={() => toggleDefenseItem(item.moduleId)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  backgroundColor: item.verified ? '#f0fdf4' : '#ffffff',
                  border: item.verified ? '1px solid #86efac' : '1px solid #e2e8f0',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                <input
                  type="checkbox"
                  checked={item.verified}
                  onChange={() => toggleDefenseItem(item.moduleId)}
                  style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322' }}>
                      MOD 0{item.moduleId}
                    </span>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: item.verified ? '#15803d' : '#64748b' }}>
                      {item.verified ? 'VERIFIED ✓' : 'PENDING'}
                    </span>
                  </div>
                  <h5 style={{ margin: '2px 0 0 0', fontSize: '13px', fontWeight: 700, color: '#0f172a' }}>
                    {item.moduleName}
                  </h5>
                  <span style={{ fontSize: '11px', color: '#64748b' }}>
                    {item.technologies}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {verifiedCount === 10 && (
            <div style={{
              padding: '14px 18px',
              backgroundColor: '#ecfdf5',
              borderRadius: '10px',
              border: '1px solid #a7f3d0',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              <span style={{ fontSize: '24px' }}>🎓</span>
              <div>
                <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 800, color: '#065f46' }}>
                  Day 1 Engineering Capstone Defense: PASSED WITH DISTINCTION
                </h4>
                <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#047857' }}>
                  All 10 modules, contracts, and deployment protocols verified for SJBIT 3rd Sem B.E. Computer Science.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
