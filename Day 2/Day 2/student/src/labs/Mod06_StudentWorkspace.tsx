import React, { useEffect, useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 06 — YOUR TASK WORKSPACE (INITIALLY BLANK)
//
// 📌 INSTRUCTIONS:
// 1. Keep the browser open (DO NOT re-run commands — Vite updates on Ctrl + S!).
// 2. Look at `src/labs/Mod06_PomodoroTimerApp.tsx` above.
// 3. Build your OWN `useEffect` + Cleanup scenario right here:
//    • Use `useEffect(..., [dependency])` to run a side-effect (Timer OR localStorage sync!)
//    • If using `setInterval`, ALWAYS include `return () => clearInterval(id)` cleanup!
//    • Update either `document.title` or `localStorage.setItem(...)` automatically!
//
// 💡 SCENARIO IDEAS:
//    • "Countdown Exam Timer" (Starts at 60s, counts down when running, Pause/Reset + cleanup!)
//    • "Auto-Saving Scratchpad" (Textarea that saves to `localStorage` via `useEffect`,
//      so refreshing the browser with F5 keeps your typed notes!)
// 4. Press Ctrl + S in VS Code — call your Trainer to verify & unlock Module 07!
// ============================================================================

const INITIAL_SECONDS = 60;

const btn = (bg: string, color = '#fff'): React.CSSProperties => ({
  padding: '8px 14px',
  borderRadius: '8px',
  border: 'none',
  backgroundColor: bg,
  color,
  fontWeight: 700,
  fontSize: '13px',
  cursor: 'pointer'
});

export const Mod06_StudentWorkspace: React.FC = () => {
  const [seconds, setSeconds] = useState<number>(INITIAL_SECONDS);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  // Effect 1: Countdown interval with mandatory clearInterval cleanup
  useEffect(() => {
    if (!isRunning) return;

    const id = setInterval(() => {
      setSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(id);
  }, [isRunning]);

  // Effect 2: Stop at 0 & sync browser tab title
  useEffect(() => {
    if (seconds === 0 && isRunning) setIsRunning(false);

    document.title =
      seconds === 0
        ? "⏰ Time's Up! — Exam Timer"
        : isRunning
        ? `⏳ ${seconds}s left — Exam Timer`
        : 'SJBIT Day 2 Labs';

    return () => {
      document.title = 'SJBIT Day 2 Labs';
    };
  }, [seconds, isRunning]);

  const isLow = seconds > 0 && seconds <= 10;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div
        style={{
          padding: '18px 22px',
          borderRadius: '10px',
          backgroundColor: seconds === 0 ? '#7f1d1d' : '#0f172a',
          color: '#ffffff',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#38bdf8' }}>
            📝 COUNTDOWN EXAM TIMER (Watch Tab Title!)
          </div>
          <div
            style={{
              fontSize: '36px',
              fontWeight: 800,
              fontFamily: 'Consolas, monospace',
              color: isLow ? '#f87171' : '#ffffff'
            }}
          >
            {seconds === 0 ? "00s — Time's Up!" : `${String(seconds).padStart(2, '0')}s`}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setIsRunning((r) => !r)}
            disabled={seconds === 0}
            style={{
              ...btn(isRunning ? '#d97706' : '#16a34a'),
              opacity: seconds === 0 ? 0.5 : 1
            }}
          >
            {isRunning ? '⏸ Pause' : '▶ Start'}
          </button>
          <button
            onClick={() => {
              setIsRunning(false);
              setSeconds(INITIAL_SECONDS);
            }}
            style={btn('#e2e8f0', '#0f172a')}
          >
            🔄 Reset (60s)
          </button>
        </div>
      </div>
    </div>
  );
};
