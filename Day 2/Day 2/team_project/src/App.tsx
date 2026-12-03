import React, { useState, useEffect } from 'react';

// ============================================================================
// SJBIT CSE (3rd Sem) • DAY 2 — 40-TEAM PAIR CAPSTONE PROJECT
// Check your Team # and assigned project in:
//   SJBIT_Day2_40_Teams_Hackathon_Projects.xlsx
//
// 👥 2-MEMBER TEAM SPLIT (BUILD ALL 10 DAY 2 MODULES INTO ONE APP!):
// • Member 1: Reusable Cards/Badges (Mod 1-2), Immutable useState (Mod 3),
//             stopPropagation on Delete (Mod 4), Filter & Stable Keys (Mod 5).
// • Member 2: useEffect LocalStorage Sync (Mod 6), Controlled Form (Mod 7),
//             .trim() Validation & Errors (Mod 8), Lifted Sibling Stats (Mod 9-10).
// ============================================================================

const TEAM_STORAGE_KEY = 'sjbit_team_00_data'; // <-- Replace 00 with your Team #!

export const App: React.FC = () => {
  // Example Lifted State with Lazy LocalStorage Load (Customize for your project!)
  const [items, setItems] = useState<Array<{ id: string; title: string }>>(() => {
    try {
      const saved = localStorage.getItem(TEAM_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  return (
    <div style={{ minHeight: '100vh', padding: '24px 32px', boxSizing: 'border-box' }}>
      <div style={{ backgroundColor: '#0f172a', color: '#fff', padding: '18px 24px', borderRadius: '14px', marginBottom: '20px' }}>
        <span style={{ backgroundColor: '#2563eb', fontSize: '11px', fontWeight: 800, padding: '3px 10px', borderRadius: '6px' }}>
          DAY 2 TEAM PROJECT
        </span>
        <h1 style={{ margin: '8px 0 4px 0', fontSize: '22px' }}>
          Team XX: Replace With Your Project Title
        </h1>
        <div style={{ fontSize: '13px', color: '#94a3b8' }}>
          Edit <code>src/App.tsx</code> in VS Code and press <code>Ctrl + S</code> to build your team app!
        </div>
      </div>

      {/* Replace this starter box with your team's components, form, filters & stats! */}
      <div style={{ backgroundColor: '#ffffff', border: '2px dashed #94a3b8', borderRadius: '14px', padding: '32px', textAlign: 'center', color: '#475569' }}>
        <strong>Ready to Build!</strong> Open <code>SJBIT_Day2_40_Teams_Hackathon_Projects.xlsx</code> to see your Team's project, then start coding in <code>src/App.tsx</code>.
        <div style={{ marginTop: '8px', fontSize: '12.5px', color: '#64748b' }}>
          Saved items in LocalStorage: {items.length} (Add items &amp; press F5 to verify!)
        </div>
      </div>
    </div>
  );
};
