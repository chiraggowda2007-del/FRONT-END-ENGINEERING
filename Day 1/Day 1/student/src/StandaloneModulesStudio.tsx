import React, { useMemo, useState } from 'react';

interface StandaloneModule {
  id: number;
  title: string;
  eyebrow: string;
  description: string;
  fileName: string;
  accent: string;
  softAccent: string;
  concepts: string[];
  outcome: string;
}

const modules: StandaloneModule[] = [
  { id: 1, title: 'Modern Web Architecture', eyebrow: 'Reactive state', description: 'Build a component hierarchy and simulate reactive updates without a full-page reload.', fileName: 'module01_architecture.ts', accent: '#f97316', softAccent: '#fff7ed', concepts: ['ComponentNode', 'Virtual DOM', 'Reactive state'], outcome: 'Render a typed component tree and update attendance state.' },
  { id: 2, title: 'Arrays & Immutability', eyebrow: 'Pure transformations', description: 'Manage a student directory using immutable array operations and predictable state copies.', fileName: 'module02_immutability.ts', accent: '#7c3aed', softAccent: '#f5f3ff', concepts: ['Spread syntax', 'filter()', 'map()'], outcome: 'Add and remove records without mutating the original roster.' },
  { id: 3, title: 'Async Portal', eyebrow: 'Promises & APIs', description: 'Connect a portal to a simulated REST API with loading, success, empty, and error states.', fileName: 'module03_async_portal.ts', accent: '#0891b2', softAccent: '#ecfeff', concepts: ['async / await', 'try / catch', 'finally'], outcome: 'Safely fetch remote data and handle every async outcome.' },
  { id: 4, title: 'Typed Student Registry', eyebrow: 'TypeScript contracts', description: 'Define strict structural types and literal unions for reliable student records.', fileName: 'module04_typed_registry.ts', accent: '#2563eb', softAccent: '#eff6ff', concepts: ['interfaces', 'readonly', 'literal unions'], outcome: 'Create a compile-time safe attendance registry.' },
  { id: 5, title: 'Generic Repository', eyebrow: 'Reusable foundations', description: 'Eliminate duplicate data code with a reusable generic repository and pagination.', fileName: 'module05_generic_repository.ts', accent: '#059669', softAccent: '#ecfdf5', concepts: ['Generic <T>', 'constraints', 'pagination'], outcome: 'Reuse one repository for students, courses, and entities.' },
  { id: 6, title: 'npm & SemVer', eyebrow: 'Dependency tooling', description: 'Resolve package ranges and understand caret, tilde, and exact dependency policies.', fileName: 'module06_semver_tooling.ts', accent: '#db2777', softAccent: '#fdf2f8', concepts: ['package.json', 'caret', 'tilde'], outcome: 'Choose dependency ranges for stable and reproducible builds.' },
  { id: 7, title: 'Vite & HMR', eyebrow: 'Fast developer loops', description: 'Inspect native ESM delivery and hot module replacement with state preservation.', fileName: 'module07_vite_hmr.ts', accent: '#e11d48', softAccent: '#fff1f2', concepts: ['ESM', 'bundling', 'HMR'], outcome: 'Compare cold reload and millisecond module updates.' },
  { id: 8, title: 'Git Workflow', eyebrow: 'Version control', description: 'Model feature branches, conventional commits, and a merge into the main release line.', fileName: 'module08_git_workflow.ts', accent: '#4f46e5', softAccent: '#eef2ff', concepts: ['branches', 'commits', 'fast-forward'], outcome: 'Build a clear and reviewable project history.' },
  { id: 9, title: 'React App Scaffold', eyebrow: 'Production structure', description: 'Connect a typed props contract to ReactDOM root mounting and a strict-mode application shell.', fileName: 'module09_app_scaffold.ts', accent: '#d97706', softAccent: '#fffbeb', concepts: ['createRoot', 'Props', 'StrictMode'], outcome: 'Mount a typed React-style welcome component.' },
  { id: 10, title: 'Capstone Publisher', eyebrow: 'Complete pipeline', description: 'Combine the full workshop pipeline, release checks, Git publishing, and the code-defense rubric.', fileName: 'module10_capstone_full.ts', accent: '#0f766e', softAccent: '#f0fdfa', concepts: ['Type-check', 'build', 'publish'], outcome: 'Ship a complete, production-ready engineering release.' }
];

const Icon = ({ name, size = 20 }: { name: 'grid' | 'play' | 'terminal' | 'copy' | 'check' | 'arrow' | 'code'; size?: number }) => {
  const paths: Record<string, React.ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    play: <path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none" />,
    terminal: <><path d="M4 17l6-5-6-5"/><path d="M12 19h8"/></>,
    copy: <><rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></>,
    check: <path d="M5 12l4 4L19 6" />,
    arrow: <><path d="M5 12h14"/><path d="M14 7l5 5-5 5"/></>,
    code: <><path d="M8 9l-4 3 4 3"/><path d="M16 9l4 3-4 3"/><path d="M14 5l-4 14"/></>
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
};

export default function StandaloneModulesStudio() {
  const [selectedId, setSelectedId] = useState(1);
  const [search, setSearch] = useState('');
  const [copied, setCopied] = useState(false);
  const [running, setRunning] = useState(false);

  const filteredModules = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return modules;
    return modules.filter((module) =>
      `${module.title} ${module.eyebrow} ${module.description}`.toLowerCase().includes(query)
    );
  }, [search]);

  const selected = modules.find((module) => module.id === selectedId) ?? modules[0];
  const command = `npm run mod${selected.id}`;

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const runModule = () => {
    setRunning(true);
    window.setTimeout(() => setRunning(false), 900);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f4f7fb', color: '#172033', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
      <header style={{ height: 76, background: '#fff', borderBottom: '1px solid #e8edf5', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 38px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 42, height: 42, borderRadius: 12, background: 'linear-gradient(135deg,#fb923c,#f97316)', display: 'grid', placeItems: 'center', color: '#fff', boxShadow: '0 8px 18px rgba(249,115,22,.22)' }}><Icon name="code" size={22} /></div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: '-.3px' }}>Frontend Engineering Lab</div>
            <div style={{ marginTop: 2, fontSize: 11, color: '#8a94a6', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.1px' }}>SJBIT · Day 1</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 0 4px #dcfce7' }} />
          <span style={{ fontSize: 12, color: '#64748b', fontWeight: 700 }}>Workspace ready</span>
        </div>
      </header>

      <main style={{ maxWidth: 1500, margin: '0 auto', padding: '28px 38px 44px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 22 }}>
          <div>
            <div style={{ fontSize: 12, color: '#f97316', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.2px', marginBottom: 6 }}>Standalone playground</div>
            <h1 style={{ margin: 0, fontSize: 30, letterSpacing: '-1px', color: '#172033' }}>Explore the 10 modules</h1>
            <p style={{ margin: '7px 0 0', color: '#748096', fontSize: 14 }}>Choose a module, inspect the concept, and run it in VS Code.</p>
          </div>
          <div style={{ width: 280, position: 'relative' }}>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search modules..." style={{ width: '100%', height: 42, border: '1px solid #dde4ef', borderRadius: 10, background: '#fff', padding: '0 14px 0 38px', outline: 'none', fontSize: 13, color: '#172033', boxShadow: '0 2px 8px rgba(26,43,77,.03)' }} />
            <span style={{ position: 'absolute', left: 14, top: 12, color: '#9aa4b5' }}>⌕</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.55fr) minmax(340px, .75fr)', gap: 22, alignItems: 'start' }}>
          <section>
            {filteredModules.length === 0 ? (
              <div style={{ background: '#fff', border: '1px solid #e8edf5', borderRadius: 16, padding: 40, textAlign: 'center', color: '#748096' }}>No modules match “{search}”.</div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 14 }}>
                {filteredModules.map((module) => {
                  const active = module.id === selectedId;
                  return (
                    <button key={module.id} onClick={() => setSelectedId(module.id)} style={{ textAlign: 'left', border: active ? `2px solid ${module.accent}` : '1px solid #e5ebf3', background: '#fff', borderRadius: 14, padding: '16px 16px 15px', cursor: 'pointer', color: '#172033', boxShadow: active ? `0 10px 24px ${module.accent}18` : '0 3px 12px rgba(31,45,70,.035)', transition: 'transform .15s, box-shadow .15s', position: 'relative', overflow: 'hidden' }}>
                      {active && <div style={{ position: 'absolute', inset: '0 auto 0 0', width: 4, background: module.accent }} />}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 42, height: 42, flex: '0 0 auto', borderRadius: 11, display: 'grid', placeItems: 'center', background: module.softAccent, color: module.accent, fontWeight: 800, fontSize: 14 }}>M{String(module.id).padStart(2, '0')}</div>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: 11, color: module.accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '.7px' }}>{module.eyebrow}</div>
                          <div style={{ marginTop: 3, fontSize: 15, fontWeight: 800, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{module.title}</div>
                        </div>
                        {active && <span style={{ marginLeft: 'auto', width: 22, height: 22, borderRadius: '50%', background: module.accent, color: '#fff', display: 'grid', placeItems: 'center' }}><Icon name="check" size={14} /></span>}
                      </div>
                      <p style={{ margin: '12px 0 0', minHeight: 38, color: '#748096', fontSize: 12.5, lineHeight: 1.55 }}>{module.description}</p>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          <aside style={{ position: 'sticky', top: 20, background: '#fff', border: '1px solid #e5ebf3', borderRadius: 16, overflow: 'hidden', boxShadow: '0 8px 26px rgba(31,45,70,.055)' }}>
            <div style={{ height: 6, background: selected.accent }} />
            <div style={{ padding: 22 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 11, fontWeight: 800, color: selected.accent, background: selected.softAccent, borderRadius: 6, padding: '5px 8px', textTransform: 'uppercase', letterSpacing: '.6px' }}>Module {String(selected.id).padStart(2, '0')}</span>
                <span style={{ fontSize: 11, color: '#9aa4b5', fontWeight: 700 }}>DAY 01</span>
              </div>
              <h2 style={{ margin: '14px 0 7px', fontSize: 21, letterSpacing: '-.5px', lineHeight: 1.2 }}>{selected.title}</h2>
              <p style={{ margin: 0, color: '#748096', fontSize: 13, lineHeight: 1.65 }}>{selected.description}</p>

              <div style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {selected.concepts.map((concept) => <span key={concept} style={{ border: '1px solid #e3e8f1', background: '#f8fafc', color: '#526177', borderRadius: 999, padding: '6px 9px', fontSize: 11, fontWeight: 700 }}>{concept}</span>)}
              </div>

              <div style={{ marginTop: 18, borderTop: '1px solid #edf1f6', paddingTop: 16 }}>
                <div style={{ fontSize: 11, color: '#9aa4b5', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '.7px', marginBottom: 7 }}>Learning outcome</div>
                <div style={{ display: 'flex', gap: 9, alignItems: 'flex-start', color: '#526177', fontSize: 12.5, lineHeight: 1.55 }}>
                  <span style={{ marginTop: 2, color: '#22c55e' }}><Icon name="check" size={15} /></span>{selected.outcome}
                </div>
              </div>

              <div style={{ marginTop: 17, background: '#111827', borderRadius: 12, padding: '12px 12px 12px 14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: '#94a3b8', fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '.8px' }}>Terminal command</span>
                  <button onClick={copyCommand} title="Copy command" style={{ width: 28, height: 28, border: 0, borderRadius: 7, background: '#1f2937', color: copied ? '#86efac' : '#cbd5e1', display: 'grid', placeItems: 'center', cursor: 'pointer' }}><Icon name={copied ? 'check' : 'copy'} size={14} /></button>
                </div>
                <code style={{ color: '#fb923c', fontSize: 12.5, userSelect: 'all' }}>{command}</code>
              </div>

              <button onClick={runModule} style={{ marginTop: 12, width: '100%', height: 44, border: 0, borderRadius: 10, background: selected.accent, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontWeight: 800, fontSize: 13, cursor: 'pointer', boxShadow: `0 8px 18px ${selected.accent}28` }}>
                {running ? <><span style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,.45)', borderTopColor: '#fff', borderRadius: '50%' }} />Preparing module...</> : <><Icon name="play" size={15} /> Run module</>}
              </button>

              <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 7, color: '#94a3b8', fontSize: 10.5 }}>
                <Icon name="terminal" size={13} /> Source: <code style={{ color: '#64748b' }}>standalone_modules/{selected.fileName}</code>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
