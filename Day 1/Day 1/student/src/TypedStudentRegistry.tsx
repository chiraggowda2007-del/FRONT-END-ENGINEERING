import React, { useState } from 'react';

// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 04: TypeScript Essentials (Static Types & Structural Typing)
// Extends Modules 1, 2 & 3: Enforcing strict contracts & type guards!
// ============================================================================

// 1. Union Types & Literals
export type Department = 'CSE' | 'ISE' | 'ECE' | 'AI&DS';
export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

// 2. Interface Contract (Structural Typing Model)
export interface EnrolledStudent {
  readonly id: string; // Readonly property
  name: string;
  department: Department;
  attendancePercentage: number;
  status: AttendanceStatus;
  email?: string; // Optional property
}

// 3. Custom Type Guard
export function isExamEligible(student: EnrolledStudent): boolean {
  return student.attendancePercentage >= 75;
}

export const TypedStudentRegistry: React.FC = () => {
  // Strict Typed State
  const [students, setStudents] = useState<EnrolledStudent[]>([
    {
      id: '1JB22CS045',
      name: 'Aditya Rao (Mod 1-3 Anchor)',
      department: 'CSE',
      attendancePercentage: 88,
      status: 'present',
      email: 'aditya.rao@sjbit.edu.in'
    },
    {
      id: '1JB22CS012',
      name: 'Bhavana Sharma',
      department: 'ISE',
      attendancePercentage: 82,
      status: 'present',
      email: 'bhavana.s@sjbit.edu.in'
    },
    {
      id: '1JB22CS089',
      name: 'Chetan Kumar',
      department: 'ECE',
      attendancePercentage: 64,
      status: 'late',
      email: 'chetan.k@sjbit.edu.in'
    }
  ]);

  const [filterDept, setFilterDept] = useState<Department | 'ALL'>('ALL');
  const [statusLog, setStatusLog] = useState<string>('TypeScript Engine: All records satisfy EnrolledStudent contract.');

  // Type-Safe Status Toggle Handler
  const handleToggleStatus = (id: string, newStatus: AttendanceStatus) => {
    setStudents(prev =>
      prev.map(s => {
        if (s.id === id) {
          return { ...s, status: newStatus };
        }
        return s;
      })
    );
    setStatusLog(`Type Guard executed: Updated student ${id} to status '${newStatus}' with literal type safety.`);
  };

  // Type-Safe Attendance Adjuster
  const handleAdjustAttendance = (id: string, delta: number) => {
    setStudents(prev =>
      prev.map(s => {
        if (s.id === id) {
          const updated = Math.min(100, Math.max(0, s.attendancePercentage + delta));
          return { ...s, attendancePercentage: updated };
        }
        return s;
      })
    );
  };

  const filtered = filterDept === 'ALL'
    ? students
    : students.filter(s => s.department === filterDept);

  return (
    <div style={{
      fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      padding: '24px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
      width: '100%',
      boxSizing: 'border-box'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0', paddingBottom: '14px', marginBottom: '18px' }}>
        <div>
          <span style={{ fontSize: '11px', fontWeight: 800, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Module 04 Production Component
          </span>
          <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: '2px 0 0 0' }}>
            Typed Student Registry
          </h3>
        </div>
        <span style={{ fontSize: '12px', fontWeight: 700, backgroundColor: '#eff6ff', color: '#1d4ed8', padding: '4px 10px', borderRadius: '6px' }}>
          TypeScript 5.x Strict
        </span>
      </div>

      {/* Filter Tabs (Strict Department Union) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '12px', fontWeight: 700, color: '#64748b' }}>Department:</span>
        {(['ALL', 'CSE', 'ISE', 'ECE', 'AI&DS'] as const).map(dept => (
          <button
            key={dept}
            onClick={() => setFilterDept(dept)}
            style={{
              padding: '5px 12px',
              borderRadius: '6px',
              border: filterDept === dept ? '2px solid #2563eb' : '1px solid #cbd5e1',
              backgroundColor: filterDept === dept ? '#eff6ff' : '#ffffff',
              color: filterDept === dept ? '#1d4ed8' : '#475569',
              fontWeight: 700,
              fontSize: '12px',
              cursor: 'pointer'
            }}
          >
            {dept}
          </button>
        ))}
      </div>

      {/* Roster Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '18px' }}>
        {filtered.map(student => {
          const eligible = isExamEligible(student);
          return (
            <div
              key={student.id}
              style={{
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                padding: '16px',
                backgroundColor: '#f8fafc',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px' }}>
                <div>
                  <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 2px 0' }}>
                    {student.name}
                  </h4>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>
                    USN: <strong style={{ color: '#0f172a' }}>{student.id}</strong> &bull; Dept: <span style={{ color: '#2563eb', fontWeight: 700 }}>{student.department}</span>
                  </div>
                </div>

                {/* Type Guard Badge */}
                <div style={{
                  padding: '4px 10px',
                  borderRadius: '20px',
                  fontSize: '11.5px',
                  fontWeight: 800,
                  backgroundColor: eligible ? '#ecfdf5' : '#fee2e2',
                  color: eligible ? '#065f46' : '#991b1b',
                  border: `1px solid ${eligible ? '#a7f3d0' : '#fecaca'}`
                }}>
                  {eligible ? '✅ Exam Eligible (>= 75%)' : '⚠️ Condonation Required'}
                </div>
              </div>

              {/* Attendance Bar */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                  <span style={{ color: '#64748b', fontWeight: 600 }}>Attendance:</span>
                  <span style={{ fontWeight: 800, color: eligible ? '#059669' : '#dc2626' }}>
                    {student.attendancePercentage}%
                  </span>
                </div>
                <div style={{ height: '6px', borderRadius: '3px', backgroundColor: '#e2e8f0', overflow: 'hidden' }}>
                  <div style={{
                    width: `${student.attendancePercentage}%`,
                    height: '100%',
                    backgroundColor: eligible ? '#10b981' : '#ef4444',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              </div>

              {/* Status Switcher & Adjuster */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', paddingTop: '8px', borderTop: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#64748b' }}>Status:</span>
                  {(['present', 'late', 'absent'] as const).map(statusOpt => (
                    <button
                      key={statusOpt}
                      onClick={() => handleToggleStatus(student.id, statusOpt)}
                      style={{
                        padding: '3px 8px',
                        borderRadius: '4px',
                        border: student.status === statusOpt ? '1px solid #2563eb' : '1px solid #cbd5e1',
                        backgroundColor: student.status === statusOpt ? '#eff6ff' : '#ffffff',
                        color: student.status === statusOpt ? '#1d4ed8' : '#64748b',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        textTransform: 'capitalize'
                      }}
                    >
                      {statusOpt}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '4px' }}>
                  <button
                    onClick={() => handleAdjustAttendance(student.id, -5)}
                    style={{ padding: '3px 8px', borderRadius: '4px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', cursor: 'pointer', fontSize: '11px', fontWeight: 700 }}
                  >
                    -5%
                  </button>
                  <button
                    onClick={() => handleAdjustAttendance(student.id, +5)}
                    style={{ padding: '3px 8px', borderRadius: '4px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', cursor: 'pointer', fontSize: '11px', fontWeight: 700 }}
                  >
                    +5%
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Telemetry Output Log */}
      <div style={{
        padding: '10px 14px',
        borderRadius: '8px',
        backgroundColor: '#0f172a',
        color: '#38bdf8',
        fontSize: '12px',
        fontFamily: 'monospace'
      }}>
        {statusLog}
      </div>
    </div>
  );
};
