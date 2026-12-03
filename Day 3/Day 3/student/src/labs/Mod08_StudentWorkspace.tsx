import React, { useState } from 'react';

// ============================================================================
// DAY 3 • MODULE 08 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod08_StudentWorkspace.tsx
//
// YOUR GOAL:
// Build a "Responsive Photo / Course Gallery" with a Phone / Tablet / Laptop
// preview switcher!
//
// FOLLOW THESE 4 STEPS:
// 1. Create a state:
//    const [device, setDevice] = useState<'phone' | 'tablet' | 'laptop'>('phone');
//
// 2. Add 3 buttons at the top (Phone, Tablet, Laptop).
//
// 3. Render 4 cards in a CSS Grid where:
//    - phone  -> 1 column  (maxWidth: '340px')
//    - tablet -> 2 columns (maxWidth: '620px')
//    - laptop -> 3 columns (maxWidth: '100%')
//
// 4. Show an extra "Desktop Info" badge ONLY when device !== 'phone' (like `hidden md:inline`).
// ============================================================================

export const Mod08_StudentWorkspace: React.FC = () => {
  // Device controls the number of columns and the preview width.
  const [device, setDevice] = useState<'phone' | 'tablet' | 'laptop'>('phone');

  const cards = [
    { title: 'React Basics', image: '🎨' },
    { title: 'JavaScript', image: '💻' },
    { title: 'Tailwind CSS', image: '🎭' },
    { title: 'REST APIs', image: '🌐' }
  ];

  // Choose columns and frame width from the selected device.
  let columns = 1;
  let maxWidth = '340px';

  if (device === 'tablet') {
    columns = 2;
    maxWidth = '620px';
  } else if (device === 'laptop') {
    columns = 3;
    maxWidth = '100%';
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* Device buttons */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        <button
          type="button"
          onClick={() => setDevice('phone')}
          style={{
            padding: '8px 14px',
            border: device === 'phone' ? '2px solid #2563eb' : '1px solid #cbd5e1',
            borderRadius: '8px',
            backgroundColor: device === 'phone' ? '#2563eb' : '#ffffff',
            color: device === 'phone' ? '#ffffff' : '#334155',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          📱 Phone
        </button>

        <button
          type="button"
          onClick={() => setDevice('tablet')}
          style={{
            padding: '8px 14px',
            border: device === 'tablet' ? '2px solid #2563eb' : '1px solid #cbd5e1',
            borderRadius: '8px',
            backgroundColor: device === 'tablet' ? '#2563eb' : '#ffffff',
            color: device === 'tablet' ? '#ffffff' : '#334155',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          📟 Tablet
        </button>

        <button
          type="button"
          onClick={() => setDevice('laptop')}
          style={{
            padding: '8px 14px',
            border: device === 'laptop' ? '2px solid #2563eb' : '1px solid #cbd5e1',
            borderRadius: '8px',
            backgroundColor: device === 'laptop' ? '#2563eb' : '#ffffff',
            color: device === 'laptop' ? '#ffffff' : '#334155',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          💻 Laptop
        </button>

        {/* Desktop badge is hidden on phone mode. */}
        {device !== 'phone' && (
          <span style={{
            padding: '8px 12px',
            borderRadius: '999px',
            backgroundColor: '#dcfce7',
            color: '#166534',
            fontSize: '12px',
            fontWeight: 700
          }}>
            Desktop Info
          </span>
        )}
      </div>

      {/* Preview frame changes its maximum width. */}
      <div style={{
        width: '100%',
        maxWidth,
        margin: '0 auto',
        padding: '14px',
        border: '3px solid #334155',
        borderRadius: '14px',
        backgroundColor: '#f8fafc'
      }}>
        <h3 style={{ margin: '0 0 12px', color: '#0f172a' }}>Course Gallery</h3>

        {/* map() creates four cards in 1, 2, or 3 columns. */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${columns}, 1fr)`,
          gap: '10px'
        }}>
          {cards.map((card) => (
            <article
              key={card.title}
              style={{
                minHeight: '120px',
                display: 'grid',
                placeItems: 'center',
                border: '1px solid #cbd5e1',
                borderRadius: '10px',
                backgroundColor: '#ffffff',
                textAlign: 'center'
              }}
            >
              <div>
                <div style={{ fontSize: '34px' }}>{card.image}</div>
                <strong style={{ display: 'block', marginTop: '6px', color: '#334155' }}>
                  {card.title}
                </strong>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
