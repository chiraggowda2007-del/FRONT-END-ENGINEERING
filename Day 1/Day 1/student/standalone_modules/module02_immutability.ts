// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 02: ES6 Arrays & Pure Immutability
// Cumulative File: Extends Module 01 (Virtual DOM & State) + Module 02 (Immutability)
// How to run: npx tsx standalone_modules/module02_immutability.ts
// ============================================================================

// ----------------------------------------------------------------------------
// [FROM MODULE 01]: Virtual DOM & Reactive State Foundations
// ----------------------------------------------------------------------------
export interface ComponentNode {
  id: string;
  name: string;
  type: 'layout' | 'widget' | 'atom';
  state: Record<string, unknown>;
  children?: ComponentNode[];
}

export class StudentAttendanceTrackerState {
  private count: number = 0;
  private status: string = 'Pending Verification';

  public markPresent(): void {
    this.count += 1;
    this.status = 'Present & Verified';
  }

  public getSnapshot(): { count: number; status: string } {
    return { count: this.count, status: this.status };
  }
}

// ----------------------------------------------------------------------------
// [MODULE 02 NEW TOPIC]: ES6 Immutability & Array Operations
// ----------------------------------------------------------------------------
export interface StudentRecord {
  usn: string;
  name: string;
  dept: string;
  isPresent: boolean;
  cgpa: number;
}

export class StudentDirectoryManager {
  // Master immutable roster
  private roster: StudentRecord[];

  constructor(initialStudents: StudentRecord[]) {
    this.roster = initialStudents;
  }

  // 1. Immutable Add (Spread Operator - No .push())
  public addStudent(newStudent: StudentRecord): void {
    const previousRoster = this.roster;
    this.roster = [...this.roster, newStudent];
    console.log(`[IMMUTABLE ADD] Added ${newStudent.name}. New reference created: ${previousRoster !== this.roster}`);
  }

  // 2. Immutable Filter (Filter by Attendance - No in-place deletion)
  public getPresentStudents(): StudentRecord[] {
    return this.roster.filter(s => s.isPresent);
  }

  // 3. Immutable Update (.map() - Returns fresh object copies)
  public toggleAttendance(usn: string): void {
    this.roster = this.roster.map(s => {
      if (s.usn === usn) {
        return { ...s, isPresent: !s.isPresent };
      }
      return s;
    });
    console.log(`[IMMUTABLE UPDATE] Toggled attendance for USN: ${usn}`);
  }

  // 4. Pure Analytics (.reduce() - Computes metrics without mutating state)
  public computeStats(): { total: number; present: number; averageCgpa: number } {
    const presentCount = this.roster.reduce((acc, s) => s.isPresent ? acc + 1 : acc, 0);
    const totalCgpa = this.roster.reduce((acc, s) => acc + s.cgpa, 0);
    const avg = this.roster.length > 0 ? totalCgpa / this.roster.length : 0;

    return {
      total: this.roster.length,
      present: presentCount,
      averageCgpa: parseFloat(avg.toFixed(2))
    };
  }

  public getRoster(): StudentRecord[] {
    return this.roster;
  }
}

// ----------------------------------------------------------------------------
// Standalone VS Code Execution
// ----------------------------------------------------------------------------
console.log('='.repeat(75));
console.log('🎓 SJBIT DAY 1 • MODULE 02: ES6 REFRESH & IMMUTABLE ROSTER');
console.log('(Extends Module 01 Component Foundations + Adds Immutable State)');
console.log('='.repeat(75));

// 1. Module 01 Foundation Verification
const mod1Tracker = new StudentAttendanceTrackerState();
mod1Tracker.markPresent();
console.log('\n--- 1. Module 01 Component State Verification ---');
console.log('✓ Mod 01 Reactive Tracker Status:', mod1Tracker.getSnapshot());

// 2. Module 02 Immutable Directory
console.log('\n--- 2. Module 02 Immutable Student Directory ---');
const initialBatch: StudentRecord[] = [
  { usn: '1JS23CS001', name: 'Aditya Rao', dept: 'CSE', isPresent: true, cgpa: 9.1 },
  { usn: '1JS23CS002', name: 'Bhavana S', dept: 'CSE', isPresent: false, cgpa: 8.8 },
  { usn: '1JS23CS003', name: 'Chetan Kumar', dept: 'ISE', isPresent: true, cgpa: 8.5 }
];

const manager = new StudentDirectoryManager(initialBatch);
console.log('Initial Roster Count:', manager.getRoster().length);

// Perform Immutable Add
manager.addStudent({ usn: '1JS23CS004', name: 'Divya Patel', dept: 'AI & DS', isPresent: true, cgpa: 9.4 });

// Perform Immutable Toggle
manager.toggleAttendance('1JS23CS002');

// Compute Aggregate Analytics with .reduce()
const stats = manager.computeStats();
console.log('\n--- 3. Computed Immutable Class Analytics ---');
console.log(`Total Enrolled : ${stats.total}`);
console.log(`Total Present  : ${stats.present} (${Math.round((stats.present / stats.total) * 100)}% Attendance)`);
console.log(`Average CGPA   : ${stats.averageCgpa} / 10.0`);

console.log('='.repeat(75));
console.log('🎉 Module 02 Execution Complete!\n');
