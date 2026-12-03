// SJBIT • Day 1 • Combined 10-Module Engineering Portal

export interface ComponentNode {
  id: string;
  name: string;
  type: 'layout' | 'widget' | 'atom';
  state: Record<string, unknown>;
  children?: ComponentNode[];
}

export type AttendanceState = 'PRESENT' | 'ABSENT' | 'EXCUSED';

export interface Identifiable { id: string; }

export interface Student extends Identifiable {
  id: string;
  name: string;
  department: 'CSE' | 'ISE' | 'AI & DS' | 'ECE';
  attendance: AttendanceState;
  cgpa: number;
}

export class GenericRepository<T extends Identifiable> {
  private items: T[];

  constructor(seed: T[]) {
    this.items = [...seed];
  }

  add(item: T): T[] {
    this.items = [...this.items, item];
    return [...this.items];
  }

  update(id: string, updates: Partial<T>): T[] {
    this.items = this.items.map(item => item.id === id ? { ...item, ...updates } : item);
    return [...this.items];
  }

  getAll(): T[] {
    return [...this.items];
  }

  paginate(page: number, size: number) {
    const safePage = Math.max(1, page);
    const start = (safePage - 1) * size;
    return {
      items: this.items.slice(start, start + size),
      page: safePage,
      totalPages: Math.max(1, Math.ceil(this.items.length / size)),
      total: this.items.length
    };
  }
}

export class AsyncPortalClient {
  constructor(private students: Student[]) {}

  async fetchStudents(delay = 450): Promise<Student[]> {
    await new Promise(resolve => setTimeout(resolve, delay));
    return [...this.students];
  }
}

export function validateVersion(range: '^18.3.1' | '~18.3.1', version: string): boolean {
  const [major, minor, patch] = version.split('.').map(Number);
  const [baseMajor, baseMinor] = [18, 3];
  if (range.startsWith('^')) return major === baseMajor && (minor > baseMinor || (minor === baseMinor && patch >= 1));
  return major === baseMajor && minor === baseMinor && patch >= 1;
}

export function createModuleReport(students: Student[]) {
  const totalCgpa = students.reduce((sum, student) => sum + student.cgpa, 0);
  const present = students.filter(student => student.attendance === 'PRESENT').length;
  return {
    students,
    total: students.length,
    present,
    averageCgpa: students.length ? +(totalCgpa / students.length).toFixed(2) : 0,
    modules: [
      'Modern Web Architecture', 'ES6 Immutability', 'Async/Await', 'TypeScript Types',
      'Generic Repository', 'SemVer & npm', 'Vite & HMR', 'Git Workflow',
      'React Scaffolding', 'Capstone Release'
    ]
  };
}

export async function runCombinedModule() {
  const seed: Student[] = [
    { id: '1JS23CS001', name: 'Aditya Rao', department: 'CSE', attendance: 'PRESENT', cgpa: 9.15 },
    { id: '1JS23CS002', name: 'Bhavana S', department: 'ISE', attendance: 'PRESENT', cgpa: 8.85 },
    { id: '1JS23CS003', name: 'Chetan Kumar', department: 'AI & DS', attendance: 'EXCUSED', cgpa: 8.42 },
    { id: '1JS23CS004', name: 'Divya Patel', department: 'ECE', attendance: 'ABSENT', cgpa: 9.50 }
  ];

  const repository = new GenericRepository<Student>(seed);
  const client = new AsyncPortalClient(repository.getAll());
  const fetched = await client.fetchStudents(150);

  console.log('='.repeat(78));
  console.log('SJBIT • DAY 1 • COMBINED 10-MODULE PORTAL');
  console.log('='.repeat(78));
  console.log('Modules 01-10 integrated: Architecture → Immutability → Async → Types');
  console.log('                          → Generics → SemVer → Vite → Git → React → Release');
  console.log(`\nAsync fetch: ${fetched.length} students received`);
  console.log(`Immutable repository: ${repository.paginate(1, 3).items.length} students on page 1`);
  console.log(`Average CGPA: ${createModuleReport(fetched).averageCgpa}`);
  console.log(`Git: feat: combine all ten modules`);
  console.log(`Build status: ✓ TypeScript + Vite + HMR ready`);
  console.log('='.repeat(78));

  return createModuleReport(fetched);
}

runCombinedModule();
