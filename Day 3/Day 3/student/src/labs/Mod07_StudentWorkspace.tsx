import React from 'react';

// ============================================================================
// DAY 3 • MODULE 07 STUDENT TASK (Use REAL Tailwind className="..."!)
// File: src/labs/Mod07_StudentWorkspace.tsx
//
// NOTE: Real Tailwind utility classes are already enabled offline in src/index.css!
// You do NOT need inline `style={{...}}` — just write `className="..."`!
//
// YOUR GOAL:
// Build a "Student Pro Plan Card" + "3-Feature Grid" using Tailwind classes.
//
// FOLLOW THESE 4 STEPS:
// 1. Create a dark or light Card box using:
//    className="p-6 rounded-2xl bg-slate-900 text-white shadow-xl" (or bg-white)
//
// 2. Inside the card, put a Header row with `className="flex items-center justify-between mb-4"`
//    showing the Plan Name ("Pro Plan") and a Pill Badge (`rounded-full px-3 py-1 bg-blue-600 text-xs font-bold`).
//
// 3. Add a 3-column feature row using `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-4"`.
//
// 4. Add a full-width Button with hover state:
//    className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition cursor-pointer"
// ============================================================================

export const Mod07_StudentWorkspace: React.FC = () => {
  return (
    <div className="p-6 rounded-2xl bg-slate-900 text-white shadow-xl">
      {/* Header row */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="m-0 text-xl font-extrabold">Pro Plan</h2>
        <span className="rounded-full px-3 py-1 bg-blue-600 text-xs text-white font-bold">
          Popular
        </span>
      </div>

      {/* Three feature cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
        <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
          <div className="text-2xl mb-2">🚀</div>
          <h3 className="m-0 mb-1 text-sm font-bold">Fast Projects</h3>
          <p className="m-0 text-xs text-slate-500">Build and publish projects quickly.</p>
        </div>

        <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
          <div className="text-2xl mb-2">📚</div>
          <h3 className="m-0 mb-1 text-sm font-bold">Learning Hub</h3>
          <p className="m-0 text-xs text-slate-500">Access lessons and practice tools.</p>
        </div>

        <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
          <div className="text-2xl mb-2">🏆</div>
          <h3 className="m-0 mb-1 text-sm font-bold">Certificates</h3>
          <p className="m-0 text-xs text-slate-500">Earn certificates for achievements.</p>
        </div>
      </div>

      {/* Full-width button */}
      <button
        type="button"
        className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition cursor-pointer"
      >
        Upgrade Now
      </button>
    </div>
  );
};
