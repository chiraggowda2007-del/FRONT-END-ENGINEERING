import React, { useState } from 'react';

// Allowed names for the three child screens.
type ActiveTab = 'index' | 'books' | 'members';

// Reusable layout: the sidebar and top bar stay fixed.
const AdminLayout: React.FC<{
  activeTab: ActiveTab;
  onSelect: (tab: ActiveTab) => void;
  children: React.ReactNode;
}> = ({ activeTab, onSelect, children }) => {
  const urlMap: Record<ActiveTab, string> = {
    index: '/admin',
    books: '/admin/books',
    members: '/admin/members'
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', border: '1px solid #cbd5e1', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#ffffff' }}>
      {/* Top bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', padding: '11px 14px', backgroundColor: '#0f172a', color: '#ffffff' }}>
        <strong>📚 Library Admin</strong>
        <span style={{ padding: '6px 10px', borderRadius: '7px', backgroundColor: '#1e293b', color: '#38bdf8', fontFamily: 'Consolas, monospace', fontSize: '13px' }}>
          library.app<strong style={{ color: '#fde047' }}>{urlMap[activeTab]}</strong>
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr', minHeight: '320px' }}>
        {/* Left sidebar */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '14px', borderRight: '1px solid #cbd5e1', backgroundColor: '#f8fafc' }}>
          {([
            { id: 'index', label: '🏠 Overview' },
            { id: 'books', label: '📖 Books' },
            { id: 'members', label: '👥 Members' }
          ] as const).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              style={{
                padding: '10px',
                border: activeTab === item.id ? '2px solid #2563eb' : '1px solid #e2e8f0',
                borderRadius: '8px',
                backgroundColor: activeTab === item.id ? '#2563eb' : '#ffffff',
                color: activeTab === item.id ? '#ffffff' : '#334155',
                textAlign: 'left',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              {item.label}
            </button>
          ))}
        </aside>

        {/* Right side: children acts like an Outlet slot. */}
        <main style={{ padding: '20px', backgroundColor: '#ffffff' }}>
          {children}
        </main>
      </div>
    </div>
  );
};

// ============================================================================
// DAY 3 • MODULE 03 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod03_StudentWorkspace.tsx
//
// YOUR GOAL:
// Build a "Library Admin Frame" where the Left Sidebar stays fixed and ONLY
// the right-side <Outlet /> area changes!
//
// FOLLOW THESE 4 STEPS:
// 1. Create a reusable <AdminLayout> component that accepts:
//    - activeTab ('index' | 'books' | 'members')
//    - onSelect function
//    - children (this acts as your <Outlet /> slot!)
//
// 2. Inside <AdminLayout>, render:
//    - A Top Bar showing the current URL (`/admin`, `/admin/books`, `/admin/members`)
//    - A Left Sidebar with 3 buttons (Overview, Books, Members)
//    - A Right Content Box that renders {children}
//
// 3. In Mod03_StudentWorkspace, keep `activeTab` in useState('index') and wrap
//    your 3 child screens inside <AdminLayout>...</AdminLayout>.
//
// 4. Test clicking the Sidebar buttons: the Sidebar stays in place while the
//    inner screen swaps!
// ============================================================================

export const Mod03_StudentWorkspace: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('index');

  return (
    <AdminLayout activeTab={activeTab} onSelect={setActiveTab}>
      {activeTab === 'index' && <div>Overview Content</div>}
      {activeTab === 'books' && <div>Books Content</div>}
      {activeTab === 'members' && <div>Members Content</div>}
    </AdminLayout>
  );
};
