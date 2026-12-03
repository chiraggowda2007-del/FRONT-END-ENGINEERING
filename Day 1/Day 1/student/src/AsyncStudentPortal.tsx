import React, { useState } from 'react';

// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 03: Asynchronous JavaScript (Promises & Async/Await)
// Extends Modules 1 & 2: Asynchronously fetching & syncing attendance!
// ============================================================================

export interface StudentRecord {
  id: string;
  name: string;
  dept: string;
  attendance: number; // Module 1 & 2 linked!
  status: string;
}

// 1. Mock Asynchronous Network API returning a Promise
function fetchStudentsApi(shouldFail: boolean = false): Promise<StudentRecord[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('HTTP 503: Cloud Service Unavailable'));
      } else {
        resolve([
          { id: '1JB22CS045', name: 'Aditya Rao (Mod 1 & 2 Anchor)', dept: 'CSE', attendance: 3, status: 'Present & Verified' },
          { id: '1JB22CS012', name: 'Bhavana Sharma', dept: 'ISE', attendance: 2, status: 'Present & Verified' },
          { id: '1JB22CS089', name: 'Chetan Kumar', dept: 'ECE', attendance: 1, status: 'Late Arrival (Flagged)' }
        ]);
      }
    }, 700);
  });
}

export function AsyncStudentPortal() {
  const [roster, setRoster] = useState<StudentRecord[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [filterDept, setFilterDept] = useState<string>('ALL');

  // 2. Async/Await function: loads data non-blockingly
  const loadRosterAsync = async (shouldFail: boolean = false) => {
    setStatus('loading');
    try {
      const data = await fetchStudentsApi(shouldFail);
      setRoster(data);
      setStatus('success');
    } catch (err) {
      setStatus('error');
    }
  };

  // 3. Asynchronously syncing individual attendance back to server
  const syncAttendanceAsync = async (id: string) => {
    setRoster(prev => prev.map(s => s.id === id ? { ...s, attendance: s.attendance + 1 } : s));
    await new Promise(r => setTimeout(r, 400));
  };

  const displayedStudents = filterDept === 'ALL'
    ? roster
    : roster.filter(s => s.dept === filterDept);

  return (
    <div style={{
      width: '100%',
      boxSizing: 'border-box',
      padding: '24px',
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      border: '1px solid #cbd5e1',
      boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '12px', marginBottom: '16px' }}>
        <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
          SJBIT Cloud Student Portal (Async/Await)
        </h3>
        <p style={{ margin: '4px 0 0 0', fontSize: '12.5px', color: '#64748b' }}>
          Modules 1 & 2 Linked: Live cloud fetching with non-blocking promises and error boundaries.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
        <button
          onClick={() => loadRosterAsync(false)}
          disabled={status === 'loading'}
          style={{
            backgroundColor: '#f69322',
            color: '#ffffff',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '6px',
            fontWeight: 800,
            fontSize: '12px',
            cursor: status === 'loading' ? 'not-allowed' : 'pointer'
          }}
        >
          {status === 'loading' ? 'Fetching...' : '⚡ Fetch Roster (async/await)'}
        </button>

        <button
          onClick={() => loadRosterAsync(true)}
          disabled={status === 'loading'}
          style={{
            backgroundColor: '#fee2e2',
            color: '#b91c1c',
            border: '1px solid #fca5a5',
            padding: '8px 12px',
            borderRadius: '6px',
            fontWeight: 700,
            fontSize: '12px',
            cursor: status === 'loading' ? 'not-allowed' : 'pointer'
          }}
        >
          Simulate 503 Error
        </button>
      </div>

      {status === 'loading' && (
        <div style={{ padding: '24px', textAlign: 'center', color: '#ea580c', fontWeight: 700 }}>
          ⏳ Loading cloud data non-blockingly...
        </div>
      )}

      {status === 'error' && (
        <div style={{ padding: '16px', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', color: '#991b1b' }}>
          ⚠️ Network error caught via try/catch! Click Fetch Roster to retry.
        </div>
      )}

      {status === 'success' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {displayedStudents.map(({ id, name, dept, attendance }) => (
            <div
              key={id}
              style={{
                padding: '12px 14px',
                borderRadius: '10px',
                border: '1px solid #e2e8f0',
                backgroundColor: '#f8fafc',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <div>
                <div style={{ fontWeight: 800, fontSize: '13.5px', color: '#0f172a' }}>{name}</div>
                <div style={{ fontSize: '11.5px', color: '#64748b' }}>USN: {id} &bull; Dept: {dept}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '12px', fontWeight: 800, color: '#16a34a', backgroundColor: '#dcfce7', padding: '3px 8px', borderRadius: '6px' }}>
                  {attendance} Sessions
                </span>
                <button
                  onClick={() => syncAttendanceAsync(id)}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #cbd5e1',
                    padding: '5px 10px',
                    borderRadius: '6px',
                    fontSize: '11px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  Sync (+1)
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AsyncStudentPortal;
