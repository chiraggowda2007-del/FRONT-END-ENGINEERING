import React, { useState } from 'react';

// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 09: React + TypeScript Project Scaffolding From Scratch
// Interactive Component: ProjectScaffoldVisualizer
// Visual Project Tree + Live WelcomeCard Mount Bench + Boot Timeline
// ============================================================================

export interface WelcomeCardProps {
  collegeName: string;
  courseTitle: string;
  trainerName: string;
  currentDay: number;
  totalDays?: number;
  batchYear?: string;
  isStrictMode?: boolean;
}

export const WelcomeCard: React.FC<WelcomeCardProps> = ({
  collegeName,
  courseTitle,
  trainerName,
  currentDay,
  totalDays = 5,
  batchYear = '2026',
  isStrictMode = true
}) => {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
      borderRadius: '14px',
      padding: '24px',
      color: '#ffffff',
      border: '1px solid #334155',
      boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative background glow */}
      <div style={{
        position: 'absolute',
        top: '-40px',
        right: '-40px',
        width: '120px',
        height: '120px',
        background: 'radial-gradient(circle, rgba(246, 147, 34, 0.25) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none'
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
        <div>
          <span style={{
            display: 'inline-block',
            backgroundColor: 'rgba(246, 147, 34, 0.2)',
            color: '#f69322',
            fontSize: '11px',
            fontWeight: 700,
            padding: '3px 8px',
            borderRadius: '6px',
            marginBottom: '6px'
          }}>
            🎓 CAMPUS ENGINEERING BATCH {batchYear}
          </span>
          <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 800, color: '#f8fafc' }}>
            {collegeName}
          </h3>
        </div>
        {isStrictMode && (
          <span style={{
            backgroundColor: 'rgba(16, 185, 129, 0.15)',
            color: '#34d399',
            fontSize: '11px',
            fontWeight: 700,
            padding: '4px 8px',
            borderRadius: '6px',
            border: '1px solid rgba(16, 185, 129, 0.3)'
          }}>
            🛡️ React.StrictMode Active
          </span>
        )}
      </div>

      <div style={{ marginBottom: '16px' }}>
        <p style={{ margin: '0 0 4px 0', fontSize: '13px', color: '#94a3b8' }}>Program Track:</p>
        <p style={{ margin: 0, fontSize: '15px', fontWeight: 600, color: '#38bdf8' }}>
          {courseTitle}
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
        gap: '12px',
        paddingTop: '12px',
        borderTop: '1px solid #334155'
      }}>
        <div style={{ backgroundColor: '#1e293b', padding: '10px 12px', borderRadius: '8px', border: '1px solid #475569' }}>
          <span style={{ fontSize: '10px', color: '#94a3b8', textTransform: 'uppercase', display: 'block' }}>Lead Faculty</span>
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#f1f5f9' }}>{trainerName}</span>
        </div>
        <div style={{ backgroundColor: '#1e293b', padding: '10px 12px', borderRadius: '8px', border: '1px solid #475569' }}>
          <span style={{ fontSize: '10px', color: '#94a3b8', textTransform: 'uppercase', display: 'block' }}>Milestone Progress</span>
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#f69322' }}>
            Day {currentDay} of {totalDays}
          </span>
        </div>
        <div style={{ backgroundColor: '#1e293b', padding: '10px 12px', borderRadius: '8px', border: '1px solid #475569' }}>
          <span style={{ fontSize: '10px', color: '#94a3b8', textTransform: 'uppercase', display: 'block' }}>Type Safety</span>
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#a78bfa' }}>100% Typed Props</span>
        </div>
      </div>
    </div>
  );
};

export const ProjectScaffoldVisualizer: React.FC = () => {
  // Active selected file in project tree
  const [selectedFile, setSelectedFile] = useState<string>('main.tsx');

  // WelcomeCard live state
  const [collegeName, setCollegeName] = useState<string>('SJB Institute of Technology');
  const [courseTitle, setCourseTitle] = useState<string>('Full-Stack React & TypeScript');
  const [trainerName, setTrainerName] = useState<string>('ParvaM Lead Trainer');
  const [currentDay, setCurrentDay] = useState<number>(1);
  const [isStrictMode, setIsStrictMode] = useState<boolean>(true);
  const [isMounted, setIsMounted] = useState<boolean>(true);

  // Tab view: visual bench vs boot sequence
  const [activeTab, setActiveTab] = useState<'bench' | 'boot' | 'files'>('bench');

  // Project file descriptors
  const projectFiles: Record<string, { path: string; icon: string; tag: string; description: string; codeSnippet: string }> = {
    'index.html': {
      path: 'index.html',
      icon: '🌐',
      tag: 'HTML Shell',
      description: 'The single browser host document. Hosts <div id="root"> and triggers Vite ESM script load.',
      codeSnippet: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SJBIT React & TypeScript Engineering Portal</title>
  </head>
  <body>
    <!-- The Root DOM Container where React injects components -->
    <div id="root"></div>

    <!-- Vite module entry point -->
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`
    },
    'main.tsx': {
      path: 'src/main.tsx',
      icon: '⚡',
      tag: 'React 18 Entry',
      description: 'The JavaScript/TypeScript bootstrap file that calls ReactDOM.createRoot and renders <App />.',
      codeSnippet: `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// 1. Locate the single DOM root container
const container = document.getElementById('root');

if (!container) {
  throw new Error('Failed to find the root element in index.html');
}

// 2. Initialize React 18 Concurrent Fiber Root
const root = ReactDOM.createRoot(container);

// 3. Mount the application inside React.StrictMode
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`
    },
    'App.tsx': {
      path: 'src/App.tsx',
      icon: '⚛️',
      tag: 'Root Component',
      description: 'The master application component orchestrating the 9 modules and housing shared state.',
      codeSnippet: `import React, { useState } from 'react';
import { WelcomeCard } from './components/WelcomeCard';
import { StudentAttendanceTracker } from './StudentAttendanceTracker';

export const App: React.FC = () => {
  const [day, setDay] = useState<number>(1);

  return (
    <div className="app-container">
      <WelcomeCard 
        collegeName="SJB Institute of Technology"
        courseTitle="Frontend Engineering 3rd Sem"
        trainerName="ParvaM Trainer"
        currentDay={day}
      />
      {/* Dynamic Module Rendering */}
    </div>
  );
};

export default App;`
    },
    'WelcomeCard.tsx': {
      path: 'src/components/WelcomeCard.tsx',
      icon: '📝',
      tag: 'Typed Component',
      description: 'Custom React functional component demonstrating interface-driven props contracts.',
      codeSnippet: `import React from 'react';

export interface WelcomeCardProps {
  collegeName: string;
  courseTitle: string;
  trainerName: string;
  currentDay: number;
  totalDays?: number;
  isStrictMode?: boolean;
}

export const WelcomeCard: React.FC<WelcomeCardProps> = ({
  collegeName,
  courseTitle,
  trainerName,
  currentDay,
  totalDays = 5,
  isStrictMode = true
}) => {
  return (
    <div className="welcome-banner">
      <h2>{collegeName}</h2>
      <p>{courseTitle} • Day {currentDay}/{totalDays}</p>
      <span>Trainer: {trainerName}</span>
    </div>
  );
};`
    },
    'tsconfig.json': {
      path: 'tsconfig.json',
      icon: '⚙️',
      tag: 'Compiler Config',
      description: 'Configures TypeScript strict mode, JSX transformation (react-jsx), and ESM module resolution.',
      codeSnippet: `{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",

    /* Strict Type-Checking Options */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}`
    },
    'vite.config.ts': {
      path: 'vite.config.ts',
      icon: '🚀',
      tag: 'Bundler Config',
      description: 'Vite config enabling Rollup build pipelines, ESM resolution, and React Fast Refresh plugin.',
      codeSnippet: `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  }
});`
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
            Day 1 • Module 09 Interactive Sandbox
          </span>
          <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '4px 0 0 0' }}>
            React 18 + TypeScript Project Scaffolding Studio
          </h2>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setActiveTab('bench')}
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
              border: 'none',
              backgroundColor: activeTab === 'bench' ? '#0f172a' : '#f1f5f9',
              color: activeTab === 'bench' ? '#ffffff' : '#64748b'
            }}
          >
            🧪 Mount Test Bench
          </button>
          <button
            onClick={() => setActiveTab('files')}
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
              border: 'none',
              backgroundColor: activeTab === 'files' ? '#0f172a' : '#f1f5f9',
              color: activeTab === 'files' ? '#ffffff' : '#64748b'
            }}
          >
            📁 Project Tree Explorer
          </button>
          <button
            onClick={() => setActiveTab('boot')}
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
              border: 'none',
              backgroundColor: activeTab === 'boot' ? '#0f172a' : '#f1f5f9',
              color: activeTab === 'boot' ? '#ffffff' : '#64748b'
            }}
          >
            ⏱️ Boot Sequence Timeline
          </button>
        </div>
      </div>

      {/* TAB 1: MOUNT TEST BENCH */}
      {activeTab === 'bench' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          {/* Props Controller */}
          <div style={{ backgroundColor: '#f8fafc', padding: '18px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 700, color: '#334155', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>🎛️</span> Props Configuration Form (<code style={{ color: '#0284c7' }}>WelcomeCardProps</code>)
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 600, color: '#64748b', display: 'block', marginBottom: '4px' }}>
                  collegeName (string):
                </label>
                <input
                  type="text"
                  value={collegeName}
                  onChange={e => setCollegeName(e.target.value)}
                  style={{ width: '100%', boxSizing: 'border-box', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '12px' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 600, color: '#64748b', display: 'block', marginBottom: '4px' }}>
                  courseTitle (string):
                </label>
                <input
                  type="text"
                  value={courseTitle}
                  onChange={e => setCourseTitle(e.target.value)}
                  style={{ width: '100%', boxSizing: 'border-box', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '12px' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 600, color: '#64748b', display: 'block', marginBottom: '4px' }}>
                  trainerName (string):
                </label>
                <input
                  type="text"
                  value={trainerName}
                  onChange={e => setTrainerName(e.target.value)}
                  style={{ width: '100%', boxSizing: 'border-box', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '12px' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '11px', fontWeight: 600, color: '#64748b', display: 'block', marginBottom: '4px' }}>
                    currentDay (number):
                  </label>
                  <select
                    value={currentDay}
                    onChange={e => setCurrentDay(Number(e.target.value))}
                    style={{ width: '100%', boxSizing: 'border-box', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '12px', backgroundColor: '#ffffff' }}
                  >
                    {[1, 2, 3, 4, 5].map(d => (
                      <option key={d} value={d}>Day {d} (of 5)</option>
                    ))}
                  </select>
                </div>

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 600, color: '#334155', cursor: 'pointer', paddingBottom: '8px' }}>
                    <input
                      type="checkbox"
                      checked={isStrictMode}
                      onChange={e => setIsStrictMode(e.target.checked)}
                    />
                    StrictMode Active
                  </label>
                </div>
              </div>

              <div style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => setIsMounted(!isMounted)}
                  style={{
                    flex: 1,
                    padding: '8px 12px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    backgroundColor: isMounted ? '#fee2e2' : '#dcfce7',
                    color: isMounted ? '#991b1b' : '#166534',
                    border: '1px solid ' + (isMounted ? '#fca5a5' : '#86efac')
                  }}
                >
                  {isMounted ? 'Unmount Root Node 💥' : 'Mount into #root 🚀'}
                </button>
              </div>
            </div>
          </div>

          {/* Live DOM Root Container Preview */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{
              backgroundColor: '#0f172a',
              borderRadius: '12px',
              padding: '14px',
              border: '1px solid #334155',
              fontFamily: 'monospace',
              fontSize: '11px',
              color: '#94a3b8'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#38bdf8' }}>// Host Document: index.html</span>
                <span style={{ color: isMounted ? '#34d399' : '#f87171' }}>
                  {isMounted ? '● Fiber Tree: ACTIVE' : '○ Fiber Tree: UNMOUNTED'}
                </span>
              </div>
              <div style={{ color: '#f8fafc', paddingLeft: '8px', borderLeft: '2px solid #3b82f6' }}>
                &lt;div id=&quot;root&quot;&gt;
                <div style={{ paddingLeft: '14px', color: '#cbd5e1' }}>
                  {isMounted ? (
                    isStrictMode ? (
                      <div>
                        &lt;React.StrictMode&gt;<br />
                        &nbsp;&nbsp;&lt;WelcomeCard /&gt;<br />
                        &lt;/React.StrictMode&gt;
                      </div>
                    ) : (
                      <div>&lt;WelcomeCard /&gt;</div>
                    )
                  ) : (
                    <div style={{ color: '#f87171', fontStyle: 'italic' }}>&lt;!-- Empty DOM container --&gt;</div>
                  )}
                </div>
                &lt;/div&gt;
              </div>
            </div>

            {/* Live Component Render Output */}
            <div>
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>
                Live Virtual DOM Viewport:
              </span>
              {isMounted ? (
                <WelcomeCard
                  collegeName={collegeName}
                  courseTitle={courseTitle}
                  trainerName={trainerName}
                  currentDay={currentDay}
                  isStrictMode={isStrictMode}
                />
              ) : (
                <div style={{
                  padding: '36px',
                  textAlign: 'center',
                  backgroundColor: '#f8fafc',
                  border: '2px dashed #cbd5e1',
                  borderRadius: '12px',
                  color: '#94a3b8'
                }}>
                  <p style={{ margin: 0, fontSize: '14px', fontWeight: 600 }}>DOM Node Disconnected</p>
                  <p style={{ margin: '4px 0 0 0', fontSize: '12px' }}>Click "Mount into #root" to call ReactDOM.createRoot</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PROJECT TREE EXPLORER */}
      {activeTab === 'files' && (
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '16px' }}>
          {/* File Sidebar */}
          <div style={{ backgroundColor: '#0f172a', borderRadius: '12px', padding: '12px', border: '1px solid #1e293b' }}>
            <span style={{ fontSize: '10px', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', padding: '4px 8px', display: 'block' }}>
              Project File Hierarchy
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '8px' }}>
              {Object.keys(projectFiles).map(fileName => {
                const item = projectFiles[fileName];
                const isSelected = selectedFile === fileName;
                return (
                  <button
                    key={fileName}
                    onClick={() => setSelectedFile(fileName)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      width: '100%',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      backgroundColor: isSelected ? '#1e293b' : 'transparent',
                      border: isSelected ? '1px solid #38bdf8' : '1px solid transparent',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <span style={{ fontSize: '12px', color: isSelected ? '#38bdf8' : '#f8fafc', fontWeight: isSelected ? 700 : 500 }}>
                      {item.icon} {fileName}
                    </span>
                    <span style={{
                      fontSize: '9px',
                      padding: '2px 6px',
                      borderRadius: '4px',
                      backgroundColor: isSelected ? '#0284c7' : '#334155',
                      color: '#ffffff'
                    }}>
                      {item.tag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* File Code Preview */}
          <div style={{ backgroundColor: '#0f172a', borderRadius: '12px', padding: '16px', border: '1px solid #1e293b', overflow: 'hidden' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #334155', paddingBottom: '10px', marginBottom: '12px' }}>
              <div>
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#38bdf8' }}>
                  {projectFiles[selectedFile].path}
                </span>
                <p style={{ margin: '2px 0 0 0', fontSize: '11px', color: '#94a3b8' }}>
                  {projectFiles[selectedFile].description}
                </p>
              </div>
            </div>
            <pre style={{
              margin: 0,
              padding: '12px',
              backgroundColor: '#090d16',
              borderRadius: '8px',
              color: '#f8fafc',
              fontSize: '11px',
              fontFamily: 'Fira Code, monospace',
              overflowX: 'auto',
              maxHeight: '280px',
              lineHeight: 1.5
            }}>
              <code>{projectFiles[selectedFile].codeSnippet}</code>
            </pre>
          </div>
        </div>
      )}

      {/* TAB 3: BOOT SEQUENCE TIMELINE */}
      {activeTab === 'boot' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#64748b' }}>
            From raw HTTP fetch to fully rendered React component tree in the browser:
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
            <div style={{ backgroundColor: '#f0f9ff', padding: '14px', borderRadius: '10px', border: '1px solid #bae6fd' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#0369a1' }}>STEP 1 • 0ms</span>
                <span>🌐</span>
              </div>
              <h5 style={{ margin: '0 0 4px 0', fontSize: '13px', fontWeight: 700, color: '#0f172a' }}>HTML Parse</h5>
              <p style={{ margin: 0, fontSize: '11px', color: '#475569' }}>
                Browser requests index.html. Parses &lt;div id=&quot;root&quot;&gt; and encounters the script tag.
              </p>
            </div>

            <div style={{ backgroundColor: '#f5f3ff', padding: '14px', borderRadius: '10px', border: '1px solid #ddd6fe' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#6d28d9' }}>STEP 2 • 12ms</span>
                <span>⚡</span>
              </div>
              <h5 style={{ margin: '0 0 4px 0', fontSize: '13px', fontWeight: 700, color: '#0f172a' }}>ESM Module Load</h5>
              <p style={{ margin: 0, fontSize: '11px', color: '#475569' }}>
                Browser loads /src/main.tsx. Vite serves native ES modules on the fly with instant transpilation.
              </p>
            </div>

            <div style={{ backgroundColor: '#fef3c7', padding: '14px', borderRadius: '10px', border: '1px solid #fde68a' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#b45309' }}>STEP 3 • 24ms</span>
                <span>⚛️</span>
              </div>
              <h5 style={{ margin: '0 0 4px 0', fontSize: '13px', fontWeight: 700, color: '#0f172a' }}>createRoot() Call</h5>
              <p style={{ margin: 0, fontSize: '11px', color: '#475569' }}>
                React 18 creates the Concurrent Fiber Root on #root container. Prepared for concurrent scheduling.
              </p>
            </div>

            <div style={{ backgroundColor: '#ecfdf5', padding: '14px', borderRadius: '10px', border: '1px solid #a7f3d0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#047857' }}>STEP 4 • 35ms</span>
                <span>🎉</span>
              </div>
              <h5 style={{ margin: '0 0 4px 0', fontSize: '13px', fontWeight: 700, color: '#0f172a' }}>First Contentful Paint</h5>
              <p style={{ margin: 0, fontSize: '11px', color: '#475569' }}>
                &lt;WelcomeCard /&gt; and modules render into the browser viewport with typed props applied!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Footer Info */}
      <div style={{
        marginTop: '16px',
        padding: '10px 14px',
        backgroundColor: '#f8fafc',
        borderRadius: '8px',
        border: '1px solid #e2e8f0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '11px',
        color: '#64748b'
      }}>
        <span>💡 <strong>Architectural Note:</strong> In React 18, <code>ReactDOM.render</code> is deprecated. Always use <code>createRoot(el).render(...)</code> for concurrent features.</span>
        <span style={{ fontWeight: 600, color: '#0f172a' }}>React 18.3 • TypeScript 5.6</span>
      </div>
    </div>
  );
};
