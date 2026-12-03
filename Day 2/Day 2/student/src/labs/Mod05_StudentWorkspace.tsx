import React, { useEffect, useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 05 — YOUR TASK WORKSPACE (INITIALLY BLANK)
//
// 📌 INSTRUCTIONS:
// 1. Keep the browser open (DO NOT re-run commands — Vite updates on Ctrl + S!).
// 2. Look at `src/labs/Mod05_LibrarySearchApp.tsx` above.
// 3. Build your OWN Conditional Rendering + Dynamic List scenario right here:
//    • A search input + status filter buttons (e.g., `ALL | PRESENT | ABSENT`)
//    • Render matching items with `.filter().map(...)` using a STABLE `key={item.id}`
//      (NEVER use array `index` as key!)
//    • Conditional Empty State (`filtered.length === 0 ? <EmptyBox /> : ...`)
//
// 💡 SCENARIO IDEAS:
//    • "Student Attendance Roster" (Search name + ALL/PRESENT/ABSENT + Mark Present button)
//    • "Exam Prep Checklist" (Search subject + ALL/PENDING/DONE + Toggle Done + Delete)
// 4. Press Ctrl + S in VS Code — call your Trainer to verify & unlock Module 06!
// ============================================================================

interface PrepTask {
  id: string;
  subject: string;
  topic: string;
  done: boolean;
}

const INITIAL_TASKS: PrepTask[] = [
  { id: 'dsa-1', subject: 'DSA', topic: 'Trees & Graph Traversals', done: false },
  { id: 'dsa-2', subject: 'DSA', topic: 'Dynamic Programming Basics', done: true },
  { id: 'dbms-1', subject: 'DBMS', topic: 'Normalization (1NF–BCNF)', done: false },
  { id: 'os-1', subject: 'OS', topic: 'Deadlocks & CPU Scheduling', done: false },
  { id: 'cn-1', subject: 'CN', topic: 'TCP/IP & Subnetting', done: true }
];

const btn = (bg: string, color = '#fff'): React.CSSProperties => ({
  padding: '6px 10px',
  borderRadius: '6px',
  border: 'none',
  backgroundColor: bg,
  color,
  fontSize: '12px',
  fontWeight: 700,
  cursor: 'pointer'
});

export const Mod05_StudentWorkspace: React.FC = () => {
  // Checklist state
  const [tasks, setTasks] = useState<PrepTask[]>(INITIAL_TASKS);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'DONE'>('ALL');

  // Pomodoro state (25m Focus / 5m Break)
  const [mode, setMode] = useState<'FOCUS' | 'BREAK'>('FOCUS');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [pomodoros, setPomodoros] = useState(0);

  useEffect(() => {
    if (!running) return;
    if (secondsLeft === 0) {
      const nextMode = mode === 'FOCUS' ? 'BREAK' : 'FOCUS';
      if (mode === 'FOCUS') setPomodoros((p) => p + 1);
      setMode(nextMode);
      setRunning(false);
      setSecondsLeft(nextMode === 'FOCUS' ? 25 * 60 : 5 * 60);
      return;
    }
    const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [running, secondsLeft, mode]);

  const switchMode = (next: 'FOCUS' | 'BREAK') => {
    setRunning(false);
    setMode(next);
    setSecondsLeft(next === 'FOCUS' ? 25 * 60 : 5 * 60);
  };

  const formatTime = (sec: number) =>
    `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

  // Subject-wise filtering + status filter
  const filtered = tasks.filter((t) => {
    const q = search.toLowerCase();
    const matchesText = t.subject.toLowerCase().includes(q) || t.topic.toLowerCase().includes(q);
    const matchesStatus = filter === 'ALL' || (filter === 'DONE' ? t.done : !t.done);
    return matchesText && matchesStatus;
  });

  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* Pomodoro Timer Bar */}
      <div
        style={{
          padding: '10px 14px',
          borderRadius: '8px',
          backgroundColor: mode === 'FOCUS' ? '#fef2f2' : '#f0fdf4',
          border: `1px solid ${mode === 'FOCUS' ? '#fecaca' : '#bbf7d0'}`,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px'
        }}
      >
        <div style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>
          {mode === 'FOCUS' ? '🍅 Focus' : '☕ Break'}: {formatTime(secondsLeft)}
          <span style={{ marginLeft: '10px', fontSize: '12px', color: '#64748b' }}>
            Sessions: {pomodoros} | Progress: {doneCount}/{tasks.length}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          <button onClick={() => setRunning((r) => !r)} style={btn(running ? '#d97706' : '#16a34a')}>
            {running ? 'Pause' : 'Start'}
          </button>
          <button onClick={() => switchMode(mode)} style={btn('#64748b')}>
            Reset
          </button>
          <button
            onClick={() => switchMode(mode === 'FOCUS' ? 'BREAK' : 'FOCUS')}
            style={btn('#2563eb')}
          >
            {mode === 'FOCUS' ? '5m Break' : '25m Focus'}
          </button>
        </div>
      </div>

      {/* Search + Status Filter */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search subject (DSA, DBMS, OS, CN) or topic..."
          style={{
            flex: 1,
            minWidth: '180px',
            padding: '8px 12px',
            borderRadius: '6px',
            border: '1px solid #94a3b8',
            fontSize: '13px'
          }}
        />
        {(['ALL', 'PENDING', 'DONE'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            style={btn(filter === tab ? '#2563eb' : '#e2e8f0', filter === tab ? '#fff' : '#334155')}
          >
            {tab}
          </button>
        ))}
        <button
          onClick={() => {
            setTasks(INITIAL_TASKS);
            setSearch('');
            setFilter('ALL');
          }}
          style={btn('#475569')}
        >
          Reset List
        </button>
      </div>

      {/* Subject-wise Checklist or Empty State */}
      {filtered.length === 0 ? (
        <div
          style={{
            padding: '20px',
            textAlign: 'center',
            borderRadius: '8px',
            border: '1px dashed #f59e0b',
            backgroundColor: '#fffbeb',
            color: '#92400e',
            fontSize: '13px',
            fontWeight: 700
          }}
        >
          No topics match "{search}" under {filter}.
        </div>
      ) : (
        filtered.map((task) => (
          <div
            key={task.id}
            style={{
              padding: '10px 14px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              backgroundColor: task.done ? '#f8fafc' : '#ffffff',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span
                style={{
                  padding: '2px 8px',
                  borderRadius: '999px',
                  backgroundColor: '#dbeafe',
                  color: '#1e40af',
                  fontSize: '11px',
                  fontWeight: 800
                }}
              >
                {task.subject}
              </span>
              <span
                style={{
                  fontSize: '14px',
                  color: task.done ? '#64748b' : '#0f172a',
                  textDecoration: task.done ? 'line-through' : 'none'
                }}
              >
                {task.topic}
              </span>
            </div>

            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                onClick={() =>
                  setTasks((prev) =>
                    prev.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t))
                  )
                }
                style={btn(task.done ? '#64748b' : '#16a34a')}
              >
                {task.done ? 'Undo' : 'Done'}
              </button>
              <button
                onClick={() => setTasks((prev) => prev.filter((t) => t.id !== task.id))}
                style={btn('#dc2626')}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};
