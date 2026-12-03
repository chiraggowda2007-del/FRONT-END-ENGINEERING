import React, { useState } from 'react';

// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 02: ES6+ JavaScript Refresh: Scope & Immutability
// Links directly with Module 1's Student Record!
// ============================================================================

export interface StudentRecord {
  id: string;
  name: string;
  dept: string;
  attendance: number; // Module 1 linked state!
  status: string;
}

export function StudentDirectoryManager() {
  // 1. Initial list seeded with Module 1 student (Aditya Rao • 1JB22CS045)
  const [roster, setRoster] = useState<StudentRecord[]>([
    { id: '1JB22CS045', name: 'Aditya Rao (Mod 1 Student)', dept: 'CSE', attendance: 3, status: 'Present & Verified' },
    { id: '1JB22CS012', name: 'Bhavana Sharma', dept: 'ISE', attendance: 2, status: 'Present & Verified' },
    { id: '1JB22CS089', name: 'Chetan Kumar', dept: 'ECE', attendance: 1, status: 'Late Arrival (Flagged)' }
  ]);
  const [filterDept, setFilterDept] = useState<string>('ALL');

  // 2. ES6 Spread Operator: Adds new student immutably without mutating array
  const handleAddStudent = () => {
    const newStudent: StudentRecord = {
      id: `1JB22CS0${roster.length + 10}`,
      name: `Student #${roster.length + 1}`,
      dept: roster.length % 2 === 0 ? 'CSE' : 'ISE',
      attendance: 1,
      status: 'Present & Verified'
    };
    // Brand new array reference in RAM: [...prev, newStudent]
    setRoster(prev => [...prev, newStudent]);
  };

  // 3. ES6 Immutable .map(): Updates attendance without in-place mutation
  const handleIncrementAttendance = (id: string) => {
    setRoster(prev => prev.map(student =>
      student.id === id
        ? { ...student, attendance: student.attendance + 1, status: 'Present & Verified' }
        : student
    ));
  };

  // 4. ES6 Immutable .filter(): Produces filtered view without modifying source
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
          SJBIT Student Directory (ES6+ Immutability)
        </h3>
        <p style={{ margin: '4px 0 0 0', fontSize: '12.5px', color: '#64748b' }}>
          Extending Module 1: Managing student attendance rosters with pure immutability.
        </p>
      </div>

      {/* Filter and Add Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', gap: '6px' }}>
          {['ALL', 'CSE', 'ISE', 'ECE'].map(dept => (
            <button
              key={dept}
              onClick={() => setFilterDept(dept)}
              style={{
                padding: '5px 12px',
                borderRadius: '6px',
                border: filterDept === dept ? '2px solid #f69322' : '1px solid #cbd5e1',
                backgroundColor: filterDept === dept ? '#fff7ed' : '#ffffff',
                color: filterDept === dept ? '#ea580c' : '#475569',
                fontWeight: 700,
                fontSize: '11px',
                cursor: 'pointer'
              }}
            >
              {dept}
            </button>
          ))}
        </div>

        <button
          onClick={handleAddStudent}
          style={{
            backgroundColor: '#f69322',
            color: '#ffffff',
            border: 'none',
            padding: '7px 14px',
            borderRadius: '6px',
            fontWeight: 800,
            fontSize: '12px',
            cursor: 'pointer'
          }}
        >
          + Add Student (Spread)
        </button>
      </div>

      {/* Student List */}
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
              <div style={{ fontSize: '11.5px', color: '#64748b', marginTop: '2px' }}>
                USN: <strong style={{ color: '#ea580c' }}>{id}</strong> &bull; Dept: {dept}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{
                fontSize: '12px',
                fontWeight: 800,
                color: '#16a34a',
                backgroundColor: '#dcfce7',
                padding: '3px 8px',
                borderRadius: '6px'
              }}>
                {attendance} Sessions
              </span>
              <button
                onClick={() => handleIncrementAttendance(id)}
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
                +1 Attendance
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StudentDirectoryManager;
