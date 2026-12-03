import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 01 — MOVIE TICKET BOOKING APP
// Built in `src/labs/Mod01_StudentWorkspace.tsx`
// ============================================================================

interface BookingOption {
  id: number;
  title: string;
  category: 'Movie Ticket' | 'Food & Combo';
  price: number;
  emoji: string;
  details: string;
  available: boolean;
}

interface BookingItem extends BookingOption {
  quantity: number;
}

const BOOKING_OPTIONS: BookingOption[] = [
  {
    id: 1,
    title: 'Pushpa 2: The Rule',
    category: 'Movie Ticket',
    price: 250,
    emoji: '🎬',
    details: 'Screen 1 • 7:00 PM • Dolby Atmos',
    available: true
  },
  {
    id: 2,
    title: 'Interstellar (IMAX)',
    category: 'Movie Ticket',
    price: 350,
    emoji: '🚀',
    details: 'IMAX Screen • 9:30 PM • 2D Laser',
    available: true
  },
  {
    id: 3,
    title: 'Popcorn Combo',
    category: 'Food & Combo',
    price: 199,
    emoji: '🍿',
    details: 'Large Salted Popcorn + 2 Cold Drinks',
    available: true
  },
  {
    id: 4,
    title: 'VIP Recliner (Midnight)',
    category: 'Movie Ticket',
    price: 499,
    emoji: '🛋️',
    details: 'Gold Lounge • 11:45 PM • Housefull',
    available: false
  }
];

// Reusable card component for movies & snack combos
const BookingCard: React.FC<{
  option: BookingOption;
  quantityInCart: number;
  onAdd: (option: BookingOption) => void;
  children?: React.ReactNode;
}> = ({ option, quantityInCart, onAdd, children }) => {
  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        border: quantityInCart > 0 ? '2px solid #2563eb' : '1px solid #cbd5e1',
        borderRadius: '12px',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '12px',
        opacity: option.available ? 1 : 0.75
      }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '8px'
          }}
        >
          <span style={{ fontSize: '28px' }}>{option.emoji}</span>
          <span
            style={{
              fontSize: '11px',
              fontWeight: 700,
              padding: '3px 8px',
              borderRadius: '999px',
              backgroundColor:
                option.category === 'Movie Ticket' ? '#eff6ff' : '#fef3c7',
              color: option.category === 'Movie Ticket' ? '#1d4ed8' : '#b45309'
            }}
          >
            {option.category}
          </span>
        </div>

        <strong style={{ fontSize: '16px', color: '#0f172a', display: 'block' }}>
          {option.title}
        </strong>

        <div
          style={{
            fontSize: '18px',
            fontWeight: 800,
            color: '#2563eb',
            marginTop: '4px'
          }}
        >
          ₹{option.price}
        </div>

        {children && (
          <div style={{ fontSize: '12px', color: '#475569', marginTop: '6px' }}>
            {children}
          </div>
        )}
      </div>

      <button
        onClick={() => onAdd(option)}
        disabled={!option.available}
        style={{
          padding: '9px 14px',
          borderRadius: '8px',
          border: 'none',
          backgroundColor: option.available ? '#16a34a' : '#cbd5e1',
          color: option.available ? '#ffffff' : '#64748b',
          fontWeight: 700,
          fontSize: '13px',
          cursor: option.available ? 'pointer' : 'not-allowed'
        }}
      >
        {!option.available
          ? 'Housefull'
          : quantityInCart > 0
            ? `+ Add More (${quantityInCart} selected)`
            : '+ Book / Add'}
      </button>
    </div>
  );
};

export const Mod01_StudentWorkspace: React.FC = () => {
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [studentDiscount, setStudentDiscount] = useState<boolean>(true);
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);

  const handleAdd = (option: BookingOption) => {
    setIsConfirmed(false);
    setBookings((prev) => {
      const existing = prev.find((item) => item.id === option.id);
      if (existing) {
        return prev.map((item) =>
          item.id === option.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...option, quantity: 1 }];
    });
  };

  const handleUpdateQty = (id: number, change: number) => {
    setIsConfirmed(false);
    setBookings((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + change } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (id: number) => {
    setIsConfirmed(false);
    setBookings((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClear = () => {
    setBookings([]);
    setIsConfirmed(false);
  };

  const totalCount = bookings.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = bookings.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discountAmount = studentDiscount ? Math.round(subtotal * 0.1) : 0;
  const finalTotal = subtotal - discountAmount;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header Banner */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#f8fafc',
          borderRadius: '12px',
          padding: '16px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 800 }}>
            🎟️ SJBIT Cineplex — Movie Ticket Booking
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#94a3b8' }}>
            Select movie tickets &amp; snack combos, adjust seat quantities, and review your live total.
          </p>
        </div>

        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: '#1e293b',
            padding: '8px 12px',
            borderRadius: '8px',
            fontSize: '13px',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          <input
            type="checkbox"
            checked={studentDiscount}
            onChange={(e) => setStudentDiscount(e.target.checked)}
          />
          🎓 10% Student Discount
        </label>
      </div>

      {/* Movies & Combos Grid */}
      <div>
        <h3 style={{ margin: '0 0 12px 0', fontSize: '16px', fontWeight: 800 }}>
          🎥 Now Showing &amp; Combos ({BOOKING_OPTIONS.length})
        </h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '14px'
          }}
        >
          {BOOKING_OPTIONS.map((option) => {
            const existing = bookings.find((b) => b.id === option.id);
            return (
              <BookingCard
                key={option.id}
                option={option}
                quantityInCart={existing ? existing.quantity : 0}
                onAdd={handleAdd}
              >
                {option.available ? `✅ ${option.details}` : `❌ ${option.details}`}
              </BookingCard>
            );
          })}
        </div>
      </div>

      {/* Live Booking Summary */}
      <div
        style={{
          backgroundColor: '#ffffff',
          border: '2px solid #0f172a',
          borderRadius: '12px',
          padding: '18px 20px'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '12px',
            flexWrap: 'wrap',
            gap: '10px'
          }}
        >
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 800 }}>
            🧾 Booking Summary ({totalCount}{' '}
            {totalCount === 1 ? 'item' : 'items'})
          </h3>
          <div style={{ fontSize: '20px', fontWeight: 800, color: '#16a34a' }}>
            Total: ₹{finalTotal}
          </div>
        </div>

        {bookings.length === 0 ? (
          <div style={{ color: '#64748b', fontSize: '13.5px' }}>
            No tickets or combos selected yet. Click{' '}
            <strong>+ Book / Add</strong> on any movie or combo above!
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {bookings.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '10px',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '10px 14px'
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '14px', color: '#0f172a' }}>
                    {item.emoji} {item.title} — ₹{item.price * item.quantity}
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>
                    ₹{item.price} each • {item.details}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button
                    onClick={() => handleUpdateQty(item.id, -1)}
                    aria-label={`Decrease ${item.title} quantity`}
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '6px',
                      border: '1px solid #cbd5e1',
                      backgroundColor: '#ffffff',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    -
                  </button>
                  <strong style={{ minWidth: '20px', textAlign: 'center' }}>
                    {item.quantity}
                  </strong>
                  <button
                    onClick={() => handleUpdateQty(item.id, 1)}
                    aria-label={`Increase ${item.title} quantity`}
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '6px',
                      border: '1px solid #cbd5e1',
                      backgroundColor: '#ffffff',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    +
                  </button>
                  <button
                    onClick={() => handleRemove(item.id)}
                    style={{
                      marginLeft: '4px',
                      padding: '5px 10px',
                      borderRadius: '6px',
                      border: '1px solid #fecaca',
                      backgroundColor: '#fef2f2',
                      color: '#dc2626',
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            {/* Price Breakdown & Actions */}
            <div
              style={{
                borderTop: '1px solid #e2e8f0',
                paddingTop: '12px',
                marginTop: '4px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px'
              }}
            >
              <div style={{ fontSize: '13px', color: '#475569' }}>
                Subtotal: <strong>₹{subtotal}</strong>
                {studentDiscount && (
                  <>
                    {' '}
                    • Student Discount (10%):{' '}
                    <strong style={{ color: '#16a34a' }}>
                      -₹{discountAmount}
                    </strong>
                  </>
                )}
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={handleClear}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    backgroundColor: '#ffffff',
                    color: '#475569',
                    fontWeight: 700,
                    fontSize: '13px',
                    cursor: 'pointer'
                  }}
                >
                  Clear
                </button>
                <button
                  onClick={() => setIsConfirmed(true)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: 'none',
                    backgroundColor: '#2563eb',
                    color: '#ffffff',
                    fontWeight: 700,
                    fontSize: '13px',
                    cursor: 'pointer'
                  }}
                >
                  Confirm Booking (₹{finalTotal})
                </button>
              </div>
            </div>

            {isConfirmed && (
              <div
                style={{
                  backgroundColor: '#dcfce7',
                  border: '1px solid #86efac',
                  color: '#166534',
                  borderRadius: '8px',
                  padding: '12px 14px',
                  fontSize: '13.5px',
                  fontWeight: 600
                }}
              >
                🎉 Booking Confirmed! {totalCount}{' '}
                {totalCount === 1 ? 'item' : 'items'} reserved for ₹{finalTotal}.
                Enjoy your show at SJBIT Cineplex!
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
