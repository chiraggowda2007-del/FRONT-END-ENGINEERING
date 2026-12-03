import React, { useState } from 'react';

// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 06: Node.js & npm Package Management: package.json & SemVer
// Extends Modules 1-5: The manifest & build engine powering our Student Portal!
// ============================================================================

export interface DependencyManifest {
  name: string;
  version: string;
  dependencies: Record<string, string>;
  devDependencies: Record<string, string>;
  scripts: Record<string, string>;
}

export function parseSemVer(versionString: string): { major: number; minor: number; patch: number; prefix: string } {
  const prefix = versionString.startsWith('^') ? '^' : versionString.startsWith('~') ? '~' : '';
  const clean = versionString.replace(/^[\^~]/, '');
  const parts = clean.split('.').map(Number);
  return {
    major: parts[0] || 0,
    minor: parts[1] || 0,
    patch: parts[2] || 0,
    prefix
  };
}

export const defaultManifest: DependencyManifest = {
  name: 'sjbit-advanced-frontend-day1',
  version: '1.0.0',
  scripts: {
    dev: 'vite --open',
    build: 'tsc && vite build',
    preview: 'vite preview'
  },
  dependencies: {
    react: '^18.3.1',
    'react-dom': '^18.3.1'
  },
  devDependencies: {
    '@types/react': '^18.3.5',
    '@types/react-dom': '^18.3.0',
    '@vitejs/plugin-react': '^4.3.1',
    typescript: '^5.5.3',
    vite: '^5.4.2'
  }
};

export const SemverDependencyInspector: React.FC = () => {
  const [manifest] = useState<DependencyManifest>(defaultManifest);
  const [selectedPkg, setSelectedPkg] = useState<string>('react');
  const [activeTab, setActiveTab] = useState<'manifest' | 'semver' | 'scripts'>('manifest');
  const [terminalOutput, setTerminalOutput] = useState<string>('Terminal ready. Click an npm script to simulate execution.');

  // Find selected package version
  const pkgVersion =
    manifest.dependencies[selectedPkg] ||
    manifest.devDependencies[selectedPkg] ||
    '^18.3.1';

  const parsed = parseSemVer(pkgVersion);

  const handleRunScript = (scriptName: string) => {
    if (scriptName === 'dev') {
      setTerminalOutput(`$ npm run dev\n> vite --open\n\n  VITE v5.4.2 ready in 240 ms\n  ➜  Local:   http://localhost:5171/\n  ➜  Network: use --host to expose\n  ➜  press h + enter to show help`);
    } else if (scriptName === 'build') {
      setTerminalOutput(`$ npm run build\n> tsc && vite build\n\nvite v5.4.2 building for production...\n✓ 46 modules transformed.\ndist/index.html   0.47 kB\ndist/assets/index.js  981 kB\n✓ built in 2.18s`);
    } else {
      setTerminalOutput(`$ npm run preview\n> vite preview\n\n  ➜  Local:   http://localhost:4173/\n  ➜  Network: use --host to expose`);
    }
  };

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
            Module 06 Production Component
          </span>
          <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: '2px 0 0 0' }}>
            SemVer &amp; Package Manifest Inspector
          </h3>
        </div>
        <span style={{ fontSize: '12px', fontWeight: 700, backgroundColor: '#eff6ff', color: '#1d4ed8', padding: '4px 10px', borderRadius: '6px' }}>
          package.json (V8 Engine)
        </span>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <button
          onClick={() => setActiveTab('manifest')}
          style={{
            padding: '6px 14px',
            borderRadius: '6px',
            border: activeTab === 'manifest' ? '2px solid #2563eb' : '1px solid #cbd5e1',
            backgroundColor: activeTab === 'manifest' ? '#eff6ff' : '#ffffff',
            color: activeTab === 'manifest' ? '#1d4ed8' : '#475569',
            fontWeight: 700,
            fontSize: '12.5px',
            cursor: 'pointer'
          }}
        >
          📄 Dependencies Manifest
        </button>
        <button
          onClick={() => setActiveTab('semver')}
          style={{
            padding: '6px 14px',
            borderRadius: '6px',
            border: activeTab === 'semver' ? '2px solid #2563eb' : '1px solid #cbd5e1',
            backgroundColor: activeTab === 'semver' ? '#eff6ff' : '#ffffff',
            color: activeTab === 'semver' ? '#1d4ed8' : '#475569',
            fontWeight: 700,
            fontSize: '12.5px',
            cursor: 'pointer'
          }}
        >
          🔍 SemVer Calculator
        </button>
        <button
          onClick={() => setActiveTab('scripts')}
          style={{
            padding: '6px 14px',
            borderRadius: '6px',
            border: activeTab === 'scripts' ? '2px solid #2563eb' : '1px solid #cbd5e1',
            backgroundColor: activeTab === 'scripts' ? '#eff6ff' : '#ffffff',
            color: activeTab === 'scripts' ? '#1d4ed8' : '#475569',
            fontWeight: 700,
            fontSize: '12.5px',
            cursor: 'pointer'
          }}
        >
          ⚡ npm Scripts Runner
        </button>
      </div>

      {/* Tab 1: Dependencies Manifest */}
      {activeTab === 'manifest' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Production dependencies */}
          <div style={{ backgroundColor: '#f8fafc', padding: '14px 16px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', fontWeight: 800, color: '#dc2626', textTransform: 'uppercase' }}>
                dependencies (Shipped to User in Production)
              </span>
              <span style={{ fontSize: '11px', color: '#64748b' }}>2 Packages</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {Object.entries(manifest.dependencies).map(([name, ver]) => (
                <div key={name} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', backgroundColor: '#ffffff', padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                  <strong style={{ color: '#0f172a' }}>{name}</strong>
                  <code style={{ color: '#2563eb', fontWeight: 700 }}>{ver}</code>
                </div>
              ))}
            </div>
          </div>

          {/* devDependencies */}
          <div style={{ backgroundColor: '#f8fafc', padding: '14px 16px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', fontWeight: 800, color: '#059669', textTransform: 'uppercase' }}>
                devDependencies (Build Tools &bull; Stripped from Bundle)
              </span>
              <span style={{ fontSize: '11px', color: '#64748b' }}>5 Packages</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {Object.entries(manifest.devDependencies).map(([name, ver]) => (
                <div key={name} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', backgroundColor: '#ffffff', padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                  <strong style={{ color: '#0f172a' }}>{name}</strong>
                  <code style={{ color: '#059669', fontWeight: 700 }}>{ver}</code>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: SemVer Calculator */}
      {activeTab === 'semver' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', display: 'block', marginBottom: '6px' }}>
              Select Package to Parse SemVer:
            </label>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {['react', 'react-dom', 'typescript', 'vite', '@types/react'].map(pkg => (
                <button
                  key={pkg}
                  onClick={() => setSelectedPkg(pkg)}
                  style={{
                    padding: '5px 12px',
                    borderRadius: '6px',
                    border: selectedPkg === pkg ? '2px solid #2563eb' : '1px solid #cbd5e1',
                    backgroundColor: selectedPkg === pkg ? '#eff6ff' : '#ffffff',
                    color: selectedPkg === pkg ? '#1d4ed8' : '#475569',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {pkg}
                </button>
              ))}
            </div>
          </div>

          <div style={{ backgroundColor: '#0f172a', color: '#f8fafc', padding: '16px', borderRadius: '10px', fontFamily: 'monospace', fontSize: '13px' }}>
            <div style={{ color: '#94a3b8' }}>// SemVer Parser Breakdown for: {selectedPkg}</div>
            <div style={{ margin: '8px 0' }}>Raw String: <strong style={{ color: '#38bdf8' }}>"{pkgVersion}"</strong></div>
            <div style={{ color: '#a3e635' }}>Prefix Operator: "{parsed.prefix}" ({parsed.prefix === '^' ? 'Caret: Allows Minor + Patch' : 'Tilde: Allows Patch Only'})</div>
            <div>Major Version: <strong style={{ color: '#f43f5e' }}>{parsed.major}</strong> (Breaking API boundary)</div>
            <div>Minor Version: <strong style={{ color: '#f59e0b' }}>{parsed.minor}</strong> (Backwards-compatible features)</div>
            <div>Patch Version: <strong style={{ color: '#38bdf8' }}>{parsed.patch}</strong> (Backwards-compatible bug fixes)</div>
            <br />
            <div style={{ color: '#e2e8f0', borderTop: '1px solid #334155', paddingTop: '8px' }}>
              Allowed Range: <span style={{ color: '#4ade80' }}>&gt;= {parsed.major}.{parsed.minor}.{parsed.patch} &lt; {parsed.major + 1}.0.0</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Scripts Runner */}
      {activeTab === 'scripts' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', display: 'block', marginBottom: '6px' }}>
              Click an npm Script to Simulate Execution:
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              {Object.entries(manifest.scripts).map(([script, cmd]) => (
                <button
                  key={script}
                  onClick={() => handleRunScript(script)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    backgroundColor: '#ffffff',
                    color: '#0f172a',
                    fontWeight: 700,
                    fontSize: '12.5px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <span style={{ color: '#f69322' }}>▶</span> npm run {script}
                </button>
              ))}
            </div>
          </div>

          <div style={{
            backgroundColor: '#0f172a',
            color: '#38bdf8',
            padding: '14px',
            borderRadius: '10px',
            fontFamily: 'monospace',
            fontSize: '12.5px',
            whiteSpace: 'pre-wrap',
            minHeight: '130px'
          }}>
            {terminalOutput}
          </div>
        </div>
      )}
    </div>
  );
};
