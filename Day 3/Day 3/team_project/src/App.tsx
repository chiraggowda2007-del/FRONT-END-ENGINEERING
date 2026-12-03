import React, { useState } from 'react';

// ============================================================================
// SJBIT DAY 3 • 40-TEAM PAIR PROJECT STARTER
// Check Day 3/SJBIT_Day3_40_Teams_Hackathon_Projects.xlsx for your Team ID!
//
// Real Tailwind utility classes are already enabled offline in src/index.css!
// Combine:
// 1. Multi-page Routing + :id Detail View + ?filter= URL Bar (Mod 1-3)
// 2. Custom useFetch() Hook + Loading / Empty / Error + Retry (Mod 4-6)
// 3. Responsive Tailwind Grid + Variant Badges + Accessible Modal (Mod 7-9)
// ============================================================================

export default function App() {
  const [page, setPage] = useState<'/' | '/explore'>('/');

  return (
    <div className="p-6 bg-slate-50" style={{ minHeight: '100vh' }}>
      <div className="p-6 rounded-2xl bg-white border border-slate-300 shadow-lg">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-4">
          <div>
            <span className="rounded-full px-3 py-1 bg-blue-600 text-white text-xs font-bold">
              DAY 3 TEAM PROJECT
            </span>
            <h1 className="m-0 mt-2 text-2xl font-extrabold text-slate-900">
              SJBIT Team Starter — Ready for Your Code!
            </h1>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setPage('/')}
              className={`px-4 py-2 rounded-lg font-bold text-sm cursor-pointer ${
                page === '/' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
              }`}
              style={{ border: 'none' }}
            >
              Home (/)
            </button>
            <button
              onClick={() => setPage('/explore')}
              className={`px-4 py-2 rounded-lg font-bold text-sm cursor-pointer ${
                page === '/explore' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
              }`}
              style={{ border: 'none' }}
            >
              Explore (/explore)
            </button>
          </div>
        </div>

        <p className="text-sm text-slate-600 m-0">
          Edit <code>src/App.tsx</code> and add components under <code>src/components/</code>. Current route: <strong>{page}</strong>
        </p>
      </div>
    </div>
  );
}
