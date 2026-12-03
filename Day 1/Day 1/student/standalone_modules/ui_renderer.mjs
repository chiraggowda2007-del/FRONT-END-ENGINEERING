export const MODULE_METADATA = {
  1: {
    title: 'Modern Web Architecture & Virtual DOM',
    file: 'standalone_modules/module01_architecture.ts',
    howItWorks: [
      '<strong>1. Component Blueprint (ComponentNode):</strong> Models UI as a lightweight JavaScript object tree (layout &rarr; widget &rarr; atom).',
      '<strong>2. Virtual DOM Renderer:</strong> Traverses the tree recursively without touching slow browser DOM nodes directly.',
      '<strong>3. Reactive State Dispatch:</strong> Calling <code>dispatch()</code> updates only the in-memory state and re-renders cleanly.'
    ]
  },
  2: {
    title: 'ES6+ Arrays & Pure Immutability',
    file: 'standalone_modules/module02_immutability.ts',
    howItWorks: [
      '<strong>1. Spread Operator ([...list]):</strong> Creates a brand-new array copy instead of mutating in-place with <code>.push()</code>.',
      '<strong>2. Pure Object Copy ({...student}):</strong> Updates a single student CGPA via <code>.map()</code> while leaving the original array untouched.',
      '<strong>3. Reference Integrity:</strong> New memory references guarantee React detects the change and updates the screen.'
    ]
  },
  3: {
    title: 'Asynchronous JS, Promises & Async/Await',
    file: 'standalone_modules/module03_async_portal.ts',
    howItWorks: [
      '<strong>1. Non-Blocking Promise:</strong> Simulates a 600ms network call without freezing the browser UI.',
      '<strong>2. async / await:</strong> Waits cleanly inside the async function until data arrives or an error occurs.',
      '<strong>3. try / catch / finally:</strong> Catches simulated 503 server drops so the app displays a friendly fallback instead of crashing.'
    ]
  },
  4: {
    title: 'TypeScript Foundations & Structural Contracts',
    file: 'standalone_modules/module04_typed_registry.ts',
    howItWorks: [
      '<strong>1. Strict Interfaces:</strong> Enforces exact property names and types at compile time.',
      '<strong>2. Readonly Protection:</strong> Prevents accidental overwriting of immutable IDs like <code>readonly usn</code>.',
      '<strong>3. Literal Union Types:</strong> Restricts status strictly to <code>"PRESENT" | "ABSENT" | "EXCUSED"</code>.'
    ]
  },
  5: {
    title: 'Reusable Generic Repositories (<T>)',
    file: 'standalone_modules/module05_generic_repository.ts',
    howItWorks: [
      '<strong>1. Generic Constraint (&lt;T extends Identifiable&gt;):</strong> Guarantees every entity has an <code>id</code> field.',
      '<strong>2. Single Codebase, Multiple Types:</strong> The exact same <code>GenericRepository&lt;T&gt;</code> powers both Students and Courses!',
      '<strong>3. Zero Duplication:</strong> Eliminates copy-pasting pagination logic for every entity.'
    ]
  },
  6: {
    title: 'npm Ecosystem, package.json & SemVer',
    file: 'standalone_modules/module06_semver_tooling.ts',
    howItWorks: [
      '<strong>1. Semantic Versioning (MAJOR.MINOR.PATCH):</strong> Major = breaking changes, Minor = features, Patch = fixes.',
      '<strong>2. Caret (^) vs Tilde (~):</strong> <code>^18.3.1</code> allows Minor &amp; Patch updates; <code>~5.5.3</code> allows only Patch updates.',
      '<strong>3. Reproducible Builds:</strong> <code>package-lock.json</code> locks exact versions across every student laptop.'
    ]
  },
  7: {
    title: 'Vite Bundling & Lightning HMR Updates',
    file: 'standalone_modules/module07_vite_hmr.ts',
    howItWorks: [
      '<strong>1. Native ESM On-Demand:</strong> Compiles only the file currently needed instead of bundling 1,000+ files upfront.',
      '<strong>2. Hot Module Replacement (HMR):</strong> Swaps updated code in ~18ms without refreshing the browser.',
      '<strong>3. State Preservation:</strong> Live counters and form inputs stay intact during UI updates.'
    ]
  },
  8: {
    title: 'Git Branching & Conventional Commits',
    file: 'standalone_modules/module08_git_workflow.ts',
    howItWorks: [
      '<strong>1. Feature Branch Isolation:</strong> Developers work on <code>feature/*</code> branches so <code>main</code> stays clean.',
      '<strong>2. Conventional Commits:</strong> Prefixes like <code>feat:</code>, <code>fix:</code>, and <code>docs:</code> keep history clear.',
      '<strong>3. Clean Merge Workflow:</strong> Integrates completed features without overwriting teammates.'
    ]
  },
  9: {
    title: 'React 18 Scaffolding & Typed Props',
    file: 'standalone_modules/module09_app_scaffold.ts',
    howItWorks: [
      '<strong>1. Typed Component Props:</strong> <code>WelcomeCardProps</code> defines required inputs flowing parent &rarr; child.',
      '<strong>2. ReactDOM.createRoot():</strong> Mounts the React tree into <code>&lt;div id="root"&gt;</code>.',
      '<strong>3. React.StrictMode:</strong> Highlights impure side-effects early during development.'
    ]
  },
  10: {
    title: 'Grand Finale Capstone & Production Release',
    file: 'standalone_modules/module10_capstone_full.ts',
    howItWorks: [
      '<strong>1. End-to-End Integration:</strong> Combines Types, Immutability, Async Fetch, GenericRepository&lt;T&gt;, VDOM, Vite, and Git.',
      '<strong>2. Automated Verification:</strong> Runs type checks, immutability assertions, and bundle readiness checks.',
      '<strong>3. Production Release Ready:</strong> Confirms zero errors across the full pipeline.'
    ]
  }
};

export function renderStandaloneHtml(modNum, cliOutput) {
  const meta = MODULE_METADATA[modNum];
  const esc = (s) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const navButtons = Object.keys(MODULE_METADATA)
    .map((k) => {
      const n = Number(k);
      const active = n === modNum;
      return `<a href="/?mod=${n}" class="mod-pill ${active ? 'active' : ''}">Mod ${String(n).padStart(2, '0')}</a>`;
    })
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Module ${String(modNum).padStart(2, '0')} • ${meta.title}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      background: #f1f5f9;
      color: #0f172a;
      line-height: 1.5;
    }
    .header {
      background: #0f172a;
      color: #fff;
      padding: 14px 28px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      border-bottom: 3px solid #2563eb;
    }
    .mod-nav {
      background: #1e293b;
      padding: 10px 28px;
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      align-items: center;
    }
    .mod-pill {
      text-decoration: none;
      color: #cbd5e1;
      background: #334155;
      padding: 5px 12px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 700;
      transition: all 0.15s;
    }
    .mod-pill:hover { background: #475569; color: #fff; }
    .mod-pill.active { background: #2563eb; color: #fff; }

    .badge {
      background: #1d4ed8;
      color: #fff;
      font-size: 11px;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 6px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .btn {
      border: none;
      border-radius: 8px;
      padding: 9px 16px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      transition: opacity 0.15s;
    }
    .btn:hover { opacity: 0.9; }
    .btn-primary { background: #2563eb; color: #fff; }
    .btn-green { background: #16a34a; color: #fff; }
    .btn-orange { background: #ea580c; color: #fff; }
    .btn-slate { background: #475569; color: #fff; }

    .container {
      padding: 24px 28px;
      display: flex;
      flex-direction: column;
      gap: 20px;
      width: 100%;
    }
    .card {
      background: #fff;
      border: 1px solid #cbd5e1;
      border-radius: 14px;
      padding: 20px 24px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.03);
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .card h2 {
      margin: 0;
      font-size: 17px;
      font-weight: 800;
      color: #0f172a;
    }
    .grid-2 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
      gap: 20px;
    }
    .how-list {
      margin: 0;
      padding-left: 18px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 14px;
      color: #334155;
    }
    .terminal {
      background: #020617;
      color: #4ade80;
      border-radius: 10px;
      padding: 16px;
      font-family: Consolas, monospace;
      font-size: 12.5px;
      white-space: pre-wrap;
      max-height: 320px;
      overflow: auto;
      margin: 0;
    }
    .sandbox-box {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 20px;
    }
    .pill {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 6px;
      font-size: 12.5px;
      font-weight: 700;
    }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <span class="badge">Standalone Live UI • Module ${String(modNum).padStart(2, '0')}</span>
      <h1 style="margin:6px 0 2px 0; font-size:21px;">${meta.title}</h1>
      <div style="font-size:12.5px; color:#94a3b8;">Source File in VS Code: <code>${meta.file}</code></div>
    </div>
    <button class="btn btn-green" onclick="rerunFile()">🔄 Re-Run Saved File from VS Code</button>
  </div>

  <div class="mod-nav">
    <span style="font-size:12px; color:#94a3b8; font-weight:700; margin-right:6px;">SWITCH MODULE:</span>
    ${navButtons}
  </div>

  <div class="container">
    <!-- INTERACTIVE LIVE UI -->
    <div class="card">
      <h2>⚡ Live Interactive Functionality</h2>
      <div class="sandbox-box" id="interactivePlayground"></div>
    </div>

    <div class="grid-2">
      <!-- HOW IT WORKS -->
      <div class="card">
        <h2>💡 How This Works</h2>
        <ul class="how-list">
          ${meta.howItWorks.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </div>

      <!-- LIVE TERMINAL OUTPUT -->
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h2>💻 Execution Output (<code>${meta.file}</code>)</h2>
          <span style="font-size:11px; color:#16a34a; font-weight:700;">Live via tsx</span>
        </div>
        <pre class="terminal" id="termOutput">${esc(cliOutput)}</pre>
      </div>
    </div>
  </div>

  <script>
    const MOD_NUM = ${modNum};

    async function rerunFile() {
      const term = document.getElementById('termOutput');
      term.textContent = '⏳ Re-running ' + '${meta.file}' + ' from VS Code...';
      try {
        const res = await fetch('/api/rerun?mod=' + MOD_NUM);
        const data = await res.json();
        term.textContent = data.output;
      } catch (err) {
        term.textContent = 'Error re-running: ' + err.message;
      }
    }

    const pg = document.getElementById('interactivePlayground');

    if (MOD_NUM === 1) {
      let count = 1, status = 'Present & Verified';
      const render1 = () => {
        pg.innerHTML = \`
          <div style="margin-bottom:10px; font-weight:700; font-size:15px;">StudentAttendanceTracker (Virtual DOM State)</div>
          <div style="display:flex; gap:12px; margin-bottom:14px;">
            <span class="pill" style="background:#dbeafe; color:#1d4ed8;">Sessions: \${count}</span>
            <span class="pill" style="background:#dcfce7; color:#15803d;">Status: \${status}</span>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="m1Mark()">Mark Present (+1)</button>
            <button class="btn btn-orange" onclick="m1Toggle()">Toggle Late</button>
          </div>
        \`;
      };
      window.m1Mark = () => { count++; status = 'Present & Verified'; render1(); };
      window.m1Toggle = () => { status = status.includes('Verified') ? 'Late Arrival (Flagged)' : 'Present & Verified'; render1(); };
      render1();
    } else if (MOD_NUM === 2) {
      const original = [{ name: 'Darshan K', cgpa: 8.4 }, { name: 'Bhavana S', cgpa: 9.1 }];
      let updated = [...original];
      const render2 = () => {
        pg.innerHTML = \`
          <div style="font-size:14px; margin-bottom:12px;">
            <strong>Original Array (Untouched):</strong> \${original.map(s => s.name + ' (' + s.cgpa + ')').join(', ')}<br/>
            <strong style="color:#16a34a;">Updated Copy ([...spread]):</strong> \${updated.map(s => s.name + ' (' + s.cgpa + ')').join(', ')}
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="m2Add()">+ Add Student (Spread)</button>
            <button class="btn btn-green" onclick="m2Boost()">Boost Darshan CGPA (+0.1)</button>
            <button class="btn btn-slate" onclick="m2Reset()">Reset</button>
          </div>
        \`;
      };
      window.m2Add = () => { updated = [...updated, { name: 'Ananya R', cgpa: 8.9 }]; render2(); };
      window.m2Boost = () => { updated = updated.map(s => s.name === 'Darshan K' ? { ...s, cgpa: +(s.cgpa + 0.1).toFixed(1) } : s); render2(); };
      window.m2Reset = () => { updated = [...original]; render2(); };
      render2();
    } else if (MOD_NUM === 3) {
      const render3 = (msg, color = '#334155') => {
        pg.innerHTML = \`
          <div style="margin-bottom:14px; font-weight:700; font-size:14.5px; color:\${color};">\${msg}</div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="m3Fetch(false)">Fetch Data (600ms Async)</button>
            <button class="btn btn-orange" onclick="m3Fetch(true)">Simulate 503 Server Error</button>
          </div>
        \`;
      };
      window.m3Fetch = (fail) => {
        render3('⏳ Loading from server (Non-blocking UI)...', '#2563eb');
        setTimeout(() => {
          if (fail) render3('⚠️ Caught in try/catch: 503 Service Unavailable (App did NOT crash!)', '#dc2626');
          else render3('✓ 200 OK: Loaded 3 student records via async/await!', '#16a34a');
        }, 600);
      };
      render3('Click a button to test Promise resolution vs Error recovery.');
    } else if (MOD_NUM === 4) {
      let status = 'PRESENT';
      const render4 = (err = '') => {
        pg.innerHTML = \`
          <div style="margin-bottom:12px;">Current Typed Status: <span class="pill" style="background:#dcfce7; color:#15803d;">\${status}</span></div>
          \${err ? \`<div style="color:#dc2626; font-size:13px; margin-bottom:10px; font-weight:700;">\${err}</div>\` : ''}
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="m4Set('PRESENT')">'PRESENT'</button>
            <button class="btn btn-orange" onclick="m4Set('ABSENT')">'ABSENT'</button>
            <button class="btn btn-slate" onclick="m4Bad()">Try Invalid 'PRESNT'</button>
          </div>
        \`;
      };
      window.m4Set = (v) => { status = v; render4(); };
      window.m4Bad = () => render4('❌ TypeScript Compile Error: Type \\'"PRESNT"\\' is not assignable to \\'PRESENT | ABSENT | EXCUSED\\'!');
      render4();
    } else if (MOD_NUM === 5) {
      let mode = 'Students';
      const data = {
        Students: ['1JB24CS001 - Darshan K', '1JB24CS002 - Bhavana S'],
        Courses: ['21CS32 - Data Structures', '21CS33 - Operating Systems']
      };
      const render5 = () => {
        pg.innerHTML = \`
          <div style="margin-bottom:8px; font-size:15px;"><strong>GenericRepository&lt;\${mode === 'Students' ? 'EnrolledStudent' : 'CourseCatalog'}&gt;</strong></div>
          <ul style="margin:0 0 14px 0; padding-left:18px; font-size:14px;">\${data[mode].map(x => \`<li>\${x}</li>\`).join('')}</ul>
          <button class="btn btn-primary" onclick="m5Switch()">Switch Generic Type &lt;T&gt;</button>
        \`;
      };
      window.m5Switch = () => { mode = mode === 'Students' ? 'Courses' : 'Students'; render5(); };
      render5();
    } else if (MOD_NUM === 6) {
      const render6 = (res = 'Click an incoming version to test ^18.3.1 vs ~18.3.1') => {
        pg.innerHTML = \`
          <div style="margin-bottom:12px; font-size:14px; font-weight:700;">\${res}</div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-green" onclick="m6Test('18.4.0')">Test 18.4.0 (Minor)</button>
            <button class="btn btn-orange" onclick="m6Test('19.0.0')">Test 19.0.0 (Major)</button>
          </div>
        \`;
      };
      window.m6Test = (v) => {
        if (v === '18.4.0') render6('✅ ^18.3.1 ACCEPTS 18.4.0 (Minor update), while ~18.3.1 BLOCKS it!');
        else render6('🛑 BOTH ^18.3.1 and ~18.3.1 BLOCK 19.0.0 (Breaking Major change prevented!)');
      };
      render6();
    } else if (MOD_NUM === 7) {
      let stateCount = 5;
      let theme = '#2563eb';
      const render7 = () => {
        pg.innerHTML = \`
          <div style="padding:14px; border-radius:8px; background:\${theme}; color:#fff; margin-bottom:12px; font-size:15px;">
            Live State Preserved Across HMR: <strong>\${stateCount}</strong>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="m7Inc()">Increment State</button>
            <button class="btn btn-green" onclick="m7Hmr()">Simulate 18ms HMR Style Change</button>
          </div>
        \`;
      };
      window.m7Inc = () => { stateCount++; render7(); };
      window.m7Hmr = () => { theme = theme === '#2563eb' ? '#7c3aed' : '#2563eb'; render7(); };
      render7();
    } else if (MOD_NUM === 8) {
      let branch = 'main';
      let commits = ['chore: initial setup'];
      const render8 = () => {
        pg.innerHTML = \`
          <div style="margin-bottom:10px;">Active Branch: <span class="pill" style="background:#eff6ff; color:#1d4ed8;">\${branch}</span></div>
          <div style="font-size:13.5px; margin-bottom:12px;">Commits: \${commits.join(' &rarr; ')}</div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="m8Branch()">Create feature/ui</button>
            <button class="btn btn-green" onclick="m8Commit()">git commit -m "feat: add card"</button>
          </div>
        \`;
      };
      window.m8Branch = () => { branch = 'feature/ui'; render8(); };
      window.m8Commit = () => { commits.push('feat: add card'); render8(); };
      render8();
    } else if (MOD_NUM === 9) {
      let mounted = true;
      const render9 = () => {
        pg.innerHTML = \`
          <div style="padding:12px; border:1px dashed #94a3b8; border-radius:8px; margin-bottom:12px; font-size:14.5px;">
            \${mounted ? '<strong>&lt;WelcomeCard student="Darshan" sem={3} /&gt;</strong> mounted in #root!' : '<em>#root is empty (Unmounted)</em>'}
          </div>
          <button class="btn btn-primary" onclick="m9Toggle()">\${mounted ? 'Unmount #root' : 'Mount with createRoot()'}</button>
        \`;
      };
      window.m9Toggle = () => { mounted = !mounted; render9(); };
      render9();
    } else {
      pg.innerHTML = \`
        <div style="font-weight:700; color:#16a34a; font-size:15px; margin-bottom:8px;">🏆 All 9 Modules Integrated!</div>
        <div style="font-size:13.5px; color:#334155;">Click <strong>Re-Run Saved File from VS Code</strong> at top-right to execute the complete 10-step capstone pipeline live.</div>
      \`;
    }
  </script>
</body>
</html>`;
}
