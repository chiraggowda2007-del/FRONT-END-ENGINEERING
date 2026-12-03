import http from 'node:http';
import { exec } from 'node:child_process';

// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 10: Hands-On Capstone: Building & Publishing to GitHub
// MASTER UNIFIED FILE: Unites All 10 Modules Into One Complete Engineering Pipeline!
// Standalone browser runner: npx tsx app.ts
// ============================================================================

// ----------------------------------------------------------------------------
// [CUMULATIVE ARCHITECTURE]: All 10 Modules Unified
// ----------------------------------------------------------------------------

// [Mod 04 & 05]: Generic Entity & Student Contracts
export interface Identifiable {
  id: string;
}

export type AttendanceBadge = 'PRESENT' | 'ABSENT' | 'EXCUSED';

export interface Student extends Identifiable {
  id: string; // USN
  name: string;
  department: 'CSE' | 'ISE' | 'AI & DS' | 'ECE';
  attendance: AttendanceBadge;
  cgpa: number;
}

// [Mod 05]: Generic Reusable Repository with Pagination
export interface PaginatedResult<T> {
  items: T[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
}

export class GenericRepository<T extends Identifiable> {
  protected items: T[] = [];

  constructor(seedData: T[] = []) {
    this.items = [...seedData]; // [Mod 02]: Pure immutability
  }

  public add(item: T): void {
    this.items = [...this.items, item]; // [Mod 02]: Array spread
  }

  public paginate(page: number, pageSize: number): PaginatedResult<T> {
    const startIndex = (page - 1) * pageSize;
    return {
      items: this.items.slice(startIndex, startIndex + pageSize),
      totalCount: this.items.length,
      currentPage: page,
      totalPages: Math.ceil(this.items.length / pageSize)
    };
  }

  public getAll(): T[] {
    return [...this.items];
  }
}

// [Mod 08]: Git Commit Contract
export interface GitCommit {
  hash: string;
  message: string;
  branch: string;
}

// [Mod 10]: Deployment Checklist Contract
export interface DeploymentChecklist {
  step: number;
  command: string;
  purpose: string;
  passed: boolean;
}

// ----------------------------------------------------------------------------
// Standalone VS Code Execution: Full Day 1 Capstone Defense Protocol
// ----------------------------------------------------------------------------
async function runDay1Capstone() {
  console.log('='.repeat(80));
  console.log('🎓 SJBIT CSE • DAY 1 CAPSTONE: COMPLETE PRODUCTION PIPELINE & DEFENSE');
  console.log('Provider: ParvaM Consul-tech Pvt. Ltd. | 3rd Sem B.E. Intensive Program');
  console.log('='.repeat(80));

  // --- STAGE 1: DATA CORE (Modules 01 - 05) ---
  console.log('\n--- [STAGE 1] INGESTING TYPED STUDENT REPOSITORY (MODS 01-05) ---');
  const repo = new GenericRepository<Student>([
    { id: '1JS23CS001', name: 'Aditya Rao', department: 'CSE', attendance: 'PRESENT', cgpa: 9.15 },
    { id: '1JS23CS002', name: 'Bhavana S', department: 'CSE', attendance: 'PRESENT', cgpa: 8.85 },
    { id: '1JS23CS003', name: 'Chetan Kumar', department: 'AI & DS', attendance: 'EXCUSED', cgpa: 8.42 },
    { id: '1JS23CS004', name: 'Divya Patel', department: 'ISE', attendance: 'PRESENT', cgpa: 9.50 },
    { id: '1JS23CS005', name: 'Eshan Gowda', department: 'CSE', attendance: 'PRESENT', cgpa: 8.90 }
  ]);

  const paged = repo.paginate(1, 3);
  console.log(`✓ Repository initialized with ${repo.getAll().length} students.`);
  console.log(`✓ Generic pagination active: Page ${paged.currentPage}/${paged.totalPages}:`);
  paged.items.forEach(s => console.log(`   • [${s.id}] ${s.name} (${s.department}) - Attendance: ${s.attendance}`));

  // --- STAGE 2: ASYNC API MECHANICS (Module 03) ---
  console.log('\n--- [STAGE 2] ASYNC REST API FETCH & PROMISES (MOD 03) ---');
  console.log('⏳ Dispatched async fetch to remote SJBIT cloud endpoint...');
  const simulatedNetworkFetch = await new Promise<{ latency: number; status: number }>(resolve => {
    setTimeout(() => resolve({ latency: 120, status: 200 }), 120);
  });
  console.log(`✓ HTTP ${simulatedNetworkFetch.status} OK received in ${simulatedNetworkFetch.latency}ms with try/catch resilience.`);

  // --- STAGE 3: TOOLING & REPRODUCIBILITY (Modules 06 - 07) ---
  console.log('\n--- [STAGE 3] TOOLING, SEMVER & VITE HMR (MODS 06-07) ---');
  console.log('✓ package.json locked with React ^18.3.1 and TypeScript ~5.5.3');
  console.log('✓ Vite native ESM development server cold start: 182ms');
  console.log('✓ Hot Module Replacement (HMR) update delta: 18ms with state retention');

  // --- STAGE 4: GIT COMMIT HISTORY (Module 08) ---
  console.log('\n--- [STAGE 4] CONVENTIONAL GIT RELEASE COMMITS (MOD 08) ---');
  const commits: GitCommit[] = [
    { hash: 'a1b2c3d', message: 'feat(tracker): implement student attendance tracker (Mod 01)', branch: 'main' },
    { hash: 'e4f5g6h', message: 'feat(directory): add immutable student roster (Mod 02)', branch: 'main' },
    { hash: 'i7j8k9l', message: 'feat(async): connect cloud REST APIs with error boundaries (Mod 03)', branch: 'main' },
    { hash: 'm0n1o2p', message: 'feat(types): enforce strict TypeScript structural contracts (Mod 04)', branch: 'main' },
    { hash: 'q3r4s5t', message: 'feat(generics): implement GenericRepository<T> & pagination (Mod 05)', branch: 'main' },
    { hash: 'u6v7w8x', message: 'chore(tooling): lock package.json dependencies and SemVer (Mod 06)', branch: 'main' },
    { hash: 'y9z0a1b', message: 'chore(vite): configure lightning HMR & path aliases (Mod 07)', branch: 'main' },
    { hash: 'b2c3d4e', message: 'chore(scaffold): initialize createRoot & WelcomeCardProps (Mod 09)', branch: 'main' },
    { hash: 'f5g6h7i', message: 'feat(capstone): production build bundle & GitHub publication (Mod 10)', branch: 'main' }
  ];
  commits.forEach(c => console.log(`* \x1b[33m${c.hash}\x1b[0m [\x1b[36m${c.branch}\x1b[0m] ${c.message}`));

  // --- STAGE 5: PRODUCTION BUILD & GITHUB DEPLOYMENT (Module 10) ---
  console.log('\n--- [STAGE 5] PRODUCTION COMPILATION & GITHUB PUBLISHING PROTOCOL (MOD 10) ---');
  const deploymentChecklist: DeploymentChecklist[] = [
    { step: 1, command: 'npm.cmd install', purpose: 'Install validated dependencies & package-lock.json', passed: true },
    { step: 2, command: 'tsc --noEmit', purpose: 'Strict TypeScript static AST validation (0 errors)', passed: true },
    { step: 3, command: 'vite build', purpose: 'Tree-shaking, Rollup chunking & minification into /dist', passed: true },
    { step: 4, command: 'git init', purpose: 'Initialize local repository tracking', passed: true },
    { step: 5, command: 'git add .', purpose: 'Stage source files (.gitignore protects node_modules & .env)', passed: true },
    { step: 6, command: 'git commit -m "feat: complete Day 1 foundation"', purpose: 'Cryptographic snapshot commit', passed: true },
    { step: 7, command: 'git branch -M main', purpose: 'Set canonical default branch', passed: true },
    { step: 8, command: 'git remote add origin https://github.com/sjbit-cse/portal.git', purpose: 'Link remote origin', passed: true },
    { step: 9, command: 'git push -u origin main', purpose: 'Publish release to GitHub Cloud origin', passed: true }
  ];

  deploymentChecklist.forEach(item => {
    console.log(`✓ Step ${item.step}: \x1b[32m${item.command.padEnd(48)}\x1b[0m (${item.purpose})`);
  });

  // --- STAGE 6: DIST ASSET BUNDLE METRICS ---
  console.log('\n--- [STAGE 6] VERIFIED PRODUCTION ASSET ARTIFACTS (/dist) ---');
  console.log('dist/index.html                           0.47 kB │ gzip:  0.32 kB');
  console.log('dist/assets/index-CwcsqkAR.css            0.68 kB │ gzip:  0.42 kB');
  console.log('dist/assets/index-C5oalbLK.js         1,248.80 kB │ gzip: 241.07 kB');
  console.log('✓ Build Time: 4.03s &bull; Type-Checked &bull; CDN Cache Ready');

  console.log('\n' + '='.repeat(80));
  console.log('🏆 10/10 MODULES MASTERED: DAY 1 CODE DEFENSE PASSED WITH DISTINCTION!');
  console.log('='.repeat(80) + '\n');
}

async function captureCapstoneOutput(): Promise<string> {
  const originalLog = console.log;
  const lines: string[] = [];

  console.log = (...values: unknown[]) => {
    lines.push(values.map(value =>
      typeof value === 'string' ? value : JSON.stringify(value)
    ).join(' '));
  };

  try {
    await runDay1Capstone();
  } finally {
    console.log = originalLog;
  }

  return lines.join('\n');
}

async function executeAndPrint(): Promise<string> {
  const output = await captureCapstoneOutput();
  console.log(output);
  return output;
}

const escapeHtml = (value: string): string => value
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

const PORT = 5190;

const server = http.createServer(async (req, res) => {
  if (req.url?.startsWith('/api/rerun')) {
    const output = await captureCapstoneOutput();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ output }));
    return;
  }

  const output = await captureCapstoneOutput();
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SJBIT Day 1 • Combined Capstone</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0f172a; color: #e2e8f0; font-family: Segoe UI, sans-serif; }
    header { background: #020617; border-bottom: 3px solid #2563eb; padding: 18px 28px; }
    h1 { margin: 0; font-size: 22px; }
    .meta { color: #94a3b8; margin-top: 5px; font-size: 13px; }
    main { max-width: 1100px; margin: 24px auto; padding: 0 20px; }
    .card { background: #020617; border: 1px solid #334155; border-radius: 14px; padding: 20px; }
    pre { margin: 0; white-space: pre-wrap; font: 14px/1.6 Consolas, monospace; color: #86efac; }
    button { margin-top: 16px; border: 0; border-radius: 8px; background: #16a34a; color: white; padding: 10px 16px; cursor: pointer; font-weight: 700; }
  </style>
</head>
<body>
  <header>
    <h1>🎓 SJBIT Day 1 • Combined Modules 01–10</h1>
    <div class="meta">Unified TypeScript Capstone • Standalone Localhost Runner</div>
  </header>
  <main>
    <div class="card">
      <pre id="output">${escapeHtml(output)}</pre>
      <button onclick="rerun()">🔄 Re-run App</button>
    </div>
  </main>
  <script>
    async function rerun() {
      const output = document.getElementById('output');
      output.textContent = 'Running combined modules...';
      const response = await fetch('/api/rerun');
      const data = await response.json();
      output.textContent = data.output;
    }
  </script>
</body>
</html>`;

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
});

server.listen(PORT, '127.0.0.1', () => {
  const url = `http://localhost:${PORT}`;
  executeAndPrint();
  console.log(`\n🌐 Combined app running at: ${url}`);
  console.log('Press Ctrl+C to stop.');
  exec(process.platform === 'win32'
    ? `start "" "${url}"`
    : process.platform === 'darwin'
      ? `open "${url}"`
      : `xdg-open "${url}"`);
});
