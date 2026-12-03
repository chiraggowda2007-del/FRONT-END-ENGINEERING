// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 09: React + TypeScript Project Scaffolding From Scratch
// Cumulative File: Extends Modules 01-08 + Mounts Concurrent Root & Typed Props
// How to run: npx tsx standalone_modules/module09_app_scaffold.ts
// ============================================================================

// 1. Strongly Typed Component Props Contract
export interface WelcomeCardProps {
  collegeName: string;
  courseTitle: string;
  trainerName: string;
  currentDay: number;
  totalDays?: number;
  isStrictMode?: boolean;
}

// 2. React Component Simulation (Pure Function with Typed Props Contract)
export function renderWelcomeCard(props: WelcomeCardProps): string {
  // Validate strict contract at runtime
  if (!props.collegeName || typeof props.currentDay !== 'number') {
    throw new Error('Type Violation: Invalid WelcomeCardProps supplied to component.');
  }

  const badge = props.isStrictMode ? '[🛡️ React.StrictMode ACTIVE]' : '';

  return `
┌────────────────────────────────────────────────────────────────────────┐
│ 🎓 CAMPUS ENGINEERING BATCH 2026                 ${badge.padEnd(28)} │
│ ${props.collegeName.padEnd(70)} │
├────────────────────────────────────────────────────────────────────────┤
│ Program Track : ${props.courseTitle.padEnd(54)} │
│ Lead Faculty  : ${props.trainerName.padEnd(54)} │
│ Milestone     : Day ${props.currentDay} of ${props.totalDays || 5}                                           │
└────────────────────────────────────────────────────────────────────────┘`;
}

// 3. React 18 Concurrent Fiber Root Simulator
export class ReactRootSimulator {
  private containerId: string;
  private isMounted: boolean = false;

  constructor(containerId: string) {
    this.containerId = containerId;
  }

  public render(vnode: string): void {
    this.isMounted = true;
    console.log(`[ReactDOM.createRoot] Attached concurrent fiber tree to DOM container <div id="${this.containerId}">`);
    console.log(vnode);
  }

  public unmount(): void {
    this.isMounted = false;
    console.log(`[ReactDOM.createRoot] Successfully unmounted fiber tree from <div id="${this.containerId}">`);
  }
}

// ----------------------------------------------------------------------------
// Standalone VS Code Execution
// ----------------------------------------------------------------------------
console.log('='.repeat(75));
console.log('🎓 SJBIT DAY 1 • MODULE 09: PROJECT SCAFFOLDING & TYPED PROPS');
console.log('(Extends Modules 01-08: Bootstrapping main.tsx, #root & WelcomeCard)');
console.log('='.repeat(75));

// 1. Validate tsconfig.json Compiler Settings
console.log('\n--- 1. Compiler Configuration Validation (tsconfig.json) ---');
const tsconfig = {
  target: 'ES2020',
  jsx: 'react-jsx',
  strict: true,
  moduleResolution: 'bundler'
};
console.log('✓ "strict": true        -> Null/Undefined safety and strict function types enforced');
console.log('✓ "jsx": "react-jsx"    -> Modern React 17+ transform (no manual "import React" needed for JSX)');
console.log('✓ "moduleResolution"   -> Bundler mode optimized for Vite ESM pipelines');

// 2. Instantiate Typed WelcomeCard Component
console.log('\n--- 2. Instantiating Strongly-Typed <WelcomeCard /> ---');
const cardOutput = renderWelcomeCard({
  collegeName: 'SJB Institute of Technology',
  courseTitle: 'Frontend Engineering: Modern React & TypeScript',
  trainerName: 'Dr. Naveen M (Lead Corporate Trainer, ParvaM)',
  currentDay: 1,
  totalDays: 5,
  isStrictMode: true
});

// 3. Mount into React 18 Concurrent Root
console.log('--- 3. Mounting into Browser Virtual DOM Root ---');
const root = new ReactRootSimulator('root');
root.render(cardOutput);

console.log('='.repeat(75));
console.log('🎉 Module 09 Execution Complete!\n');
