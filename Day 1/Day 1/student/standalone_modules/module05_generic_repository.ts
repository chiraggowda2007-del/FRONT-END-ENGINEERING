// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 05: Interfaces, Enums & Reusable Generic Repositories (<T>)
// Cumulative File: Extends Modules 01-04 + Adds Type-Safe Generics & Pagination
// How to run: npx tsx standalone_modules/module05_generic_repository.ts
// ============================================================================

// ----------------------------------------------------------------------------
// [REUSABLE GENERIC CONTRACTS]: PaginatedResult<T> & Identifiable Entity
// ----------------------------------------------------------------------------
export interface Identifiable {
  id: string;
}

export interface PaginatedResult<T> {
  items: T[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  totalPages: number;
}

export class GenericRepository<T extends Identifiable> {
  private collection: T[] = [];

  constructor(initialData: T[] = []) {
    this.collection = [...initialData];
  }

  public add(item: T): void {
    this.collection.push(item);
  }

  public findById(id: string): T | undefined {
    return this.collection.find(item => item.id === id);
  }

  public paginate(page: number, pageSize: number): PaginatedResult<T> {
    const startIndex = (page - 1) * pageSize;
    const items = this.collection.slice(startIndex, startIndex + pageSize);
    const totalPages = Math.ceil(this.collection.length / pageSize);

    return {
      items,
      totalCount: this.collection.length,
      currentPage: page,
      pageSize,
      totalPages
    };
  }

  public getAll(): T[] {
    return [...this.collection];
  }
}

// ----------------------------------------------------------------------------
// Domain Entities Using the Generic Repository
// ----------------------------------------------------------------------------

// Entity 1: Student Record (Extends Modules 01-04)
export interface StudentEntity extends Identifiable {
  id: string; // USN
  name: string;
  department: string;
  cgpa: number;
}

// Entity 2: Academic Course Record
export interface CourseEntity extends Identifiable {
  id: string; // Course Code (e.g., '21CS32')
  title: string;
  credits: number;
  instructor: string;
}

// ----------------------------------------------------------------------------
// Standalone VS Code Execution
// ----------------------------------------------------------------------------
console.log('='.repeat(75));
console.log('🎓 SJBIT DAY 1 • MODULE 05: REUSABLE GENERICS (<T>) & PAGINATION');
console.log('(Extends Modules 01-04 + Zero Duplication Across Entities)');
console.log('='.repeat(75));

// 1. Instantiating Generic Repository for Students
const studentRepo = new GenericRepository<StudentEntity>([
  { id: '1JS23CS001', name: 'Aditya Rao', department: 'CSE', cgpa: 9.15 },
  { id: '1JS23CS002', name: 'Bhavana S', department: 'CSE', cgpa: 8.85 },
  { id: '1JS23CS003', name: 'Chetan Kumar', department: 'AI & DS', cgpa: 8.42 },
  { id: '1JS23CS004', name: 'Divya Patel', department: 'ISE', cgpa: 9.50 },
  { id: '1JS23CS005', name: 'Eshan Gowda', department: 'CSE', cgpa: 8.90 }
]);

console.log('\n--- 1. Paginating Students (Page 1, PageSize 2) ---');
const studentPage1 = studentRepo.paginate(1, 2);
console.log(`Page ${studentPage1.currentPage} of ${studentPage1.totalPages} (Total: ${studentPage1.totalCount} Students):`);
studentPage1.items.forEach(s => console.log(`  • [${s.id}] ${s.name} (${s.department}) - CGPA: ${s.cgpa}`));

// 2. Instantiating EXACT SAME Generic Repository for Courses!
const courseRepo = new GenericRepository<CourseEntity>([
  { id: '21CS32', title: 'Data Structures and Applications', credits: 4, instructor: 'Dr. Ramesh K' },
  { id: '21CS33', title: 'Analog and Digital Electronics', credits: 3, instructor: 'Prof. Suresh B' },
  { id: '21CS34', title: 'Computer Organization & Architecture', credits: 3, instructor: 'Dr. Priya M' }
]);

console.log('\n--- 2. Paginating Courses with Same Generic Logic ---');
const coursePage1 = courseRepo.paginate(1, 2);
console.log(`Page ${coursePage1.currentPage} of ${coursePage1.totalPages} (Total: ${coursePage1.totalCount} Courses):`);
coursePage1.items.forEach(c => console.log(`  • [${c.id}] ${c.title} (${c.credits} Credits) - ${c.instructor}`));

console.log('='.repeat(75));
console.log('🎉 Module 05 Execution Complete!\n');
