import React, { useState } from 'react';

// ============================================================================
// DAY 3 • MODULE 02 STUDENT TASK
// Student Directory: list page, detail page, branch filter, and not-found page.
// ============================================================================

export const Mod02_StudentWorkspace: React.FC = () => {
  const students = [
    { rollNo: '1SJ24CS001', name: 'Aarav', branch: 'CSE', cgpa: 8.9 },
    { rollNo: '1SJ24ISE002', name: 'Diya', branch: 'ISE', cgpa: 9.2 },
    { rollNo: '1SJ24CS003', name: 'Kabir', branch: 'CSE', cgpa: 8.4 },
    { rollNo: '1SJ24ISE004', name: 'Meera', branch: 'ISE', cgpa: 9.0 }
  ];

  // null displays the list page. A roll number displays that student's detail page.
  const [selectedRollNo, setSelectedRollNo] = useState<string | null>(null);

  // This state controls the All, CSE, or ISE filter.
  const [branch, setBranch] = useState<'All' | 'CSE' | 'ISE'>('All');

  // Keep only students from the selected branch.
  const filteredStudents = students.filter((student) => {
    if (branch === 'All') return true;
    return student.branch === branch;
  });

  // Find the student matching the selected roll number.
  const selectedStudent = students.find((student) => student.rollNo === selectedRollNo);

  // Create the text displayed in the address bar.
  let address = `/students?branch=${branch}`;
  if (selectedRollNo !== null) address = `/students/${selectedRollNo}`;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', border: '1px solid #cbd5e1', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#ffffff' }}>
      {/* Address bar and wrong-roll-number test button */}
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', padding: '12px', backgroundColor: '#0f172a' }}>
        <div style={{ padding: '8px 12px', border: '1px solid #334155', borderRadius: '8px', backgroundColor: '#1e293b', fontFamily: 'Consolas, monospace', fontSize: '13px', color: '#38bdf8' }}>
          student.app<strong style={{ color: '#fde047' }}>{address}</strong>
        </div>
        <button type="button" onClick={() => setSelectedRollNo('999')} style={{ padding: '7px 10px', border: '1px solid #fca5a5', borderRadius: '8px', backgroundColor: '#7f1d1d', color: '#fecaca', fontWeight: 700, cursor: 'pointer' }}>
          ❌ Test Wrong Roll No (999)
        </button>
      </div>

      <div style={{ padding: '20px' }}>
        {selectedRollNo === null ? (
          // LIST PAGE
          <>
            <h2 style={{ margin: '0 0 6px', color: '#0f172a' }}>Student Directory</h2>
            <p style={{ margin: '0 0 16px', color: '#64748b' }}>Choose a branch to filter the student list.</p>

            {/* These buttons update the branch state. */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
              {(['All', 'CSE', 'ISE'] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setBranch(item)}
                  style={{
                    padding: '8px 14px',
                    border: branch === item ? '2px solid #2563eb' : '1px solid #cbd5e1',
                    borderRadius: '8px',
                    backgroundColor: branch === item ? '#2563eb' : '#ffffff',
                    color: branch === item ? '#ffffff' : '#334155',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* map() creates one card for every filtered student. */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
              {filteredStudents.map((student) => (
                <button
                  key={student.rollNo}
                  type="button"
                  onClick={() => setSelectedRollNo(student.rollNo)}
                  style={{ padding: '16px', border: '1px solid #bfdbfe', borderRadius: '10px', backgroundColor: '#eff6ff', color: '#0f172a', textAlign: 'left', cursor: 'pointer' }}
                >
                  <strong style={{ display: 'block', fontSize: '17px' }}>{student.name}</strong>
                  <span style={{ display: 'block', marginTop: '5px', color: '#475569', fontSize: '13px' }}>{student.rollNo}</span>
                  <span style={{ display: 'block', marginTop: '5px', color: '#2563eb', fontWeight: 700 }}>{student.branch} • CGPA {student.cgpa}</span>
                  <span style={{ display: 'block', marginTop: '10px', color: '#64748b', fontSize: '12px' }}>View details →</span>
                </button>
              ))}
            </div>
          </>
        ) : selectedStudent ? (
          // DETAIL PAGE
          <section style={{ padding: '24px', border: '1px solid #bfdbfe', borderRadius: '12px', backgroundColor: '#eff6ff' }}>
            <p style={{ margin: '0 0 6px', color: '#2563eb', fontWeight: 800 }}>STUDENT DETAILS</p>
            <h2 style={{ margin: '0 0 12px' }}>{selectedStudent.name}</h2>
            <p><strong>Roll No:</strong> {selectedStudent.rollNo}</p>
            <p><strong>Branch:</strong> {selectedStudent.branch}</p>
            <p><strong>CGPA:</strong> {selectedStudent.cgpa}</p>
            <button type="button" onClick={() => setSelectedRollNo(null)} style={{ padding: '9px 14px', border: 'none', borderRadius: '8px', backgroundColor: '#0f172a', color: '#ffffff', fontWeight: 700, cursor: 'pointer' }}>
              ← Back to Students
            </button>
          </section>
        ) : (
          // NOT FOUND PAGE
          <section style={{ padding: '24px', border: '1px solid #fecaca', borderRadius: '12px', backgroundColor: '#fef2f2', textAlign: 'center' }}>
            <div style={{ fontSize: '42px' }}>❌</div>
            <h2 style={{ color: '#991b1b' }}>Student Not Found</h2>
            <p style={{ color: '#7f1d1d' }}>No student exists with roll number {selectedRollNo}.</p>
            <button type="button" onClick={() => setSelectedRollNo(null)} style={{ padding: '9px 14px', border: 'none', borderRadius: '8px', backgroundColor: '#dc2626', color: '#ffffff', fontWeight: 700, cursor: 'pointer' }}>
              Back to Students
            </button>
          </section>
        )}
      </div>
    </div>
  );
};
