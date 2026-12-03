import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 04 — YOUR TASK WORKSPACE (INITIALLY BLANK)
//
// 📌 INSTRUCTIONS:
// 1. Keep the browser open (DO NOT re-run commands — Vite updates on Ctrl + S!).
// 2. Look at `src/labs/Mod04_EmailInboxApp.tsx` above.
// 3. Build your OWN Event Bubbling + `e.stopPropagation()` scenario right here:
//    • A clickable Parent Card / Row (`onClick` selects or opens that item)
//    • At least 2 Child Buttons INSIDE the card (e.g., Like / Save / Delete)
//      using `e.stopPropagation()` so clicking them does NOT open the parent card!
//    • Type your event handler properly: `(e: React.MouseEvent<HTMLButtonElement>) => ...`
//
// 💡 SCENARIO IDEAS:
//    • "YouTube Video List" (Click card -> "Now Playing: ...", Like/Save buttons stop bubble!)
//    • "Notification Center" (Click row -> "Viewing alert...", Dismiss button stops bubble!)
// 4. Press Ctrl + S in VS Code — call your Trainer to verify & unlock Module 05!
// ============================================================================

interface AlertItem {
  id: number;
  title: string;
  read: boolean;
}

const INITIAL_ALERTS: AlertItem[] = [
  { id: 1, title: 'Build Succeeded', read: false },
  { id: 2, title: 'Lab Submission Due at 4 PM', read: false },
  { id: 3, title: 'New Login Detected', read: true }
];

const btnStyle = (bg: string): React.CSSProperties => ({
  padding: '6px 10px',
  borderRadius: '6px',
  border: 'none',
  backgroundColor: bg,
  color: '#fff',
  fontSize: '12px',
  fontWeight: 700,
  cursor: 'pointer'
});

export const Mod04_StudentWorkspace: React.FC = () => {
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);
  const [viewing, setViewing] = useState<string>('None');
  const [lastEvent, setLastEvent] = useState<string>('Click a row or a button...');

  // 1. Parent Row Click
  const handleRowClick = (alert: AlertItem) => {
    setViewing(`Viewing alert: ${alert.title}`);
    setLastEvent(`🔔 PARENT clicked -> opened "${alert.title}"`);
  };

  // 2. Child Button: Mark Read (stops bubbling)
  const handleMarkRead = (e: React.MouseEvent<HTMLButtonElement>, id: number) => {
    e.stopPropagation();
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, read: !a.read } : a)));
    setLastEvent('✅ CHILD clicked (stopPropagation) -> toggled Read');
  };

  // 3. Child Button: Dismiss (stops bubbling)
  const handleDismiss = (e: React.MouseEvent<HTMLButtonElement>, id: number) => {
    e.stopPropagation();
    setAlerts((prev) => prev.filter((a) => a.id !== id));
    setLastEvent('🗑️ CHILD clicked (stopPropagation) -> Dismissed alert');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* Status Banner */}
      <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '14px', color: '#1e3a8a' }}>
          <strong>🔔 {viewing}</strong>
        </div>
        <button
          onClick={() => {
            setAlerts(INITIAL_ALERTS);
            setViewing('None');
            setLastEvent('🔄 Reset');
          }}
          style={btnStyle('#2563eb')}
        >
          Reset
        </button>
      </div>

      {/* Alert Rows */}
      {alerts.map((alert) => (
        <div
          key={alert.id}
          onClick={() => handleRowClick(alert)}
          style={{
            padding: '12px',
            borderRadius: '8px',
            border: '1px solid #cbd5e1',
            backgroundColor: alert.read ? '#f8fafc' : '#ffffff',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            cursor: 'pointer'
          }}
        >
          <span style={{ fontSize: '14px', fontWeight: alert.read ? 400 : 700, color: '#0f172a' }}>
            {alert.read ? '⚪' : '🔵'} {alert.title}
          </span>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={(e) => handleMarkRead(e, alert.id)} style={btnStyle('#16a34a')}>
              {alert.read ? 'Unread' : 'Mark Read'}
            </button>
            <button onClick={(e) => handleDismiss(e, alert.id)} style={btnStyle('#dc2626')}>
              Dismiss
            </button>
          </div>
        </div>
      ))}

      {/* Trace Log */}
      <div style={{ padding: '10px 12px', borderRadius: '8px', backgroundColor: '#0f172a', color: '#4ade80', fontFamily: 'Consolas, monospace', fontSize: '12px' }}>
        {lastEvent}
      </div>
    </div>
  );
};
