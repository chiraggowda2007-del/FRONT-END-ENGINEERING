import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 08 — YOUR TASK WORKSPACE (INITIALLY BLANK)
//
// 📌 INSTRUCTIONS:
// 1. Keep the browser open (DO NOT re-run commands — Vite updates on Ctrl + S!).
// 2. Look at `src/labs/Mod08_SignupValidationApp.tsx` above.
// 3. Build your OWN Validated Form right here using:
//    • A pure `validate(values)` function returning an `errors` object
//    • `.trim()` checks so blank spaces `"   "` fail validation!
//    • Inline red error text under invalid inputs + blocking submit until valid!
//
// 💡 SCENARIO IDEAS:
//    • "UPI Money Transfer Form" (UPI ID must contain '@', Amount must be ₹1–₹10,000, Note min 3 chars)
//    • "Password Reset Form" (New Password >= 6 chars, Confirm Password MUST match New Password!)
// 4. Press Ctrl + S in VS Code — call your Trainer to verify & unlock Module 09!
// ============================================================================

interface TransferValues {
  upiId: string;
  amount: string;
  note: string;
}

interface TransferErrors {
  upiId?: string;
  amount?: string;
  note?: string;
}

const INITIAL_VALUES: TransferValues = { upiId: '', amount: '', note: '' };

// Pure validation function
function validate(values: TransferValues): TransferErrors {
  const errors: TransferErrors = {};
  const upi = values.upiId.trim();
  const amtText = values.amount.trim();
  const amt = Number(amtText);

  if (!upi.includes('@') || upi.startsWith('@') || upi.endsWith('@')) {
    errors.upiId = "Enter a valid UPI ID containing '@' (e.g. rahul@okaxis).";
  }
  if (!amtText || Number.isNaN(amt) || amt < 1 || amt > 10000) {
    errors.amount = 'Amount must be between ₹1 and ₹10,000.';
  }
  if (values.note.trim().length < 3) {
    errors.note = 'Note must be at least 3 characters (spaces do not count).';
  }

  return errors;
}

export const Mod08_StudentWorkspace: React.FC = () => {
  const [values, setValues] = useState<TransferValues>(INITIAL_VALUES);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [receipt, setReceipt] = useState<string | null>(null);

  const errors = validate(values);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
    setReceipt(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ upiId: true, amount: true, note: true });
    if (!isValid) return;

    setReceipt(
      `Sent ₹${Number(values.amount.trim()).toLocaleString('en-IN')} to ${values.upiId.trim()} — "${values.note.trim()}"`
    );
    setValues(INITIAL_VALUES);
    setTouched({});
  };

  const fieldStyle = (field: keyof TransferErrors): React.CSSProperties => ({
    width: '100%',
    padding: '8px 10px',
    borderRadius: '6px',
    border: `2px solid ${touched[field] ? (errors[field] ? '#dc2626' : '#16a34a') : '#94a3b8'}`,
    boxSizing: 'border-box'
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #cbd5e1',
          borderRadius: '10px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}
      >
        <div style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a' }}>
          💸 UPI Money Transfer
        </div>

        <div>
          <label style={{ fontSize: '12px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
            Recipient UPI ID
          </label>
          <input
            type="text"
            name="upiId"
            value={values.upiId}
            onChange={handleChange}
            placeholder="e.g. aarav@okicici"
            style={fieldStyle('upiId')}
          />
          {touched.upiId && errors.upiId && (
            <div style={{ color: '#dc2626', fontSize: '12px', fontWeight: 700, marginTop: '4px' }}>
              ❌ {errors.upiId}
            </div>
          )}
        </div>

        <div>
          <label style={{ fontSize: '12px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
            Amount (₹1 – ₹10,000)
          </label>
          <input
            type="number"
            name="amount"
            value={values.amount}
            onChange={handleChange}
            placeholder="e.g. 500"
            style={fieldStyle('amount')}
          />
          {touched.amount && errors.amount && (
            <div style={{ color: '#dc2626', fontSize: '12px', fontWeight: 700, marginTop: '4px' }}>
              ❌ {errors.amount}
            </div>
          )}
        </div>

        <div>
          <label style={{ fontSize: '12px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
            Payment Note (Min 3 chars)
          </label>
          <input
            type="text"
            name="note"
            value={values.note}
            onChange={handleChange}
            placeholder="e.g. Canteen lunch"
            style={fieldStyle('note')}
          />
          {touched.note && errors.note && (
            <div style={{ color: '#dc2626', fontSize: '12px', fontWeight: 700, marginTop: '4px' }}>
              ❌ {errors.note}
            </div>
          )}
        </div>

        <button
          type="submit"
          style={{
            padding: '10px 14px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: isValid ? '#16a34a' : '#2563eb',
            color: '#fff',
            fontWeight: 800,
            fontSize: '13.5px',
            cursor: 'pointer'
          }}
        >
          {isValid ? '✅ Pay Now (Valid)' : 'Validate & Pay'}
        </button>
      </form>

      {receipt && (
        <div
          style={{
            backgroundColor: '#f0fdf4',
            border: '1px solid #86efac',
            borderRadius: '8px',
            padding: '12px 14px',
            color: '#166534',
            fontWeight: 700,
            fontSize: '13px'
          }}
        >
          🎉 Transfer Successful: {receipt}
        </div>
      )}
    </div>
  );
};
