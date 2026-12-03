import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 09 — YOUR TASK WORKSPACE (INITIALLY BLANK)
//
// 📌 INSTRUCTIONS:
// 1. Keep the browser open (DO NOT re-run commands — Vite updates on Ctrl + S!).
// 2. Look at `src/labs/Mod09_MovieBookingApp.tsx` above.
// 3. Build your OWN "Lifting State Up" scenario with 2 Sibling Components:
//    • Lift shared `useState` into the Parent component (`Mod09_StudentWorkspace`)
//    • Pass state DOWN to Sibling A & Sibling B as props
//    • Pass callback functions (`onChange` / `onToggle`) so actions in Sibling A
//      instantly update Sibling B!
//
// 💡 SCENARIO IDEAS:
//    • "Checklist + Live Progress Bar" (Checking items in Sibling A updates `% Done` in Sibling B!)
//    • "Synced Celsius & Fahrenheit Inputs" (Typing in Sibling A updates Sibling B & vice versa!)
// 4. Press Ctrl + S in VS Code — call your Trainer to verify & unlock Module 10!
// ============================================================================

const TASKS = ['Hooks Lab', 'Event Bubbling', 'Forms & Validation', 'Lifting State Up'];

const box: React.CSSProperties = { padding: '14px', borderRadius: '10px', border: '1px solid #cbd5e1' };

// Sibling A: Checklist
const Checklist: React.FC<{ done: string[]; onToggle: (task: string) => void }> = ({ done, onToggle }) => (
  <div style={{ ...box, backgroundColor: '#f8fafc' }}>
    <div style={{ fontSize: '12px', fontWeight: 800, color: '#2563eb', marginBottom: '8px' }}>
      SIBLING A: &lt;Checklist /&gt;
    </div>
    {TASKS.map((task) => {
      const checked = done.includes(task);
      return (
        <label key={task} style={{ display: 'flex', gap: '8px', padding: '5px 0', cursor: 'pointer', fontSize: '14px' }}>
          <input type="checkbox" checked={checked} onChange={() => onToggle(task)} />
          <span style={{ textDecoration: checked ? 'line-through' : 'none', color: checked ? '#16a34a' : '#0f172a' }}>
            {task}
          </span>
        </label>
      );
    })}
  </div>
);

// Sibling B: Live Progress Bar
const ProgressBar: React.FC<{ doneCount: number; total: number; onReset: () => void }> = ({
  doneCount,
  total,
  onReset
}) => {
  const percent = Math.round((doneCount / total) * 100);
  return (
    <div style={{ ...box, backgroundColor: '#0f172a', color: '#fff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <span style={{ fontSize: '13px', fontWeight: 700, color: '#38bdf8' }}>
          SIBLING B: {percent}% Done ({doneCount}/{total})
        </span>
        <button
          onClick={onReset}
          style={{ padding: '4px 10px', borderRadius: '6px', border: 'none', backgroundColor: '#334155', color: '#fff', cursor: 'pointer', fontSize: '12px' }}
        >
          Reset
        </button>
      </div>
      <div style={{ height: '10px', backgroundColor: '#1e293b', borderRadius: '999px', overflow: 'hidden' }}>
        <div style={{ width: `${percent}%`, height: '100%', backgroundColor: percent === 100 ? '#22c55e' : '#38bdf8', transition: 'width 0.2s' }} />
      </div>
    </div>
  );
};

// Parent: Holds Lifted State
export const Mod09_StudentWorkspace: React.FC = () => {
  const [done, setDone] = useState<string[]>(['Hooks Lab']);

  const toggleTask = (task: string) => {
    setDone((prev) => (prev.includes(task) ? prev.filter((t) => t !== task) : [...prev, task]));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <Checklist done={done} onToggle={toggleTask} />
      <ProgressBar doneCount={done.length} total={TASKS.length} onReset={() => setDone([])} />
    </div>
  );
};
