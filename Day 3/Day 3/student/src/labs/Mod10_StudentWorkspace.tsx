import React, { useCallback, useEffect, useState } from 'react';

// ============================================================================
// DAY 3 • MODULE 10 CAPSTONE TASK
// A simple Food / Movie Explorer combining the skills from Modules 1–9.
// ============================================================================

type ItemCategory = 'Food' | 'Movie';
type Status = 'loading' | 'error' | 'success';

type ExplorerItem = {
  id: number;
  name: string;
  category: ItemCategory;
  badge: string;
  description: string;
};

export const Mod10_StudentWorkspace: React.FC = () => {
  const items: ExplorerItem[] = [
    { id: 1, name: 'Pizza Treat', category: 'Food', badge: 'Popular', description: 'Cheesy pizza served hot with fresh toppings.' },
    { id: 2, name: 'Midnight Horizon', category: 'Movie', badge: 'New', description: 'A science-fiction adventure set beyond the stars.' },
    { id: 3, name: 'Cold Drink', category: 'Food', badge: 'Refreshing', description: 'A chilled drink to enjoy with snacks or a movie.' },
    { id: 4, name: 'Velvet Kingdom', category: 'Movie', badge: 'Top Rated', description: 'A dramatic fantasy story about courage and friendship.' }
  ];

  const [status, setStatus] = useState<Status>('loading');
  const [search, setSearch] = useState<string>('');
  const [category, setCategory] = useState<'All' | ItemCategory>('All');
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // This custom loader behaves like the useFetch hook from Module 06.
  const loadItems = useCallback(async () => {
    setStatus('loading');

    await new Promise((resolve) => setTimeout(resolve, 500));

    setStatus('success');
  }, []);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  // Search and category filters update the visible card list.
  const visibleItems = items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase().trim());
    return matchesCategory && matchesSearch;
  });

  const selectedItem = items.find((item) => item.id === selectedId);

  // The address bar changes between list and detail URLs.
  const address = selectedId === null
    ? `/items${category === 'All' ? '' : `?category=${category}`}`
    : `/items/${selectedId}`;

  return (
    <div style={{ maxWidth: '950px', margin: '0 auto', border: '1px solid #cbd5e1', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#ffffff' }}>
      {/* Address bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', padding: '12px', backgroundColor: '#0f172a' }}>
        <span style={{ padding: '7px 10px', border: '1px solid #334155', borderRadius: '8px', backgroundColor: '#1e293b', color: '#38bdf8', fontFamily: 'Consolas, monospace', fontSize: '13px' }}>
          explorer.app<strong style={{ color: '#fde047' }}>{address}</strong>
        </span>

        <button
          type="button"
          onClick={() => {
            setStatus('loading');
            loadItems();
          }}
          style={{ padding: '7px 10px', border: 'none', borderRadius: '8px', backgroundColor: '#2563eb', color: '#ffffff', fontWeight: 700, cursor: 'pointer' }}
        >
          🔄 Reload
        </button>
      </div>

      <div style={{ padding: '20px' }}>
        {status === 'loading' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
            {[1, 2, 3].map((number) => (
              <div key={number} style={{ height: '130px', borderRadius: '10px', backgroundColor: '#e2e8f0' }} />
            ))}
          </div>
        )}

        {status === 'error' && (
          <div style={{ padding: '24px', border: '1px solid #fecaca', borderRadius: '10px', backgroundColor: '#fef2f2', textAlign: 'center' }}>
            <h3 style={{ color: '#991b1b' }}>Could not load items</h3>
            <button type="button" onClick={loadItems} style={{ padding: '8px 14px', border: 'none', borderRadius: '8px', backgroundColor: '#dc2626', color: '#ffffff', fontWeight: 700, cursor: 'pointer' }}>
              Retry
            </button>
          </div>
        )}

        {status === 'success' && selectedId === null && (
          <>
            {/* Search bar */}
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search food or movies..."
              style={{ width: '100%', boxSizing: 'border-box', marginBottom: '12px', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px' }}
            />

            {/* Category filter buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
              {(['All', 'Food', 'Movie'] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  style={{
                    padding: '8px 14px',
                    border: category === item ? '2px solid #2563eb' : '1px solid #cbd5e1',
                    borderRadius: '8px',
                    backgroundColor: category === item ? '#2563eb' : '#ffffff',
                    color: category === item ? '#ffffff' : '#334155',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Responsive card grid */}
            {visibleItems.length === 0 ? (
              <p style={{ padding: '20px', textAlign: 'center', color: '#64748b' }}>No matching items found.</p>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
                {visibleItems.map((item) => (
                  <article
                    key={item.id}
                    onClick={() => setSelectedId(item.id)}
                    style={{
                      padding: '16px',
                      border: '1px solid #cbd5e1',
                      borderRadius: '12px',
                      backgroundColor: '#f8fafc',
                      cursor: 'pointer'
                    }}
                  >
                    <span style={{
                      display: 'inline-block',
                      marginBottom: '10px',
                      padding: '4px 9px',
                      borderRadius: '999px',
                      backgroundColor: item.category === 'Food' ? '#dcfce7' : '#dbeafe',
                      color: item.category === 'Food' ? '#166534' : '#1d4ed8',
                      fontSize: '12px',
                      fontWeight: 800
                    }}>
                      {item.category} • {item.badge}
                    </span>
                    <h3 style={{ margin: '0 0 6px', color: '#0f172a' }}>{item.name}</h3>
                    <p style={{ margin: 0, color: '#64748b', fontSize: '13px' }}>View details →</p>
                  </article>
                ))}
              </div>
            )}
          </>
        )}

        {/* Detail view */}
        {status === 'success' && selectedId !== null && selectedItem && (
          <section style={{ padding: '24px', border: '1px solid #bfdbfe', borderRadius: '12px', backgroundColor: '#eff6ff' }}>
            <span style={{
              display: 'inline-block',
              padding: '4px 9px',
              borderRadius: '999px',
              backgroundColor: selectedItem.category === 'Food' ? '#dcfce7' : '#dbeafe',
              color: selectedItem.category === 'Food' ? '#166534' : '#1d4ed8',
              fontSize: '12px',
              fontWeight: 800
            }}>
              {selectedItem.category} • {selectedItem.badge}
            </span>

            <h2 style={{ margin: '12px 0 8px', color: '#0f172a' }}>{selectedItem.name}</h2>
            <p style={{ margin: '0 0 18px', color: '#475569', lineHeight: 1.6 }}>{selectedItem.description}</p>

            <button
              type="button"
              onClick={() => setSelectedId(null)}
              style={{ padding: '9px 14px', border: 'none', borderRadius: '8px', backgroundColor: '#0f172a', color: '#ffffff', fontWeight: 700, cursor: 'pointer' }}
            >
              ← Back
            </button>
          </section>
        )}
      </div>
    </div>
  );
};
