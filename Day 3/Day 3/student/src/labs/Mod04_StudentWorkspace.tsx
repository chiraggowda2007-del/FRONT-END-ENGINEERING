import React, { useEffect, useState } from 'react';

// ============================================================================
// DAY 3 • MODULE 04 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod04_StudentWorkspace.tsx
// ============================================================================

export const Mod04_StudentWorkspace: React.FC = () => {
  // One object in this array represents one bus.
  const [buses, setBuses] = useState<
    { id: number; route: string; status: string }[]
  >([]);

  // Loading controls the loading message and disabled buttons.
  const [loading, setLoading] = useState<boolean>(false);

  // Error stores the failure message shown on the screen.
  const [error, setError] = useState<string>('');

  // Simulated fetch function. It waits 500ms before returning or throwing.
  const fetchBuses = async (shouldFail: boolean = false) => {
    setLoading(true);
    setError('');

    try {
      // Wait for 500 milliseconds to simulate server delay.
      await new Promise((resolve) => setTimeout(resolve, 500));

      if (shouldFail) {
        throw new Error('Server offline');
      }

      const busData = [
        { id: 1, route: 'Majestic → Campus', status: 'On Time' },
        { id: 2, route: 'Electronic City → Campus', status: 'Delayed 10 min' },
        { id: 3, route: 'Whitefield → Campus', status: 'Arriving Soon' }
      ];

      setBuses(busData);
    } catch (err) {
      // This runs when shouldFail is true or another error occurs.
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Something went wrong');
      }

      setBuses([]);
    } finally {
      // This always runs after success or failure.
      setLoading(false);
    }
  };

  // Run one successful fetch when the component first loads.
  useEffect(() => {
    fetchBuses(false);
  }, []);

  return (
    <div style={{
      maxWidth: '800px',
      margin: '0 auto',
      padding: '20px',
      border: '1px solid #cbd5e1',
      borderRadius: '12px',
      backgroundColor: '#ffffff'
    }}>
      <h2 style={{ margin: '0 0 6px', color: '#0f172a' }}>🚌 College Bus Status</h2>
      <p style={{ margin: '0 0 16px', color: '#64748b' }}>
        Loading bus information using async, await, try, catch, and finally.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
        <button
          type="button"
          onClick={() => fetchBuses(false)}
          disabled={loading}
          style={{
            padding: '9px 14px',
            border: 'none',
            borderRadius: '8px',
            backgroundColor: '#2563eb',
            color: '#ffffff',
            fontWeight: 700,
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          🔄 Refresh Buses
        </button>

        <button
          type="button"
          onClick={() => fetchBuses(true)}
          disabled={loading}
          style={{
            padding: '9px 14px',
            border: '1px solid #fca5a5',
            borderRadius: '8px',
            backgroundColor: '#fef2f2',
            color: '#b91c1c',
            fontWeight: 700,
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          💥 Test Error (500)
        </button>
      </div>

      {/* Loading, error, and success states are shown one at a time. */}
      {loading ? (
        <div style={{
          padding: '18px',
          borderRadius: '10px',
          backgroundColor: '#eff6ff',
          color: '#2563eb',
          fontWeight: 700
        }}>
          ⏳ Loading bus status...
        </div>
      ) : error ? (
        <div style={{
          padding: '18px',
          border: '1px solid #fecaca',
          borderRadius: '10px',
          backgroundColor: '#fef2f2',
          color: '#b91c1c',
          fontWeight: 700
        }}>
          ❌ {error}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
          {buses.map((bus) => (
            <article
              key={bus.id}
              style={{
                padding: '16px',
                border: '1px solid #cbd5e1',
                borderRadius: '10px',
                backgroundColor: '#f8fafc'
              }}
            >
              <strong style={{ display: 'block', color: '#0f172a', marginBottom: '6px' }}>
                Bus {bus.id}
              </strong>
              <p style={{ margin: '0 0 8px', color: '#475569', fontSize: '13px' }}>
                {bus.route}
              </p>
              <span style={{
                padding: '4px 8px',
                borderRadius: '999px',
                backgroundColor: '#dcfce7',
                color: '#166534',
                fontSize: '12px',
                fontWeight: 700
              }}>
                🟢 {bus.status}
              </span>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
