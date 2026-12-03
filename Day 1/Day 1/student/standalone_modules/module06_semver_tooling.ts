// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 06: npm, package.json, SemVer & Dependency Resolution
// Cumulative File: Extends Modules 01-05 + Adds Tooling & Package Hygiene
// How to run: npx tsx standalone_modules/module06_semver_tooling.ts
// ============================================================================

export interface PackageManifest {
  name: string;
  version: string;
  type: string;
  dependencies: Record<string, string>;
  devDependencies: Record<string, string>;
}

export class SemVerInspector {
  // Parses "18.3.1" into [18, 3, 1]
  public static parse(versionStr: string): [number, number, number] {
    const clean = versionStr.replace(/[\^~]/g, '');
    const parts = clean.split('.').map(p => parseInt(p, 10));
    return [parts[0] || 0, parts[1] || 0, parts[2] || 0];
  }

  // Evaluates whether a new release is accepted by a range
  public static isCompatible(range: string, candidateVersion: string): boolean {
    const [reqMajor, reqMinor] = this.parse(range);
    const [candMajor, candMinor] = this.parse(candidateVersion);

    if (range.startsWith('^')) {
      // Caret: Major must match exactly. Minor and patch can advance.
      return candMajor === reqMajor && candMinor >= reqMinor;
    } else if (range.startsWith('~')) {
      // Tilde: Major and Minor must match. Only patch can advance.
      return candMajor === reqMajor && candMinor === reqMinor;
    } else {
      // Exact match
      return range === candidateVersion;
    }
  }
}

// ----------------------------------------------------------------------------
// Standalone VS Code Execution
// ----------------------------------------------------------------------------
console.log('='.repeat(75));
console.log('🎓 SJBIT DAY 1 • MODULE 06: NPM MANIFEST & SEMVER DEPENDENCY RESOLUTION');
console.log('(Extends Modules 01-05 + Guarantees Reproducible Build Lockfiles)');
console.log('='.repeat(75));

// 1. Inspect Student Workspace package.json
const workspaceManifest: PackageManifest = {
  name: 'sjbit-day-1-student-workspace',
  version: '1.0.0',
  type: 'module',
  dependencies: {
    'react': '^18.3.1',
    'react-dom': '^18.3.1'
  },
  devDependencies: {
    '@types/react': '^18.3.5',
    '@vitejs/plugin-react': '^4.3.1',
    'typescript': '^5.5.3',
    'vite': '^5.4.2'
  }
};

console.log(`\n--- 1. Workspace Manifest: ${workspaceManifest.name} (v${workspaceManifest.version}) ---`);
console.log('Runtime Dependencies:');
Object.entries(workspaceManifest.dependencies).forEach(([pkg, ver]) => console.log(`  • ${pkg.padEnd(16)}: ${ver}`));
console.log('Dev Tooling Dependencies:');
Object.entries(workspaceManifest.devDependencies).forEach(([pkg, ver]) => console.log(`  • ${pkg.padEnd(20)}: ${ver}`));

// 2. Test Real-World SemVer Upgrade Scenarios
console.log('\n--- 2. SemVer Version Upgrade Compatibility Evaluation ---');
const tests = [
  { pkg: 'react', range: '^18.3.1', candidate: '18.3.2', desc: 'Patch Bugfix' },
  { pkg: 'react', range: '^18.3.1', candidate: '18.4.0', desc: 'Minor Feature' },
  { pkg: 'react', range: '^18.3.1', candidate: '19.0.0', desc: 'Major Breaking Change' },
  { pkg: 'typescript', range: '~5.5.3', candidate: '5.5.4', desc: 'Patch Bugfix' },
  { pkg: 'typescript', range: '~5.5.3', candidate: '5.6.0', desc: 'Minor Upgrade' }
];

tests.forEach(t => {
  const allowed = SemVerInspector.isCompatible(t.range, t.candidate);
  const icon = allowed ? '✅ ACCEPTED' : '🚫 BLOCKED';
  console.log(`${icon} [${t.pkg}] ${t.range} -> ${t.candidate} (${t.desc})`);
});

console.log('\n💡 Engineering Insight: package-lock.json ensures every student laptop installs');
console.log('   the exact same bite-for-byte binary modules, avoiding "works on my machine" bugs.');

console.log('='.repeat(75));
console.log('🎉 Module 06 Execution Complete!\n');
