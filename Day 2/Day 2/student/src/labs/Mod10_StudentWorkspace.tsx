import React, { useEffect, useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 10 — GRAND FINALE CAPSTONE WORKSPACE (INITIALLY BLANK)
//
// 📌 INSTRUCTIONS:
// 1. Look at `src/labs/Mod10_TaskManagerCapstone.tsx` above.
// 2. Build your OWN Complete Mini React App combining ALL Day 2 Skills:
//    • Reusable components + Typed Props
//    • Controlled Validated Form (`.trim()`, error message, `e.preventDefault()`)
//    • Dynamic List with Filter Tabs + Stable `key={item.id}` + Empty State
//    • `e.stopPropagation()` on Delete/Action button inside clickable rows
//    • `useEffect` + `localStorage` so your data SURVIVES pressing F5!
//
// 💡 SCENARIO IDEAS:
//    • "Personal Expense Tracker + LocalStorage" (Item, Amount ₹, Category, Total Spent)
//    • "Daily Habit Tracker + LocalStorage" (Habit Name, Streak count, Check-in, Progress %)
// 3. Press Ctrl + S, test pressing F5 to prove persistence, and call your Trainer!
// ============================================================================

type Category = 'Food' | 'Travel' | 'Books' | 'Other';

interface Expense {
  id: string;
  item: string;
  amount: number;
  category: Category;
  pinned: boolean;
}

const STORAGE_KEY = 'sjbit_mod10_expenses';
const CATEGORIES: Category[] = ['Food', 'Travel', 'Books', 'Other'];

const DEFAULT_EXPENSES: Expense[] = [
  { id: 'exp-1', item: 'Canteen Masala Dosa', amount: 65, category: 'Food', pinned: false },
  { id: 'exp-2', item: 'Metro Card Top-up', amount: 250, category: 'Travel', pinned: true },
  { id: 'exp-3', item: 'React Notes Printout', amount: 120, category: 'Books', pinned: false }
];

const inputBox: React.CSSProperties = {
  padding: '8px 10px',
  borderRadius: '8px',
  border: '1px solid #94a3b8',
  fontSize: '13px',
  boxSizing: 'border-box'
};

// Reusable Child Component with Typed Props
const ExpenseRow: React.FC<{
  expense: Expense;
  onTogglePin: (id: string) => void;
  onDelete: (e: React.MouseEvent<HTMLButtonElement>, id: string) => void;
}> = ({ expense, onTogglePin, onDelete }) => (
  <div
    onClick={() => onTogglePin(expense.id)}
    style={{
      padding: '10px 14px',
      borderRadius: '10px',
      border: `1px solid ${expense.pinned ? '#f59e0b' : '#cbd5e1'}`,
      backgroundColor: expense.pinned ? '#fffbeb' : '#ffffff',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '10px',
      cursor: 'pointer'
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
      <span>{expense.pinned ? '⭐' : '💸'}</span>
      <strong style={{ fontSize: '14px', color: '#0f172a' }}>{expense.item}</strong>
      <span style={{ fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '999px', backgroundColor: '#e2e8f0', color: '#334155' }}>
        {expense.category}
      </span>
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <strong style={{ fontSize: '14px', color: '#0f172a' }}>
        ₹{expense.amount.toLocaleString('en-IN')}
      </strong>
      <button
        onClick={(e) => onDelete(e, expense.id)}
        style={{ padding: '5px 10px', borderRadius: '6px', border: 'none', backgroundColor: '#dc2626', color: '#fff', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
      >
        Delete
      </button>
    </div>
  </div>
);

export const Mod10_StudentWorkspace: React.FC = () => {
  // 1. Load saved expenses from localStorage on mount
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_EXPENSES;
    } catch {
      return DEFAULT_EXPENSES;
    }
  });

  const [item, setItem] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category>('Food');
  const [filter, setFilter] = useState<'ALL' | Category>('ALL');
  const [error, setError] = useState('');

  // 2. Auto-save expenses to localStorage on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  // 3. Controlled form validation + submit
  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanItem = item.trim();
    const numAmount = Number(amount);

    if (cleanItem.length < 2) {
      setError('Enter an item name (min 2 characters).');
      return;
    }
    if (!amount || Number.isNaN(numAmount) || numAmount <= 0) {
      setError('Enter an amount greater than ₹0.');
      return;
    }

    const newExpense: Expense = {
      id: `exp-${Date.now()}`,
      item: cleanItem,
      amount: numAmount,
      category,
      pinned: false
    };

    setExpenses((prev) => [newExpense, ...prev]);
    setItem('');
    setAmount('');
    setError('');
  };

  // 4. Row click vs Delete button (with stopPropagation)
  const togglePin = (id: string) => {
    setExpenses((prev) => prev.map((ex) => (ex.id === id ? { ...ex, pinned: !ex.pinned } : ex)));
  };

  const deleteExpense = (e: React.MouseEvent<HTMLButtonElement>, id: string) => {
    e.stopPropagation();
    setExpenses((prev) => prev.filter((ex) => ex.id !== id));
  };

  const visible = filter === 'ALL' ? expenses : expenses.filter((ex) => ex.category === filter);
  const totalSpent = visible.reduce((sum, ex) => sum + ex.amount, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* Summary Header */}
      <div style={{ padding: '14px 16px', borderRadius: '10px', backgroundColor: '#0f172a', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
        <div>
          <div style={{ fontSize: '11px', fontWeight: 800, color: '#38bdf8' }}>
            💾 PERSONAL EXPENSE TRACKER (SAVED TO LOCALSTORAGE)
          </div>
          <div style={{ fontSize: '20px', fontWeight: 800, marginTop: '2px' }}>
            Total ({filter}): ₹{totalSpent.toLocaleString('en-IN')}
            <span style={{ fontSize: '12px', fontWeight: 400, color: '#94a3b8', marginLeft: '8px' }}>
              ({visible.length} items)
            </span>
          </div>
        </div>
        <button
          onClick={() => setExpenses(DEFAULT_EXPENSES)}
          style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #475569', backgroundColor: '#1e293b', color: '#e2e8f0', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
        >
          Reset Demo
        </button>
      </div>

      {/* Add Expense Form */}
      <form onSubmit={handleAdd} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <input
          type="text"
          value={item}
          onChange={(e) => { setItem(e.target.value); if (error) setError(''); }}
          placeholder="Expense item (e.g. Coffee)"
          style={{ ...inputBox, flex: 2, minWidth: '160px' }}
        />
        <input
          type="number"
          value={amount}
          onChange={(e) => { setAmount(e.target.value); if (error) setError(''); }}
          placeholder="Amount ₹"
          style={{ ...inputBox, flex: 1, minWidth: '100px' }}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as Category)}
          style={inputBox}
        >
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <button
          type="submit"
          style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}
        >
          + Add
        </button>
      </form>
      {error && <div style={{ color: '#dc2626', fontSize: '12px', fontWeight: 700 }}>❌ {error}</div>}

      {/* Category Filter Tabs */}
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
        {(['ALL', ...CATEGORIES] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            style={{
              padding: '5px 12px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              backgroundColor: filter === tab ? '#16a34a' : '#fff',
              color: filter === tab ? '#fff' : '#334155',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Expense List or Empty State */}
      {visible.length === 0 ? (
        <div style={{ padding: '20px', textAlign: 'center', borderRadius: '10px', border: '1px dashed #94a3b8', backgroundColor: '#f8fafc', color: '#64748b', fontSize: '13px', fontWeight: 700 }}>
          No expenses under {filter}. Add one above!
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {visible.map((expense) => (
            <ExpenseRow
              key={expense.id}
              expense={expense}
              onTogglePin={togglePin}
              onDelete={deleteExpense}
            />
          ))}
        </div>
      )}
    </div>
  );
};