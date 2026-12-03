import React, { useEffect, useState } from 'react';

// ============================================================================
// DAY 3 • MODULE 09 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod09_StudentWorkspace.tsx
//
// YOUR GOAL:
// Build a reusable <Badge /> + <Modal /> for a "Library Book Borrow" screen!
//
// FOLLOW THESE 4 STEPS:
// 1. Create a <Badge variant="available" | "borrowed" /> component using a
//    style dictionary (green for available, red/amber for borrowed).
//
// 2. Show 2–3 book cards, each with a <Badge /> and a "Borrow Details" button.
//
// 3. Create a <Modal isOpen={...} onClose={...}> component that closes when:
//    - User clicks the dark background (with e.stopPropagation() on the white box!)
//    - User clicks the "Close" button
//    - User presses the Escape key (via window.addEventListener('keydown', ...))
//
// 4. Test opening and closing the modal for each book!
// ============================================================================

type BadgeVariant = 'available' | 'borrowed';

// Style dictionary keeps badge colors together in one place.
const badgeStyles: Record<BadgeVariant, React.CSSProperties> = {
  available: { backgroundColor: '#dcfce7', color: '#166534' },
  borrowed: { backgroundColor: '#fee2e2', color: '#b91c1c' }
};

const Badge: React.FC<{ variant: BadgeVariant; children: React.ReactNode }> = ({ variant, children }) => (
  <span style={{ ...badgeStyles[variant], padding: '4px 10px', borderRadius: '999px', fontSize: '12px', fontWeight: 800 }}>
    {children}
  </span>
);

// Reusable modal that closes from the Close button, backdrop, or Escape key.
const Modal: React.FC<{ isOpen: boolean; title: string; onClose: () => void; children: React.ReactNode }> = ({
  isOpen,
  title,
  onClose,
  children
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 999,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '20px', backgroundColor: 'rgba(15, 23, 42, 0.65)'
      }}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        style={{ width: '100%', maxWidth: '420px', padding: '22px', borderRadius: '14px', backgroundColor: '#ffffff', boxShadow: '0 20px 50px rgba(0,0,0,0.3)' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <h3 style={{ margin: 0, color: '#0f172a' }}>{title}</h3>
          <button type="button" onClick={onClose} style={{ border: 'none', borderRadius: '6px', padding: '5px 9px', backgroundColor: '#e2e8f0', fontWeight: 800, cursor: 'pointer' }}>
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

type Book = {
  id: number;
  title: string;
  author: string;
  variant: BadgeVariant;
  status: string;
  details: string;
};

export const Mod09_StudentWorkspace: React.FC = () => {
  const books: Book[] = [
    { id: 1, title: 'Clean Code', author: 'Robert C. Martin', variant: 'available', status: 'Available', details: 'A guide to writing clear and maintainable software.' },
    { id: 2, title: 'The Alchemist', author: 'Paulo Coelho', variant: 'borrowed', status: 'Borrowed', details: 'This copy is currently borrowed and will be returned soon.' },
    { id: 3, title: 'Atomic Habits', author: 'James Clear', variant: 'available', status: 'Available', details: 'A practical book about building good habits.' }
  ];

  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  return (
    <div>
      <h2 style={{ margin: '0 0 16px', color: '#0f172a' }}>📚 Library Book Borrow</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
        {books.map((book) => (
          <article key={book.id} style={{ padding: '16px', border: '1px solid #cbd5e1', borderRadius: '12px', backgroundColor: '#f8fafc' }}>
            <Badge variant={book.variant}>{book.status}</Badge>
            <h3 style={{ margin: '12px 0 4px', color: '#0f172a' }}>{book.title}</h3>
            <p style={{ margin: '0 0 14px', color: '#64748b', fontSize: '13px' }}>by {book.author}</p>
            <button
              type="button"
              onClick={() => setSelectedBook(book)}
              style={{ width: '100%', padding: '9px', border: 'none', borderRadius: '8px', backgroundColor: '#2563eb', color: '#ffffff', fontWeight: 700, cursor: 'pointer' }}
            >
              Borrow Details
            </button>
          </article>
        ))}
      </div>

      <Modal isOpen={selectedBook !== null} title={selectedBook?.title || ''} onClose={() => setSelectedBook(null)}>
        {selectedBook && (
          <div>
            <Badge variant={selectedBook.variant}>{selectedBook.status}</Badge>
            <p style={{ margin: '14px 0', color: '#475569', lineHeight: 1.6 }}>{selectedBook.details}</p>
            <button
              type="button"
              onClick={() => setSelectedBook(null)}
              style={{ width: '100%', padding: '9px', border: 'none', borderRadius: '8px', backgroundColor: '#0f172a', color: '#ffffff', fontWeight: 700, cursor: 'pointer' }}
            >
              Close
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
};
