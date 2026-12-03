import React, { useState } from 'react';

// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 07: Vite Tooling & Lightning Hot Module Replacement (HMR)
// Extends Modules 1-6: Real-time HMR engine serving our Student Portals!
// ============================================================================

export interface ViteConfigSimulation {
  plugins: string[];
  server: {
    port: number;
    open: boolean;
    cors: boolean;
  };
  resolve: {
    alias: Record<string, string>;
  };
}

export const defaultViteConfig: ViteConfigSimulation = {
  plugins: ['@vitejs/plugin-react'],
  server: {
    port: 5171,
    open: true,
    cors: true
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  }
};

export const ViteHmrDashboard: React.FC = () => {
  const [config, setConfig] = useState<ViteConfigSimulation>(defaultViteConfig);
  const [activeTab, setActiveTab] = useState<'hmr' | 'config' | 'telemetry'>('hmr');

  // Student State inside the Component (Linking Modules 1-6)
  const [studentName, setStudentName] = useState<string>('Aditya Rao (Anchor Student)');
  const [attendanceCount, setAttendanceCount] = useState<number>(5);
  const [selectedDept, setSelectedDept] = useState<string>('CSE');
  const [cardAccent, setCardAccent] = useState<'orange' | 'blue' | 'purple'>('orange');

  // HMR Telemetry Log
  const [telemetryLogs, setTelemetryLogs] = useState<string[]>([
    '[vite] connected.',
    '[vite] dev server listening on port 5171',
    '[vite] native ESM transform ready.'
  ]);

  // Simulate an HMR Update vs Full Page Reload
  const handleTriggerHmrUpdate = (newAccent: 'orange' | 'blue' | 'purple') => {
    setCardAccent(newAccent);
    const time = new Date().toLocaleTimeString();
    const latency = Math.floor(15 + Math.random() * 15);
    setTelemetryLogs(prev => [
      `[vite ${time}] hot updated: /src/StudentTracker.tsx in ${latency}ms (React Fast Refresh preserved state: count=${attendanceCount})`,
      ...prev.slice(0, 5)
    ]);
  };

  const handleTriggerColdReload = () => {
    // Wipes state
    setStudentName('');
    setAttendanceCount(0);
    setSelectedDept('CSE');
    const time = new Date().toLocaleTimeString();
    setTelemetryLogs(prev => [
      `[legacy-bundler ${time}] ⚠️ Full Page Reload: Server re-bundled. Component state wiped (Latency: 2,400ms)!`,
      ...prev.slice(0, 5)
    ]);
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
            Module 07 Production Tooling
          </span>
          <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: '2px 0 0 0' }}>
            Vite 5.x HMR &amp; Config Studio
          </h3>
        </div>
        <span style={{ fontSize: '12px', fontWeight: 700, backgroundColor: '#eff6ff', color: '#1d4ed8', padding: '4px 10px', borderRadius: '6px' }}>
          Port: {config.server.port} (Vite Active)
        </span>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <button
          onClick={() => setActiveTab('hmr')}
          style={{
            padding: '6px 14px',
            borderRadius: '6px',
            border: activeTab === 'hmr' ? '2px solid #2563eb' : '1px solid #cbd5e1',
            backgroundColor: activeTab === 'hmr' ? '#eff6ff' : '#ffffff',
            color: activeTab === 'hmr' ? '#1d4ed8' : '#475569',
            fontWeight: 700,
            fontSize: '12.5px',
            cursor: 'pointer'
          }}
        >
          ⚡ Live HMR Sandbox
        </button>
        <button
          onClick={() => setActiveTab('config')}
          style={{
            padding: '6px 14px',
            borderRadius: '6px',
            border: activeTab === 'config' ? '2px solid #2563eb' : '1px solid #cbd5e1',
            backgroundColor: activeTab === 'config' ? '#eff6ff' : '#ffffff',
            color: activeTab === 'config' ? '#1d4ed8' : '#475569',
            fontWeight: 700,
            fontSize: '12.5px',
            cursor: 'pointer'
          }}
        >
          ⚙️ vite.config.ts Inspector
        </button>
        <button
          onClick={() => setActiveTab('telemetry')}
          style={{
            padding: '6px 14px',
            borderRadius: '6px',
            border: activeTab === 'telemetry' ? '2px solid #2563eb' : '1px solid #cbd5e1',
            backgroundColor: activeTab === 'telemetry' ? '#eff6ff' : '#ffffff',
            color: activeTab === 'telemetry' ? '#1d4ed8' : '#475569',
            fontWeight: 700,
            fontSize: '12.5px',
            cursor: 'pointer'
          }}
        >
          📡 WebSocket Stream
        </button>
      </div>

      {/* Tab 1: Live HMR Sandbox */}
      {activeTab === 'hmr' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Controls */}
          <div style={{ backgroundColor: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>
              Simulate File Edit with Instant HMR:
            </span>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                onClick={() => handleTriggerHmrUpdate('orange')}
                style={{ padding: '6px 12px', borderRadius: '6px', border: 'none', backgroundColor: '#f97316', color: '#ffffff', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
              >
                HMR: Orange Theme
              </button>
              <button
                onClick={() => handleTriggerHmrUpdate('blue')}
                style={{ padding: '6px 12px', borderRadius: '6px', border: 'none', backgroundColor: '#2563eb', color: '#ffffff', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
              >
                HMR: Blue Theme
              </button>
              <button
                onClick={() => handleTriggerHmrUpdate('purple')}
                style={{ padding: '6px 12px', borderRadius: '6px', border: 'none', backgroundColor: '#9333ea', color: '#ffffff', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
              >
                HMR: Purple Theme
              </button>
              <button
                onClick={handleTriggerColdReload}
                style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #f87171', backgroundColor: '#fee2e2', color: '#dc2626', fontSize: '12px', fontWeight: 700, cursor: 'pointer', marginLeft: 'auto' }}
              >
                ⚠️ Test Cold Reload (Wipes State)
              </button>
            </div>
          </div>

          {/* Student Component Rendering under HMR */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            border: `2px solid ${cardAccent === 'orange' ? '#f97316' : cardAccent === 'blue' ? '#2563eb' : '#9333ea'}`,
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{
                fontSize: '11px',
                fontWeight: 800,
                color: cardAccent === 'orange' ? '#ea580c' : cardAccent === 'blue' ? '#1d4ed8' : '#7e22ce',
                backgroundColor: cardAccent === 'orange' ? '#fff7ed' : cardAccent === 'blue' ? '#eff6ff' : '#faf5ff',
                padding: '3px 8px',
                borderRadius: '4px'
              }}>
                HMR Reactive Component
              </span>
              <span style={{ fontSize: '12px', color: '#64748b' }}>
                USN: <strong>1JB22CS045</strong>
              </span>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text"
                value={studentName}
                onChange={e => setStudentName(e.target.value)}
                placeholder="Student Name (Typing preserved by HMR)"
                style={{ flex: 1, padding: '7px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '13px' }}
              />
              <select
                value={selectedDept}
                onChange={e => setSelectedDept(e.target.value)}
                style={{ padding: '7px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '13px' }}
              >
                <option value="CSE">CSE</option>
                <option value="ISE">ISE</option>
                <option value="ECE">ECE</option>
              </select>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '8px', borderTop: '1px solid #f1f5f9' }}>
              <span style={{ fontSize: '13px', color: '#475569' }}>
                Attendance Count: <strong style={{ fontSize: '16px', color: '#0f172a' }}>{attendanceCount}</strong>
              </span>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  onClick={() => setAttendanceCount(c => c + 1)}
                  style={{ padding: '4px 10px', borderRadius: '6px', border: 'none', backgroundColor: '#059669', color: '#ffffff', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
                >
                  + Add Count
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: vite.config.ts Inspector */}
      {activeTab === 'config' && (
        <div style={{ backgroundColor: '#0f172a', color: '#f8fafc', padding: '16px', borderRadius: '10px', fontFamily: 'monospace', fontSize: '13px', lineHeight: '1.6' }}>
          <div style={{ color: '#94a3b8' }}>// vite.config.ts - Production Configuration</div>
          <div><span style={{ color: '#f43f5e' }}>import</span> {'{'} defineConfig {'}'} <span style={{ color: '#f43f5e' }}>from</span> <span style={{ color: '#a3e635' }}>'vite'</span>;</div>
          <div><span style={{ color: '#f43f5e' }}>import</span> react <span style={{ color: '#f43f5e' }}>from</span> <span style={{ color: '#a3e635' }}>'@vitejs/plugin-react'</span>;</div>
          <br />
          <div><span style={{ color: '#f43f5e' }}>export default</span> defineConfig({'{'}</div>
          <div style={{ paddingLeft: '18px' }}>plugins: [react()],</div>
          <div style={{ paddingLeft: '18px' }}>server: {'{'}</div>
          <div style={{ paddingLeft: '36px' }}>port: <span style={{ color: '#f59e0b' }}>{config.server.port}</span>,</div>
          <div style={{ paddingLeft: '36px' }}>open: <span style={{ color: '#38bdf8' }}>true</span>,</div>
          <div style={{ paddingLeft: '36px' }}>cors: <span style={{ color: '#38bdf8' }}>true</span></div>
          <div style={{ paddingLeft: '18px' }}>{'}'},</div>
          <div style={{ paddingLeft: '18px' }}>resolve: {'{'}</div>
          <div style={{ paddingLeft: '36px' }}>alias: {'{'} <span style={{ color: '#a3e635' }}>'@'</span>: <span style={{ color: '#a3e635' }}>'/src'</span> {'}'}</div>
          <div style={{ paddingLeft: '18px' }}>{'}'}</div>
          <div>{'}'});</div>
        </div>
      )}

      {/* Tab 3: WebSocket Stream */}
      {activeTab === 'telemetry' && (
        <div style={{ backgroundColor: '#0f172a', color: '#38bdf8', padding: '16px', borderRadius: '10px', fontFamily: 'monospace', fontSize: '12.5px', lineHeight: '1.6', minHeight: '140px' }}>
          <div style={{ color: '#94a3b8', borderBottom: '1px solid #334155', paddingBottom: '6px', marginBottom: '8px' }}>
            // WebSocket Stream (ws://localhost:5171)
          </div>
          {telemetryLogs.map((log, idx) => (
            <div key={idx} style={{ color: log.includes('⚠️') ? '#f87171' : log.includes('hot updated') ? '#4ade80' : '#38bdf8' }}>
              {log}
            </div>
          ))}
        </div>
      )}

      {/* Footer Info */}
      <div style={{
        marginTop: '14px',
        padding: '10px 14px',
        borderRadius: '8px',
        backgroundColor: '#0f172a',
        color: '#94a3b8',
        fontSize: '12px',
        fontFamily: 'monospace'
      }}>
        Latest Event: <span style={{ color: '#4ade80' }}>{telemetryLogs[0]}</span>
      </div>
    </div>
  );
};
