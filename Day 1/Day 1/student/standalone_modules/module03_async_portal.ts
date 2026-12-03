// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 03: Asynchronous JS, Promises & Async/Await
// Cumulative File: Extends Modules 01 & 02 + Adds Async API Mechanics
// How to run: npx tsx standalone_modules/module03_async_portal.ts
// ============================================================================

// ----------------------------------------------------------------------------
// [FROM MODULE 01 & 02]: Core Domain Models & Roster
// ----------------------------------------------------------------------------
export interface StudentRecord {
  usn: string;
  name: string;
  dept: string;
  isPresent: boolean;
  cgpa: number;
}

// ----------------------------------------------------------------------------
// [MODULE 03 NEW TOPIC]: Asynchronous API Client Simulation
// ----------------------------------------------------------------------------
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  latencyMs: number;
  error?: string;
}

export class AsyncStudentApiClient {
  private mockDatabase: StudentRecord[] = [
    { usn: '1JS23CS001', name: 'Aditya Rao', dept: 'CSE', isPresent: true, cgpa: 9.1 },
    { usn: '1JS23CS002', name: 'Bhavana S', dept: 'CSE', isPresent: false, cgpa: 8.8 },
    { usn: '1JS23CS003', name: 'Chetan Kumar', dept: 'ISE', isPresent: true, cgpa: 8.5 },
    { usn: '1JS23CS004', name: 'Divya Patel', dept: 'AI & DS', isPresent: true, cgpa: 9.4 }
  ];

  // 1. Asynchronous Fetch with Simulated Network Delay & Promises
  public async fetchRoster(simulateError: boolean = false): Promise<ApiResponse<StudentRecord[]>> {
    const startTime = Date.now();

    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const latency = Date.now() - startTime;
        if (simulateError) {
          reject(new Error('HTTP 500: SJBIT Cloud Portal Database Timeout'));
        } else {
          resolve({
            success: true,
            data: [...this.mockDatabase],
            latencyMs: latency
          });
        }
      }, 150);
    });
  }

  // 2. Async Sync with Try/Catch/Finally Pattern
  public async syncAttendance(usn: string, isPresent: boolean): Promise<ApiResponse<StudentRecord>> {
    const startTime = Date.now();
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const latency = Date.now() - startTime;
        const student = this.mockDatabase.find(s => s.usn === usn);
        if (!student) {
          reject(new Error(`HTTP 404: Student with USN ${usn} not found`));
        } else {
          student.isPresent = isPresent;
          resolve({
            success: true,
            data: { ...student },
            latencyMs: latency
          });
        }
      }, 100);
    });
  }
}

// ----------------------------------------------------------------------------
// Standalone VS Code Execution
// ----------------------------------------------------------------------------
async function runModule03() {
  console.log('='.repeat(75));
  console.log('🎓 SJBIT DAY 1 • MODULE 03: ASYNCHRONOUS MECHANICS & CLOUD PORTAL');
  console.log('(Extends Modules 01 & 02 + Adds Promises & Async/Await Handlers)');
  console.log('='.repeat(75));

  const client = new AsyncStudentApiClient();

  // Test 1: Successful Async Fetch
  console.log('\n--- 1. Executing async/await Cloud REST API Fetch ---');
  try {
    console.log('⏳ Dispatched HTTP GET /api/v1/students...');
    const res = await client.fetchRoster();
    console.log(`✓ Received HTTP 200 OK (${res.latencyMs}ms latency)`);
    console.log(`✓ Fetched ${res.data?.length} records from remote cloud portal:`);
    res.data?.forEach(s => console.log(`  • [${s.usn}] ${s.name} (${s.dept}) - Status: ${s.isPresent ? 'Present' : 'Absent'}`));
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error('❌ Network Fetch Failed:', err.message);
    }
  }

  // Test 2: Error Boundary Demonstration
  console.log('\n--- 2. Testing Robust try/catch/finally Resilience ---');
  try {
    console.log('⏳ Testing network timeout scenario (simulateError: true)...');
    await client.fetchRoster(true);
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.log('✓ Successfully trapped error in try/catch boundary:', err.message);
      console.log('✓ Fallback: Maintained cached local state without crashing client UI!');
    }
  } finally {
    console.log('✓ Finally Block Executed: Terminated loading spinner.');
  }

  console.log('='.repeat(75));
  console.log('🎉 Module 03 Execution Complete!\n');
}

runModule03();
