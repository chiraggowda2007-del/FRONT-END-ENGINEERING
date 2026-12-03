// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 04: TypeScript Essentials & Structural Contracts
// Cumulative File: Extends Modules 01-03 + Adds Strict TypeScript Type System
// How to run: npx tsx standalone_modules/module04_typed_registry.ts
// ============================================================================

// ----------------------------------------------------------------------------
// [MODULE 04 TYPE CONTRACTS]: Strict Typing, Literal Unions & Enums
// ----------------------------------------------------------------------------
export type EnrollmentType = 'REGULAR' | 'LATERAL' | 'MANAGEMENT';
export type AttendanceState = 'PRESENT' | 'ABSENT' | 'EXCUSED';
export type VerificationBadge = 'VERIFIED' | 'UNDER_REVIEW' | 'FLAGGED';

export interface EnrolledStudent {
  readonly usn: string; // Readonly prevents accidental mutation
  name: string;
  department: 'CSE' | 'ISE' | 'AI & DS' | 'ECE';
  semester: 3;
  enrollmentType: EnrollmentType;
  attendance: AttendanceState;
  cgpa: number;
  contactEmail?: string; // Optional property
  verificationBadge: VerificationBadge;
}

export class TypedStudentRegistry {
  private students: Map<string, EnrolledStudent> = new Map();

  // 1. Strict Contract Ingestion
  public register(student: EnrolledStudent): void {
    if (this.students.has(student.usn)) {
      throw new Error(`Duplicate USN Contract Violation: ${student.usn}`);
    }
    this.students.set(student.usn, student);
    console.log(`[REGISTER] USN ${student.usn} (${student.name}) enrolled in ${student.department}.`);
  }

  // 2. Type Guard & Safe Retrieval
  public findStudent(usn: string): EnrolledStudent | undefined {
    return this.students.get(usn);
  }

  // 3. Literal Union State Transition
  public updateStatus(usn: string, newStatus: AttendanceState): void {
    const student = this.findStudent(usn);
    if (!student) {
      console.warn(`[WARN] Student ${usn} not found.`);
      return;
    }
    student.attendance = newStatus;
    console.log(`[STATUS UPDATE] ${student.name} marked as ${newStatus}.`);
  }

  public getAll(): EnrolledStudent[] {
    return Array.from(this.students.values());
  }
}

// ----------------------------------------------------------------------------
// Standalone VS Code Execution
// ----------------------------------------------------------------------------
console.log('='.repeat(75));
console.log('🎓 SJBIT DAY 1 • MODULE 04: STRICT TYPESCRIPT CONTRACTS & UNIONS');
console.log('(Extends Modules 01-03 + Adds Compile-Time Structural Type Safety)');
console.log('='.repeat(75));

const registry = new TypedStudentRegistry();

// 1. Registering valid typed entities
registry.register({
  usn: '1JS23CS001',
  name: 'Aditya Rao',
  department: 'CSE',
  semester: 3,
  enrollmentType: 'REGULAR',
  attendance: 'PRESENT',
  cgpa: 9.15,
  contactEmail: 'aditya.rao@sjbit.edu.in',
  verificationBadge: 'VERIFIED'
});

registry.register({
  usn: '1JS23CS002',
  name: 'Bhavana S',
  department: 'CSE',
  semester: 3,
  enrollmentType: 'LATERAL',
  attendance: 'PRESENT',
  cgpa: 8.85,
  verificationBadge: 'VERIFIED'
});

registry.register({
  usn: '1JS23CS003',
  name: 'Chetan Kumar',
  department: 'AI & DS',
  semester: 3,
  enrollmentType: 'REGULAR',
  attendance: 'ABSENT',
  cgpa: 8.42,
  verificationBadge: 'UNDER_REVIEW'
});

console.log('\n--- 1. Enforcing Type-Safe Status Updates ---');
registry.updateStatus('1JS23CS003', 'EXCUSED');

console.log('\n--- 2. Inspecting Strongly-Typed Registry Snapshot ---');
const allStudents = registry.getAll();
allStudents.forEach(s => {
  console.log(`✓ [${s.usn}] ${s.name} | Dept: ${s.department} | Batch: Sem ${s.semester} | Status: ${s.attendance} | Badge: ${s.verificationBadge}`);
});

console.log('='.repeat(75));
console.log('🎉 Module 04 Execution Complete!\n');
