import React, { useState } from 'react';

// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 08: Git Version Control: Branching, Pull Requests & GitHub
// Extends Modules 1-7: Full Git commit history tracking our Student Portal!
// ============================================================================

export interface GitCommit {
  hash: string;
  type: 'feat' | 'fix' | 'docs' | 'refactor' | 'test' | 'chore';
  scope?: string;
  message: string;
  author: string;
  timestamp: string;
  branch: string;
}

export const initialCommits: GitCommit[] = [
  { hash: 'a1b2c3d', type: 'feat', scope: 'tracker', message: 'implement student attendance tracker (Mod 01)', author: 'Aditya Rao', timestamp: '09:30 AM', branch: 'main' },
  { hash: 'e4f5g6h', type: 'feat', scope: 'directory', message: 'add immutable student roster & filters (Mod 02)', author: 'Bhavana S', timestamp: '10:45 AM', branch: 'main' },
  { hash: 'i7j8k9l', type: 'feat', scope: 'async', message: 'connect cloud REST APIs with error boundaries (Mod 03)', author: 'Chetan K', timestamp: '11:20 AM', branch: 'main' },
  { hash: 'm0n1o2p', type: 'feat', scope: 'types', message: 'enforce strict TypeScript structural contracts (Mod 04)', author: 'Divya P', timestamp: '01:15 PM', branch: 'main' },
  { hash: 'q3r4s5t', type: 'feat', scope: 'generics', message: 'implement GenericRepository<T> & pagination (Mod 05)', author: 'Eshan G', timestamp: '02:30 PM', branch: 'main' },
  { hash: 'u6v7w8x', type: 'chore', scope: 'tooling', message: 'lock package.json dependencies and SemVer (Mod 06)', author: 'Aditya Rao', timestamp: '03:10 PM', branch: 'main' },
  { hash: 'y9z0a1b', type: 'chore', scope: 'vite', message: 'configure lightning HMR & path aliases (Mod 07)', author: 'ParvaM Trainer', timestamp: '04:00 PM', branch: 'main' }
];

export const GitWorkflowSimulator: React.FC = () => {
  const [commits, setCommits] = useState<GitCommit[]>(initialCommits);
  const [activeBranch, setActiveBranch] = useState<string>('main');
  const [activeTab, setActiveTab] = useState<'log' | 'commit' | 'pr'>('log');

  // New commit builder state
  const [newType, setNewType] = useState<GitCommit['type']>('feat');
  const [newScope, setNewScope] = useState<string>('portal');
  const [newMessage, setNewMessage] = useState<string>('add export attendance to CSV');
  const [terminalLog, setTerminalLog] = useState<string>('Git Engine: On branch main. Working tree clean.');

  // Handle creating a new commit
  const handleCreateCommit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const newHash = Math.random().toString(16).substring(2, 9);
    const newCommit: GitCommit = {
      hash: newHash,
      type: newType,
      scope: newScope.trim(),
      message: newMessage.trim(),
      author: 'Student Engineer',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      branch: activeBranch
    };

    setCommits(prev => [newCommit, ...prev]);
    setTerminalLog(`$ git commit -m "${newType}(${newScope}): ${newMessage}"\n[${activeBranch} ${newHash}] ${newType}(${newScope}): ${newMessage}\n 1 file changed, 24 insertions(+)`);
    setNewMessage('');
  };

  // Filter commits by branch or all
  const filteredCommits = activeBranch === 'all'
    ? commits
    : commits.filter(c => c.branch === activeBranch || c.branch === 'main');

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
            Module 08 Production Tooling
          </span>
          <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: '2px 0 0 0' }}>
            Git History &amp; Conventional Commit Studio
          </h3>
        </div>
        <span style={{ fontSize: '12px', fontWeight: 700, backgroundColor: '#eff6ff', color: '#1d4ed8', padding: '4px 10px', borderRadius: '6px' }}>
          Branch: {activeBranch}
        </span>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <button
          onClick={() => setActiveTab('log')}
          style={{
            padding: '6px 14px',
            borderRadius: '6px',
            border: activeTab === 'log' ? '2px solid #2563eb' : '1px solid #cbd5e1',
            backgroundColor: activeTab === 'log' ? '#eff6ff' : '#ffffff',
            color: activeTab === 'log' ? '#1d4ed8' : '#475569',
            fontWeight: 700,
            fontSize: '12.5px',
            cursor: 'pointer'
          }}
        >
          📜 Git Log ({commits.length} Commits)
        </button>
        <button
          onClick={() => setActiveTab('commit')}
          style={{
            padding: '6px 14px',
            borderRadius: '6px',
            border: activeTab === 'commit' ? '2px solid #2563eb' : '1px solid #cbd5e1',
            backgroundColor: activeTab === 'commit' ? '#eff6ff' : '#ffffff',
            color: activeTab === 'commit' ? '#1d4ed8' : '#475569',
            fontWeight: 700,
            fontSize: '12.5px',
            cursor: 'pointer'
          }}
        >
          ✍️ Create Conventional Commit
        </button>
        <button
          onClick={() => setActiveTab('pr')}
          style={{
            padding: '6px 14px',
            borderRadius: '6px',
            border: activeTab === 'pr' ? '2px solid #2563eb' : '1px solid #cbd5e1',
            backgroundColor: activeTab === 'pr' ? '#eff6ff' : '#ffffff',
            color: activeTab === 'pr' ? '#1d4ed8' : '#475569',
            fontWeight: 700,
            fontSize: '12.5px',
            cursor: 'pointer'
          }}
        >
          🔀 Pull Request Simulator
        </button>
      </div>

      {/* Tab 1: Git Log */}
      {activeTab === 'log' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {/* Branch Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#64748b' }}>Active Branch:</span>
            {['main', 'feature/student-api', 'all'].map(b => (
              <button
                key={b}
                onClick={() => setActiveBranch(b)}
                style={{
                  padding: '4px 10px',
                  borderRadius: '6px',
                  border: activeBranch === b ? '2px solid #2563eb' : '1px solid #cbd5e1',
                  backgroundColor: activeBranch === b ? '#eff6ff' : '#ffffff',
                  color: activeBranch === b ? '#1d4ed8' : '#475569',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {b === 'all' ? 'All Branches' : b}
              </button>
            ))}
          </div>

          {/* Commits List */}
          <div style={{ maxHeight: '280px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px', paddingRight: '4px' }}>
            {filteredCommits.map(c => (
              <div
                key={c.hash}
                style={{
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  backgroundColor: '#f8fafc',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '12.5px'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                    <code style={{ color: '#f97316', fontWeight: 800 }}>{c.hash}</code>
                    <span style={{
                      fontWeight: 700,
                      color: c.type === 'feat' ? '#2563eb' : c.type === 'fix' ? '#dc2626' : '#7c3aed',
                      backgroundColor: c.type === 'feat' ? '#eff6ff' : c.type === 'fix' ? '#fee2e2' : '#f5f3ff',
                      padding: '2px 6px',
                      borderRadius: '4px',
                      fontSize: '11px'
                    }}>
                      {c.type}{c.scope ? `(${c.scope})` : ''}
                    </span>
                    <strong style={{ color: '#0f172a' }}>{c.message}</strong>
                  </div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>
                    Author: {c.author} &bull; {c.timestamp} &bull; Branch: <span style={{ color: '#059669', fontWeight: 700 }}>{c.branch}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Create Conventional Commit */}
      {activeTab === 'commit' && (
        <form onSubmit={handleCreateCommit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
            <div>
              <label style={{ fontSize: '11.5px', fontWeight: 700, color: '#64748b', display: 'block', marginBottom: '4px' }}>
                Type:
              </label>
              <select
                value={newType}
                onChange={e => setNewType(e.target.value as GitCommit['type'])}
                style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '12.5px' }}
              >
                <option value="feat">feat (New feature)</option>
                <option value="fix">fix (Bug fix)</option>
                <option value="refactor">refactor (Code polish)</option>
                <option value="docs">docs (Documentation)</option>
                <option value="chore">chore (Maintenance / dependencies)</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '11.5px', fontWeight: 700, color: '#64748b', display: 'block', marginBottom: '4px' }}>
                Scope:
              </label>
              <input
                type="text"
                value={newScope}
                onChange={e => setNewScope(e.target.value)}
                placeholder="e.g. attendance, auth, api"
                style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '12.5px', boxSizing: 'border-box' }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '11.5px', fontWeight: 700, color: '#64748b', display: 'block', marginBottom: '4px' }}>
              Message:
            </label>
            <input
              type="text"
              value={newMessage}
              onChange={e => setNewMessage(e.target.value)}
              placeholder="e.g. export student records to CSV file"
              style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '12.5px', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: '#64748b' }}>
              Preview: <code style={{ color: '#2563eb', fontWeight: 700 }}>{newType}({newScope}): {newMessage}</code>
            </span>
            <button
              type="submit"
              style={{ padding: '8px 16px', borderRadius: '6px', border: 'none', backgroundColor: '#2563eb', color: '#ffffff', fontSize: '12.5px', fontWeight: 700, cursor: 'pointer' }}
            >
              + Commit to Git Log
            </button>
          </div>
        </form>
      )}

      {/* Tab 3: Pull Request Simulator */}
      {activeTab === 'pr' && (
        <div style={{ backgroundColor: '#f8fafc', padding: '16px', borderRadius: '10px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', fontWeight: 800, color: '#2563eb' }}>
              Pull Request #42: feature/student-api &rarr; main
            </span>
            <span style={{ fontSize: '11px', fontWeight: 800, backgroundColor: '#ecfdf5', color: '#065f46', padding: '3px 8px', borderRadius: '4px' }}>
              Ready to Merge
            </span>
          </div>

          <p style={{ fontSize: '13px', color: '#475569', margin: 0 }}>
            Automated CI status checks on GitHub verify code before permitting merge to main:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px' }}>
            <div style={{ color: '#059669', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>✓</span> <strong>tsc (TypeScript Compilation)</strong> &bull; Zero type errors detected.
            </div>
            <div style={{ color: '#059669', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>✓</span> <strong>vite build (Production Minification)</strong> &bull; 52 modules transformed in 4.2s.
            </div>
            <div style={{ color: '#059669', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>✓</span> <strong>Code Review</strong> &bull; Approved by Lead Corporate Trainer (ParvaM).
            </div>
          </div>
        </div>
      )}

      {/* Terminal Output */}
      <div style={{
        marginTop: '16px',
        padding: '10px 14px',
        borderRadius: '8px',
        backgroundColor: '#0f172a',
        color: '#38bdf8',
        fontSize: '12px',
        fontFamily: 'monospace',
        whiteSpace: 'pre-wrap'
      }}>
        {terminalLog}
      </div>
    </div>
  );
};
