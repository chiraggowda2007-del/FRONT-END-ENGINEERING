import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 03 — NAMMA SJBIT ORANGE METRO (BANGALORE)
// Immutable object & array state + 3x functional updater batching
// ============================================================================

type Direction = 'forward' | 'return';

interface MetroState {
  passengers: number;
  revenue: number;
  stopIndex: number;
  direction: Direction;
}

const STOPS = [
  'Kengeri',
  'SJBIT Main Arch',
  'SJBIT Admin Block',
  'SJBIT ISE Block',
  'SJBIT Cricket Ground'
];
const CAPACITY = 120;
const FARE_PER_STOP = 10;

const btnStyle = (bg: string, disabled = false): React.CSSProperties => ({
  padding: '8px 12px',
  borderRadius: '8px',
  border: bg === '#fff' ? '1px solid #cbd5e1' : 'none',
  backgroundColor: disabled ? '#cbd5e1' : bg,
  color: disabled ? '#64748b' : bg === '#fff' ? '#334155' : '#fff',
  fontWeight: 700,
  fontSize: '12.5px',
  cursor: disabled ? 'not-allowed' : 'pointer'
});

export const Mod03_StudentWorkspace: React.FC = () => {
  const [metro, setMetro] = useState<MetroState>({
    passengers: 12,
    revenue: 240,
    stopIndex: 0,
    direction: 'forward'
  });
  const [destIndex, setDestIndex] = useState(4);
  const [logs, setLogs] = useState<string[]>([
    '🙏 Jai Shree Gurudev! Namma SJBIT Orange Metro ready at Kengeri.'
  ]);

  const currentStop = STOPS[metro.stopIndex];
  const fare = Math.abs(destIndex - metro.stopIndex) * FARE_PER_STOP;
  const full = metro.passengers >= CAPACITY;
  const addLog = (msg: string) => setLogs((prev) => [msg, ...prev.slice(0, 4)]);

  const boardOne = (prev: MetroState): MetroState =>
    prev.passengers >= CAPACITY
      ? prev
      : { ...prev, passengers: prev.passengers + 1, revenue: prev.revenue + fare };

  const handleBoardSingle = () => {
    if (!fare || full) return;
    setMetro(boardOne);
    addLog(`🟠 +1 Boarded (${currentStop} → ${STOPS[destIndex]}) • ₹${fare}`);
  };

  // +3 Batch using 3 functional updaters (prev => ...)
  const handleBoardBatch3 = () => {
    if (!fare || full) return;
    setMetro(boardOne);
    setMetro(boardOne);
    setMetro(boardOne);
    const added = Math.min(3, CAPACITY - metro.passengers);
    addLog(`🔥 +${added} Batch Boarding → ${STOPS[destIndex]} • ₹${added * fare}`);
  };

  const handleExit = () => {
    if (metro.passengers <= 0) return;
    setMetro((prev) =>
      prev.passengers <= 0 ? prev : { ...prev, passengers: prev.passengers - 1 }
    );
    addLog(`🔴 -1 Exited at ${currentStop}`);
  };

  const handleNextStop = () => {
    const atEnd = metro.direction === 'forward' && metro.stopIndex === STOPS.length - 1;
    const atStart = metro.direction === 'return' && metro.stopIndex === 0;
    const nextDir: Direction = atEnd ? 'return' : atStart ? 'forward' : metro.direction;
    const nextIdx = nextDir === 'forward' ? metro.stopIndex + 1 : metro.stopIndex - 1;

    setMetro((prev) => ({ ...prev, stopIndex: nextIdx, direction: nextDir }));
    if (nextIdx === destIndex) setDestIndex(nextDir === 'forward' ? STOPS.length - 1 : 0);
    addLog(
      `${atEnd || atStart ? '🔁 Returning' : '🚉 Arrived'} at ${STOPS[nextIdx]} (${
        metro.passengers
      } on board)`
    );
  };

  const handleSwitchDir = (dir: Direction) => {
    const start = dir === 'forward' ? 0 : STOPS.length - 1;
    setMetro((prev) => ({ ...prev, direction: dir, stopIndex: start }));
    setDestIndex(dir === 'forward' ? STOPS.length - 1 : 0);
    addLog(`🟠 Route: ${dir === 'forward' ? 'Kengeri → Cricket Ground' : 'Cricket Ground → Kengeri'}`);
  };

  const handleReset = () => {
    setMetro({ passengers: 0, revenue: 0, stopIndex: 0, direction: 'forward' });
    setDestIndex(4);
    setLogs(['🙏 Jai Shree Gurudev! Counter reset at Kengeri.']);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', textAlign: 'left' }}>
      {/* Orange Metro Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #c2410c, #f97316)',
          color: '#fff',
          borderRadius: '12px',
          padding: '16px 18px',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '10px'
        }}
      >
        <div>
          <div style={{ fontSize: '12px', fontWeight: 800, color: '#fef3c7' }}>
            🙏 Jai Shree Gurudev! • Namma SJBIT Orange Metro Bangalore
          </div>
          <div style={{ fontSize: '26px', fontWeight: 900, margin: '4px 0' }}>
            🚇 {metro.passengers} / {CAPACITY} Passengers
          </div>
          <div style={{ fontSize: '12.5px' }}>
            Stop: <strong>{currentStop}</strong> (
            {metro.direction === 'forward'
              ? 'Kengeri → Cricket Ground'
              : 'Cricket Ground → Kengeri'}
            )
          </div>
          <div style={{ fontSize: '12px', fontStyle: 'italic', color: '#fef08a', marginTop: '4px' }}>
            “Service to God is Service to Mankind”
          </div>
        </div>
        <div style={{ textAlign: 'right', alignSelf: 'center' }}>
          <div style={{ fontSize: '11px', color: '#ffedd5' }}>Total Fare</div>
          <div style={{ fontSize: '22px', fontWeight: 900, color: '#fef08a' }}>₹{metro.revenue}</div>
        </div>
      </div>

      {/* Route & Destination Picker */}
      <div
        style={{
          backgroundColor: '#fff7ed',
          border: '1px solid #fed7aa',
          borderRadius: '10px',
          padding: '12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
          <strong style={{ fontSize: '12.5px', color: '#9a3412' }}>
            🎫 Destination Stop (From {currentStop} • ₹{FARE_PER_STOP}/stop):
          </strong>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button type="button" onClick={() => handleSwitchDir('forward')} style={btnStyle(metro.direction === 'forward' ? '#ea580c' : '#fff')}>
              Kengeri → Ground
            </button>
            <button type="button" onClick={() => handleSwitchDir('return')} style={btnStyle(metro.direction === 'return' ? '#ea580c' : '#fff')}>
              Ground → Kengeri
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {STOPS.map((stop, idx) => {
            const same = idx === metro.stopIndex;
            const selected = idx === destIndex;
            const price = Math.abs(idx - metro.stopIndex) * FARE_PER_STOP;
            return (
              <button
                key={stop}
                type="button"
                disabled={same}
                onClick={() => setDestIndex(idx)}
                style={btnStyle(selected ? '#ea580c' : '#fff', same)}
              >
                {stop} {same ? '(Here)' : `(₹${price})`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <button type="button" onClick={handleBoardSingle} disabled={!fare || full} style={btnStyle('#ea580c', !fare || full)}>
          +1 Boarding (₹{fare})
        </button>
        <button type="button" onClick={handleBoardBatch3} disabled={!fare || full} style={btnStyle('#c2410c', !fare || full)}>
          +3 Batch x3 (₹{fare * 3})
        </button>
        <button type="button" onClick={handleExit} disabled={metro.passengers <= 0} style={btnStyle('#dc2626', metro.passengers <= 0)}>
          −1 Exit
        </button>
        <button type="button" onClick={handleNextStop} style={btnStyle('#0f766e')}>
          🚉 Next Stop
        </button>
        <button type="button" onClick={handleReset} style={btnStyle('#fff')}>
          🔄 Reset
        </button>
      </div>

      {/* Activity Log */}
      <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
        <strong style={{ fontSize: '12px', color: '#475569' }}>📡 Live Log:</strong>
        {logs.map((entry, i) => (
          <div key={i} style={{ fontSize: '12.5px', backgroundColor: '#fff', padding: '5px 8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
            {entry}
          </div>
        ))}
      </div>
    </div>
  );
};
