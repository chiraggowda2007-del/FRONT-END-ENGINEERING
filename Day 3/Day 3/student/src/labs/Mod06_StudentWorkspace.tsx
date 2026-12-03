import React, { useCallback, useEffect, useState } from 'react';

// ============================================================================
// DAY 3 • MODULE 06 STUDENT TASK
// Reusable useFetch hook used by two widgets.
// ============================================================================

// The custom hook name starts with "use".
function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  // refetch loads the fake data again.
  const refetch = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      // Wait 400ms to copy a real network delay.
      await new Promise((resolve) => setTimeout(resolve, 400));

      if (url === '/api/error') {
        throw new Error('Could not load data');
      }

      if (url === '/api/books') {
        setData([
          { id: 1, name: 'Clean Code' },
          { id: 2, name: 'The Alchemist' },
          { id: 3, name: 'Atomic Habits' }
        ] as T);
      } else if (url === '/api/clubs') {
        setData([
          { id: 1, name: 'Coding Club' },
          { id: 2, name: 'Robotics Club' },
          { id: 3, name: 'Photography Club' }
        ] as T);
      }
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Something went wrong');
      }
    } finally {
      setLoading(false);
    }
  }, [url]);

  // Load automatically when the widget first appears.
  useEffect(() => {
    refetch();
  }, [refetch]);

  return { data, loading, error, refetch };
}

type Item = {
  id: number;
  name: string;
};

export const Mod06_StudentWorkspace: React.FC = () => {
  // Call the same custom hook twice for two independent widgets.
  const books = useFetch<Item[]>('/api/books');
  const clubs = useFetch<Item[]>('/api/clubs');

  return (
    <div style={{
      maxWidth: '900px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
      gap: '14px'
    }}>
      {/* Widget 1: Books */}
      <div style={{ padding: '16px', border: '1px solid #cbd5e1', borderRadius: '12px', backgroundColor: '#f8fafc' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <strong>📚 /api/books</strong>
          <button
            type="button"
            onClick={books.refetch}
            style={{ padding: '7px 10px', border: 'none', borderRadius: '7px', backgroundColor: '#2563eb', color: '#ffffff', fontWeight: 700, cursor: 'pointer' }}
          >
            🔄 Refetch
          </button>
        </div>

        {books.loading ? (
          <p style={{ color: '#2563eb', fontWeight: 700 }}>⏳ Loading...</p>
        ) : books.error ? (
          <p style={{ color: '#dc2626', fontWeight: 700 }}>❌ Error: {books.error}</p>
        ) : (
          <ul style={{ margin: 0, paddingLeft: '20px', lineHeight: 2 }}>
            {books.data?.map((book) => (
              <li key={book.id}>{book.name}</li>
            ))}
          </ul>
        )}
      </div>

      {/* Widget 2: Clubs */}
      <div style={{ padding: '16px', border: '1px solid #cbd5e1', borderRadius: '12px', backgroundColor: '#f8fafc' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <strong>🏫 /api/clubs</strong>
          <button
            type="button"
            onClick={clubs.refetch}
            style={{ padding: '7px 10px', border: 'none', borderRadius: '7px', backgroundColor: '#16a34a', color: '#ffffff', fontWeight: 700, cursor: 'pointer' }}
          >
            🔄 Refetch
          </button>
        </div>

        {clubs.loading ? (
          <p style={{ color: '#16a34a', fontWeight: 700 }}>⏳ Loading...</p>
        ) : clubs.error ? (
          <p style={{ color: '#dc2626', fontWeight: 700 }}>❌ Error: {clubs.error}</p>
        ) : (
          <ul style={{ margin: 0, paddingLeft: '20px', lineHeight: 2 }}>
            {clubs.data?.map((club) => (
              <li key={club.id}>{club.name}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
