import React, { useState } from 'react';

// These are the only four states the screen can have.
type Status = 'loading' | 'empty' | 'error' | 'success';

export const Mod05_StudentWorkspace: React.FC = () => {
  const [status, setStatus] = useState<Status>('success');

  const scholarships = [
    { name: 'Merit Scholarship', amount: '₹25,000', date: 'Apply by 30 June' },
    { name: 'Women in Tech Scholarship', amount: '₹40,000', date: 'Apply by 15 July' },
    { name: 'Sports Scholarship', amount: '₹20,000', date: 'Apply by 20 July' }
  ];

  // Retry and Success buttons first show loading, then show success.
  const loadSuccess = () => {
    setStatus('loading');
    setTimeout(() => setStatus('success'), 800);
  };

  const buttonStyle: React.CSSProperties = {
    padding: '8px 12px',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    backgroundColor: '#ffffff',
    color: '#334155',
    fontWeight: 700,
    cursor: 'pointer'
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px', border: '1px solid #cbd5e1', borderRadius: '12px', backgroundColor: '#ffffff' }}>
      <h2 style={{ margin: '0 0 14px', color: '#0f172a' }}>🎓 Scholarship Notice Viewer</h2>

      {/* The four buttons choose one state. Only one screen is displayed below. */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
        <button type="button" onClick={() => setStatus('loading')} style={{ ...buttonStyle, backgroundColor: status === 'loading' ? '#2563eb' : '#ffffff', color: status === 'loading' ? '#ffffff' : '#334155' }}>
          ⏳ Loading
        </button>
        <button type="button" onClick={() => setStatus('empty')} style={{ ...buttonStyle, backgroundColor: status === 'empty' ? '#7c3aed' : '#ffffff', color: status === 'empty' ? '#ffffff' : '#334155' }}>
          📭 Empty
        </button>
        <button type="button" onClick={() => setStatus('error')} style={{ ...buttonStyle, border: '1px solid #fca5a5', backgroundColor: status === 'error' ? '#dc2626' : '#fef2f2', color: status === 'error' ? '#ffffff' : '#b91c1c' }}>
          ❌ Error
        </button>
        <button type="button" onClick={loadSuccess} style={{ ...buttonStyle, border: '1px solid #86efac', backgroundColor: status === 'success' ? '#16a34a' : '#f0fdf4', color: status === 'success' ? '#ffffff' : '#15803d' }}>
          ✅ Success
        </button>
      </div>

      {/* Loading state: show grey placeholder boxes. */}
      {status === 'loading' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
          {[1, 2, 3].map((box) => (
            <div key={box} style={{ minHeight: '120px', padding: '16px', border: '1px solid #e2e8f0', borderRadius: '10px', backgroundColor: '#f8fafc' }}>
              <div style={{ width: '70%', height: '14px', marginBottom: '14px', borderRadius: '4px', backgroundColor: '#cbd5e1' }} />
              <div style={{ width: '90%', height: '12px', marginBottom: '10px', borderRadius: '4px', backgroundColor: '#e2e8f0' }} />
              <div style={{ width: '45%', height: '12px', borderRadius: '4px', backgroundColor: '#e2e8f0' }} />
            </div>
          ))}
        </div>
      )}

      {/* Empty state: no scholarships are available. */}
      {status === 'empty' && (
        <div style={{ padding: '28px', border: '1px dashed #cbd5e1', borderRadius: '10px', backgroundColor: '#f8fafc', textAlign: 'center' }}>
          <div style={{ fontSize: '36px' }}>📭</div>
          <h3 style={{ margin: '8px 0' }}>No Scholarships Available Right Now</h3>
          <p style={{ margin: '0 0 14px', color: '#64748b' }}>Please check again later.</p>
        </div>
      )}

      {/* Error state: red message and a Retry button. */}
      {status === 'error' && (
        <div style={{ padding: '28px', border: '1px solid #fecaca', borderRadius: '10px', backgroundColor: '#fef2f2', textAlign: 'center' }}>
          <div style={{ fontSize: '36px' }}>⚠️</div>
          <h3 style={{ margin: '8px 0', color: '#991b1b' }}>Could Not Load Scholarships</h3>
          <p style={{ margin: '0 0 14px', color: '#7f1d1d' }}>Something went wrong while loading the notices.</p>
          <button
            type="button"
            onClick={loadSuccess}
            style={{ padding: '9px 16px', border: 'none', borderRadius: '8px', backgroundColor: '#dc2626', color: '#ffffff', fontWeight: 700, cursor: 'pointer' }}
          >
            🔄 Retry
          </button>
        </div>
      )}

      {/* Success state: show all scholarship cards. */}
      {status === 'success' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
          {scholarships.map((scholarship) => (
            <article key={scholarship.name} style={{ padding: '16px', border: '1px solid #bbf7d0', borderRadius: '10px', backgroundColor: '#f0fdf4' }}>
              <p style={{ margin: '0 0 6px', color: '#15803d', fontSize: '12px', fontWeight: 800 }}>OPEN</p>
              <h3 style={{ margin: '0 0 8px', color: '#14532d' }}>{scholarship.name}</h3>
              <strong style={{ display: 'block', color: '#16a34a' }}>{scholarship.amount}</strong>
              <p style={{ margin: '8px 0 0', color: '#475569', fontSize: '13px' }}>{scholarship.date}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
