// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 01: Modern Web Architecture & Component Hierarchy
// Standalone Executable File for VS Code
// How to run: npx tsx standalone_modules/module01_architecture.ts
// ============================================================================

export interface ComponentNode {
  id: string;
  name: string;
  type: 'layout' | 'widget' | 'atom';
  state: Record<string, unknown>;
  children?: ComponentNode[];
}

export class VirtualDomTree {
  private root: ComponentNode;

  constructor(rootComponent: ComponentNode) {
    this.root = rootComponent;
  }

  public render(indent: string = ''): string {
    let output = `${indent}[${this.root.type.toUpperCase()}] <${this.root.name} id="${this.root.id}"> state=${JSON.stringify(this.root.state)}\n`;
    if (this.root.children) {
      for (const child of this.root.children) {
        const childTree = new VirtualDomTree(child);
        output += childTree.render(indent + '  └── ');
      }
    }
    return output;
  }
}

// ----------------------------------------------------------------------------
// Student Attendance Tracker Component Simulator
// ----------------------------------------------------------------------------
export class StudentAttendanceTrackerState {
  private count: number = 0;
  private status: string = 'Pending Verification';

  public markPresent(): void {
    this.count += 1;
    this.status = 'Present & Verified';
    console.log(`[ACTION: Mark Present] Count: ${this.count} | Status: ${this.status}`);
  }

  public markLate(): void {
    this.count += 1;
    this.status = 'Late Arrival (Flagged)';
    console.log(`[ACTION: Mark Late] Count: ${this.count} | Status: ${this.status}`);
  }

  public getSnapshot(): { count: number; status: string } {
    return { count: this.count, status: this.status };
  }
}

// ----------------------------------------------------------------------------
// Standalone VS Code Execution
// ----------------------------------------------------------------------------
console.log('='.repeat(75));
console.log('🎓 SJBIT DAY 1 • MODULE 01: COMPONENT ARCHITECTURE & REACTIVE STATE');
console.log('='.repeat(75));

// 1. Build Virtual DOM Hierarchy
const portalTree: ComponentNode = {
  id: 'sjbit-app-root',
  name: 'StudentPortalRoot',
  type: 'layout',
  state: { session: 'Morning Lab Batch 2026' },
  children: [
    {
      id: 'header-nav',
      name: 'NavigationHeader',
      type: 'widget',
      state: { college: 'SJB Institute of Technology', dept: 'CSE' }
    },
    {
      id: 'attendance-tracker',
      name: 'StudentAttendanceTracker',
      type: 'atom',
      state: { initialCount: 0, verified: true }
    }
  ]
};

const vdom = new VirtualDomTree(portalTree);
console.log('\n--- 1. Virtual DOM Component Tree Render ---');
console.log(vdom.render());

// 2. Simulate Reactive State Updates (Zero page reload)
console.log('--- 2. Reactive State Transitions in Browser Memory ---');
const tracker = new StudentAttendanceTrackerState();
tracker.markPresent();
tracker.markPresent();
tracker.markLate();

console.log('\n✓ Final State Snapshot:', tracker.getSnapshot());
console.log('='.repeat(75));
console.log('🎉 Module 01 Execution Complete!\n');
