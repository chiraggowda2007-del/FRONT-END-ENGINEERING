import React, { useState } from 'react';

// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 01: Modern Web Architecture & Component-Based Paradigms
// Component: StudentAttendanceTracker (Single Page Application Demo)
// ============================================================================

export function StudentAttendanceTracker() {
  // 1. Reactive state variables stored in browser memory (zero full-page reload)
  const [attendance, setAttendance] = useState(1);
  const [status, setStatus] = useState('Present & Verified');
  const [lastActionTime, setLastActionTime] = useState<string | null>(null);

  // 2. Click handler that dispatches state delta to Virtual DOM
  const handleMarkPresent = () => {
    setAttendance(prev => prev + 1);
    setStatus('Present & Verified');
    setLastActionTime(new Date().toLocaleTimeString());
  };

  const handleToggleFlag = () => {
    setStatus(prev => prev.includes('Verified') ? 'Late Arrival (Flagged)' : 'Present & Verified');
    setLastActionTime(new Date().toLocaleTimeString());
  };

  const handleReset = () => {
    setAttendance(1);
    setStatus('Present & Verified');
    setLastActionTime(new Date().toLocaleTimeString());
  };

  // 3. JSX layout with built-in styling for instant VS Code preview
  return (
    <div style={{
      width: '100%',
      boxSizing: 'border-box',
      padding: '28px',
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      border: '1px solid #cbd5e1',
      boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)',
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Header Banner */}
      <div style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '14px', marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
          <span style={{
            fontSize: '11px',
            fontWeight: 800,
            textTransform: 'uppercase',
            color: '#ea580c',
            backgroundColor: '#fff7ed',
            padding: '3px 8px',
            borderRadius: '6px',
            letterSpacing: '0.05em'
          }}>
            DAY 1 &bull; MODULE 01 PRACTICE
          </span>
          <span style={{ fontSize: '11px', color: '#16a34a', fontWeight: 700 }}>
            ● React SPA Live
          </span>
        </div>
        <h3 style={{ margin: '4px 0 2px 0', fontSize: '19px', fontWeight: 800, color: '#0f172a' }}>
          SJBIT Engineering Portal
        </h3>
        <p style={{ margin: 0, fontSize: '12.5px', color: '#64748b' }}>
          Department of Computer Science &bull; 3rd Sem B.E.
        </p>
      </div>

      {/* Student Details */}
      <div style={{ backgroundColor: '#f8fafc', padding: '12px 16px', borderRadius: '10px', marginBottom: '16px', border: '1px solid #e2e8f0' }}>
        <div style={{ fontSize: '13px', color: '#334155' }}>
          Student: <strong style={{ color: '#0f172a' }}>Aditya Rao</strong>
        </div>
        <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>
          USN: <strong>1JB22CS045</strong> &bull; Section A &bull; Batch 2026
        </div>
      </div>

      {/* Reactive State Counter Box */}
      <div style={{
        backgroundColor: '#fff7ed',
        border: '1px solid #fed7aa',
        borderRadius: '12px',
        padding: '18px',
        marginBottom: '18px',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '11px', color: '#ea580c', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          ATTENDANCE RECORDED (STATE HOOK)
        </div>
        <div style={{ fontSize: '36px', fontWeight: 900, color: '#f69322', margin: '6px 0' }}>
          {attendance}
        </div>
        <div style={{ fontSize: '12px', color: '#475569', fontWeight: 600 }}>
          Class Sessions Logged
        </div>
        <div style={{
          marginTop: '10px',
          display: 'inline-block',
          fontSize: '12px',
          fontWeight: 700,
          color: status.includes('Verified') ? '#166534' : '#991b1b',
          backgroundColor: status.includes('Verified') ? '#dcfce7' : '#fee2e2',
          padding: '3px 10px',
          borderRadius: '12px'
        }}>
          Status: {status}
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <button
          onClick={handleMarkPresent}
          style={{
            flex: 2,
            backgroundColor: '#f69322',
            color: '#ffffff',
            border: 'none',
            padding: '12px 16px',
            borderRadius: '10px',
            fontWeight: 800,
            fontSize: '13.5px',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(246, 147, 34, 0.35)',
            transition: 'transform 0.1s ease'
          }}
        >
          + Mark Present (+1)
        </button>

        <button
          onClick={handleToggleFlag}
          style={{
            flex: 1,
            backgroundColor: '#ffffff',
            color: '#334155',
            border: '1px solid #cbd5e1',
            padding: '12px 14px',
            borderRadius: '10px',
            fontWeight: 700,
            fontSize: '12px',
            cursor: 'pointer'
          }}
        >
          Toggle Flag
        </button>

        <button
          onClick={handleReset}
          style={{
            backgroundColor: '#f1f5f9',
            color: '#64748b',
            border: 'none',
            padding: '12px 14px',
            borderRadius: '10px',
            fontWeight: 700,
            fontSize: '12px',
            cursor: 'pointer'
          }}
          title="Reset Counter"
        >
          ↺
        </button>
      </div>

      {/* Explanation Footnote */}
      <div style={{
        backgroundColor: '#f0fdf4',
        border: '1px solid #bbf7d0',
        borderRadius: '8px',
        padding: '10px 12px',
        fontSize: '12px',
        color: '#166534',
        lineHeight: '1.4'
      }}>
        💡 <strong>Virtual DOM in Action:</strong> When you click the button, only the attendance number updates in browser memory. Zero full-page reload!
        {lastActionTime && (
          <div style={{ fontSize: '11px', color: '#15803d', marginTop: '4px', fontFamily: 'monospace' }}>
            Last dispatched at: {lastActionTime}
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentAttendanceTracker;
