import React, { useState, useMemo } from 'react';

// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 05: TypeScript Interfaces, Enums & Reusable Generics
// Extends Modules 1-4: Generic Repository pattern & WorkshopTrack Enum!
// ============================================================================

// 1. Enum Definition
export enum WorkshopTrack {
  FOUNDATIONS = 'Day 1: Foundations',
  REACT_CORE = 'Day 2: React Core',
  ROUTING_API = 'Day 3: Routing & REST APIs',
  ADVANCED_UI = 'Day 4: Advanced UI & Hooks',
  PRODUCTION = 'Day 5: Production & Capstone'
}

// 2. Generic Constraint Interface
export interface Identifiable {
  id: string;
}

// 3. Domain Entity implementing Generic Constraint
export interface StudentRecord extends Identifiable {
  name: string;
  department: string;
  track: WorkshopTrack;
  attendance: number;
}

// 4. Generic Paginated Container Interface
export interface PaginatedResult<T> {
  items: T[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  totalPages: number;
}

// 5. In-Memory Generic Repository Class
export class GenericRepository<T extends Identifiable> {
  private records: Map<string, T> = new Map();

  constructor(initialItems: T[] = []) {
    initialItems.forEach(item => this.insert(item));
  }

  public insert(item: T): void {
    this.records.set(item.id, item);
  }

  public getAll(): T[] {
    return Array.from(this.records.values());
  }

  public paginate(page: number, pageSize: number): PaginatedResult<T> {
    const all = this.getAll();
    const startIndex = (page - 1) * pageSize;
    const paginatedItems = all.slice(startIndex, startIndex + pageSize);

    return {
      items: paginatedItems,
      totalCount: all.length,
      currentPage: page,
      pageSize,
      totalPages: Math.max(1, Math.ceil(all.length / pageSize))
    };
  }
}

export const GenericStudentRepositoryPortal: React.FC = () => {
  // Seed data linking Modules 1-4
  const initialStudents: StudentRecord[] = [
    { id: '1JB22CS045', name: 'Aditya Rao (Mod 1-4 Anchor)', department: 'CSE', track: WorkshopTrack.FOUNDATIONS, attendance: 92 },
    { id: '1JB22CS012', name: 'Bhavana Sharma', department: 'ISE', track: WorkshopTrack.REACT_CORE, attendance: 86 },
    { id: '1JB22CS089', name: 'Chetan Kumar', department: 'ECE', track: WorkshopTrack.ROUTING_API, attendance: 78 },
    { id: '1JB22CS102', name: 'Divya Patel', department: 'AI&DS', track: WorkshopTrack.ADVANCED_UI, attendance: 95 },
    { id: '1JB22CS034', name: 'Eshan Gowda', department: 'CSE', track: WorkshopTrack.PRODUCTION, attendance: 81 }
  ];

  // Instantiating the Generic Repository
  const repository = useMemo(() => new GenericRepository<StudentRecord>(initialStudents), []);
  const [dataVersion, setDataVersion] = useState<number>(0);

  // Pagination & Filter States
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 3;
  const [selectedTrack, setSelectedTrack] = useState<string>('ALL');
  const [telemetryLog, setTelemetryLog] = useState<string>('GenericRepository<StudentRecord> initialized with 5 typed entities.');

  // Form state for inserting into generic repository
  const [newId, setNewId] = useState<string>('1JB22CS099');
  const [newName, setNewName] = useState<string>('Harish V');
  const [newTrack, setNewTrack] = useState<WorkshopTrack>(WorkshopTrack.FOUNDATIONS);

  // Querying the Generic Repository with pagination
  const paginatedData = useMemo(() => {
    // If filtering by track
    if (selectedTrack !== 'ALL') {
      const filtered = repository.getAll().filter(s => s.track === selectedTrack);
      const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
      const validPage = Math.min(currentPage, totalPages);
      const start = (validPage - 1) * pageSize;
      return {
        items: filtered.slice(start, start + pageSize),
        totalCount: filtered.length,
        currentPage: validPage,
        pageSize,
        totalPages
      };
    }
    return repository.paginate(currentPage, pageSize);
  }, [repository, dataVersion, currentPage, selectedTrack]);

  // Insert handler using generic repository method
  const handleInsertStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newId.trim() || !newName.trim()) return;

    const student: StudentRecord = {
      id: newId.trim(),
      name: newName.trim(),
      department: 'CSE',
      track: newTrack,
      attendance: 90
    };

    repository.insert(student);
    setDataVersion(v => v + 1);
    setTelemetryLog(`GenericRepository.insert<T>(): Added ${student.name} [${student.id}] under ${student.track}`);
    setNewId(`1JB22CS${Math.floor(100 + Math.random() * 900)}`);
    setNewName('');
  };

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
          <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Module 05 Generic Component
          </span>
          <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: '2px 0 0 0' }}>
            Generic Repository &amp; Paginated Container
          </h3>
        </div>
        <span style={{ fontSize: '12px', fontWeight: 700, backgroundColor: '#fff7ed', color: '#c2410c', padding: '4px 10px', borderRadius: '6px' }}>
          PaginatedResult&lt;T&gt;
        </span>
      </div>

      {/* Filter by Track (Enum) */}
      <div style={{ marginBottom: '16px' }}>
        <label style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', display: 'block', marginBottom: '6px' }}>
          Filter by WorkshopTrack Enum:
        </label>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <button
            onClick={() => { setSelectedTrack('ALL'); setCurrentPage(1); }}
            style={{
              padding: '4px 10px',
              borderRadius: '6px',
              border: selectedTrack === 'ALL' ? '2px solid #2563eb' : '1px solid #cbd5e1',
              backgroundColor: selectedTrack === 'ALL' ? '#eff6ff' : '#ffffff',
              color: selectedTrack === 'ALL' ? '#1d4ed8' : '#475569',
              fontSize: '11.5px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            All Tracks ({repository.getAll().length})
          </button>
          {Object.values(WorkshopTrack).map(track => (
            <button
              key={track}
              onClick={() => { setSelectedTrack(track); setCurrentPage(1); }}
              style={{
                padding: '4px 10px',
                borderRadius: '6px',
                border: selectedTrack === track ? '2px solid #2563eb' : '1px solid #cbd5e1',
                backgroundColor: selectedTrack === track ? '#eff6ff' : '#ffffff',
                color: selectedTrack === track ? '#1d4ed8' : '#475569',
                fontSize: '11.5px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              {track.split(':')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Paginated Student Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
        {paginatedData.items.length === 0 ? (
          <div style={{ padding: '20px', textAlign: 'center', color: '#94a3b8', fontSize: '13px' }}>
            No records match this track filter in GenericRepository&lt;T&gt;.
          </div>
        ) : (
          paginatedData.items.map(student => (
            <div
              key={student.id}
              style={{
                padding: '12px 16px',
                borderRadius: '10px',
                border: '1px solid #e2e8f0',
                backgroundColor: '#f8fafc',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '8px'
              }}
            >
              <div>
                <h4 style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', margin: '0 0 2px 0' }}>
                  {student.name}
                </h4>
                <div style={{ fontSize: '12px', color: '#64748b' }}>
                  USN: <strong style={{ color: '#0f172a' }}>{student.id}</strong> &bull; Dept: <span style={{ color: '#2563eb', fontWeight: 700 }}>{student.department}</span>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, backgroundColor: '#eff6ff', color: '#1d4ed8', padding: '3px 8px', borderRadius: '4px', display: 'inline-block', marginBottom: '3px' }}>
                  {student.track}
                </span>
                <div style={{ fontSize: '11.5px', color: '#059669', fontWeight: 700 }}>
                  {student.attendance}% Attendance
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderTop: '1px solid #e2e8f0', marginBottom: '16px' }}>
        <button
          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
          disabled={currentPage <= 1}
          style={{
            padding: '5px 12px',
            borderRadius: '6px',
            border: '1px solid #cbd5e1',
            backgroundColor: '#ffffff',
            cursor: currentPage <= 1 ? 'not-allowed' : 'pointer',
            fontSize: '12px',
            fontWeight: 700,
            opacity: currentPage <= 1 ? 0.5 : 1
          }}
        >
          &larr; Prev Page
        </button>

        <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600 }}>
          Page {paginatedData.currentPage} of {paginatedData.totalPages} ({paginatedData.totalCount} Total)
        </span>

        <button
          onClick={() => setCurrentPage(p => Math.min(paginatedData.totalPages, p + 1))}
          disabled={currentPage >= paginatedData.totalPages}
          style={{
            padding: '5px 12px',
            borderRadius: '6px',
            border: '1px solid #cbd5e1',
            backgroundColor: '#ffffff',
            cursor: currentPage >= paginatedData.totalPages ? 'not-allowed' : 'pointer',
            fontSize: '12px',
            fontWeight: 700,
            opacity: currentPage >= paginatedData.totalPages ? 0.5 : 1
          }}
        >
          Next Page &rarr;
        </button>
      </div>

      {/* Generic Insert Form */}
      <form onSubmit={handleInsertStudent} style={{ backgroundColor: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0', marginBottom: '14px' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>
          Insert Entity into GenericRepository&lt;T&gt;
        </span>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Student Name"
            value={newName}
            onChange={e => setNewName(e.target.value)}
            style={{ flex: '1 1 140px', padding: '6px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '12px' }}
          />
          <select
            value={newTrack}
            onChange={e => setNewTrack(e.target.value as WorkshopTrack)}
            style={{ flex: '1 1 140px', padding: '6px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '12px' }}
          >
            {Object.values(WorkshopTrack).map(track => (
              <option key={track} value={track}>{track}</option>
            ))}
          </select>
          <button
            type="submit"
            style={{
              padding: '6px 14px',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: '#2563eb',
              color: '#ffffff',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            + Insert &lt;T&gt;
          </button>
        </div>
      </form>

      {/* Telemetry Output Log */}
      <div style={{
        padding: '10px 14px',
        borderRadius: '8px',
        backgroundColor: '#0f172a',
        color: '#38bdf8',
        fontSize: '12px',
        fontFamily: 'monospace'
      }}>
        {telemetryLog}
      </div>
    </div>
  );
};
