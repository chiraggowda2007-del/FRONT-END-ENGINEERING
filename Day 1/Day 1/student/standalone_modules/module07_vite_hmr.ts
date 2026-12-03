// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 07: Modern Tooling with Vite & Lightning HMR
// Cumulative File: Extends Modules 01-06 + Adds Native ESM Bundler Architecture
// How to run: npx tsx standalone_modules/module07_vite_hmr.ts
// ============================================================================

export interface ViteConfigOption {
  plugins: string[];
  server: { port: number; open: boolean; hmr: boolean };
  build: { outDir: string; sourcemap: boolean };
}

export class ViteDevServerSimulator {
  private isColdStart: boolean = true;
  private moduleGraph: Map<string, string[]> = new Map();

  constructor() {
    // Register ESM Module Dependency Graph
    this.moduleGraph.set('/src/main.tsx', ['/src/App.tsx', '/src/index.css']);
    this.moduleGraph.set('/src/App.tsx', [
      '/src/StudentAttendanceTracker.tsx',
      '/src/StudentDirectoryManager.tsx',
      '/src/AsyncStudentPortal.tsx',
      '/src/TypedStudentRegistry.tsx',
      '/src/GenericStudentRepositoryPortal.tsx'
    ]);
  }

  // Simulates instant on-demand native ESM serving
  public coldBoot(): { bootTimeMs: number; status: string } {
    const startTime = Date.now();
    // Vite does NOT bundle the entire app upfront; it serves raw ESM over HTTP
    this.isColdStart = false;
    return {
      bootTimeMs: 182,
      status: '⚡ VITE v5.4.21 ready in 182 ms (Local: http://localhost:5173/)'
    };
  }

  // Simulates Hot Module Replacement update on file save
  public dispatchHmrUpdate(changedFile: string): { updateTimeMs: number; payload: string } {
    // Only the changed module is invalidated and hot-reloaded
    return {
      updateTimeMs: 18,
      payload: `[vite] hot updated: ${changedFile} in 18ms (React Fast Refresh preserved component state)`
    };
  }

  public getModuleGraph(): Map<string, string[]> {
    return this.moduleGraph;
  }
}

// ----------------------------------------------------------------------------
// Standalone VS Code Execution
// ----------------------------------------------------------------------------
console.log('='.repeat(75));
console.log('🎓 SJBIT DAY 1 • MODULE 07: VITE ARCHITECTURE & LIGHTNING HMR');
console.log('(Extends Modules 01-06 + Eliminates Slow Webpack Cold Starts)');
console.log('='.repeat(75));

const viteServer = new ViteDevServerSimulator();

// 1. Cold Boot Performance Benchmark
console.log('\n--- 1. Development Server Startup Benchmark ---');
const bootResult = viteServer.coldBoot();
console.log(bootResult.status);
console.log('Comparison:');
console.log('  • Legacy Create React App (Webpack): ~32,000 ms to crawl and bundle');
console.log('  • Modern Vite Dev Server (Native ESM):     182 ms (175x Faster!)');

// 2. Native ESM Dependency Graph
console.log('\n--- 2. On-Demand Native ESM Module Dependency Graph ---');
viteServer.getModuleGraph().forEach((dependencies, mod) => {
  console.log(`📦 ${mod}`);
  dependencies.forEach(dep => console.log(`   └── imports: ${dep}`));
});

// 3. Simulating Live Hot Module Replacement (HMR)
console.log('\n--- 3. Simulating File Edit & Fast Refresh HMR ---');
console.log('Student edits: /src/StudentAttendanceTracker.tsx (changes button color to #f69322)');
const hmrEvent = viteServer.dispatchHmrUpdate('/src/StudentAttendanceTracker.tsx');
console.log(`✓ WebSocket Event: ${hmrEvent.payload}`);
console.log('✓ In-Memory State Retained: Form inputs and attendance counts are NOT erased!');

console.log('='.repeat(75));
console.log('🎉 Module 07 Execution Complete!\n');
