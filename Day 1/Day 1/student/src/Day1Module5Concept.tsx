import React, { useState } from 'react';

interface Day1Module5ConceptProps {
  onNext: () => void;
}

export const Day1Module5Concept: React.FC<Day1Module5ConceptProps> = ({ onNext }) => {
  // --------------------------------------------------------------------------
  // SECTION A STATE (Hook Question)
  // --------------------------------------------------------------------------
  const [hookAnswer, setHookAnswer] = useState<'copyPaste' | 'generics' | null>(null);

  // --------------------------------------------------------------------------
  // SECTION B STATE (Hardcoded Duplication vs Reusable Generics Comparison)
  // --------------------------------------------------------------------------
  const [archTab, setArchTab] = useState<'hardcoded' | 'generics'>('generics');

  // --------------------------------------------------------------------------
  // SECTION C STATE (4 Core Generics Pillars)
  // --------------------------------------------------------------------------
  const [selectedPillar, setSelectedPillar] = useState<string>('generics');

  // --------------------------------------------------------------------------
  // SECTION D STATE (Mini Interactive Experiment - Generic Container Switcher)
  // --------------------------------------------------------------------------
  const [genericType, setGenericType] = useState<'students' | 'tracks'>('students');
  const [samplePage, setSamplePage] = useState<number>(1);

  // --------------------------------------------------------------------------
  // SECTION E STATE (5 Diverse Question Types)
  // --------------------------------------------------------------------------
  const [quizStep, setQuizStep] = useState<number>(1);
  const [qAnswers, setQAnswers] = useState<Record<number, string>>({});

  // Pillars detail dictionary
  const pillarsInfo: Record<string, { title: string; syntax: string; whyNeeded: string; reactUsage: string }> = {
    generics: {
      title: '1. Reusable Type Parameters (<T>)',
      syntax: 'interface ApiResponse<T> { status: number; data: T; }',
      whyNeeded: 'Generics act as type variables. Instead of locking a container to one type or using "any", you pass the exact inner type dynamically.',
      reactUsage: 'Powers React useState<T>(), useRef<T>(), and custom data fetching hooks that return typed data.'
    },
    constraints: {
      title: '2. Generic Constraints (<T extends Identifiable>)',
      syntax: 'function getEntityId<T extends { id: string }>(item: T): string { return item.id; }',
      whyNeeded: 'Restricts generic types to those that guarantee specific properties, preventing runtime undefined property access.',
      reactUsage: 'Used in table sorting, filtering, and key extraction algorithms so components safely access item.id or item.name.'
    },
    containers: {
      title: '3. Generic Paginated Containers (PaginatedResult<T>)',
      syntax: 'interface PaginatedResult<T> {\n  items: T[];\n  totalCount: number;\n  currentPage: number;\n  pageSize: number;\n}',
      whyNeeded: 'One single pagination interface handles students, courses, assignments, and audit logs without duplicating pagination boilerplate.',
      reactUsage: 'Standard industry architecture for enterprise dashboards, server-side data tables, and infinite scroll feeds.'
    },
    enums: {
      title: '4. TypeScript Enums vs String Unions',
      syntax: "enum WorkshopTrack {\n  FOUNDATIONS = 'TRACK_01',\n  REACT_CORE = 'TRACK_02'\n}",
      whyNeeded: 'Enums create named constants that exist at runtime as real JavaScript objects, providing reverse mappings and clear domain boundaries.',
      reactUsage: 'Useful for formal domain tracks, permission roles (Admin, Faculty, Student), and cross-system state machine definitions.'
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', width: '100%', boxSizing: 'border-box' }}>
      
      {/* ===================================================================== */}
      {/* SECTION A: Hook the Student                                           */}
      {/* ===================================================================== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.08em', backgroundColor: '#fff7ed', padding: '4px 10px', borderRadius: '6px' }}>
            Day 01 &bull; Module 05
          </span>
          <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Interfaces, Enums & Reusable Generics</span>
        </div>

        <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', margin: '4px 0 12px 0' }}>
          Why write the same pagination code 10 times?
        </h1>
        <p style={{ fontSize: '15px', color: '#475569', lineHeight: '1.6', margin: '0 0 24px 0' }}>
          In college management systems, you paginate <code style={{ backgroundColor: '#f1f5f9', padding: '2px 6px', borderRadius: '4px' }}>Students</code>, <code style={{ backgroundColor: '#f1f5f9', padding: '2px 6px', borderRadius: '4px' }}>Courses</code>, <code style={{ backgroundColor: '#f1f5f9', padding: '2px 6px', borderRadius: '4px' }}>Grades</code>, and <code style={{ backgroundColor: '#f1f5f9', padding: '2px 6px', borderRadius: '4px' }}>Audits</code>.
          Novice developers duplicate 4 separate interfaces. Senior engineers create <strong>one Generic Container</strong> that handles any type <code style={{ color: '#2563eb', fontWeight: 700 }}>&lt;T&gt;</code> with 100% type safety.
        </p>

        {/* Interactive Hook Question Card */}
        <div style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '20px 24px'
        }}>
          <p style={{ fontSize: '14.5px', fontWeight: 700, color: '#1e293b', margin: '0 0 14px 0' }}>
            🤔 Architectural Question: How should a pagination wrapper handle different data types?
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setHookAnswer('copyPaste')}
              style={{
                flex: '1 1 240px',
                padding: '12px 18px',
                borderRadius: '10px',
                border: hookAnswer === 'copyPaste' ? '2px solid #cbd5e1' : '1px solid #cbd5e1',
                backgroundColor: hookAnswer === 'copyPaste' ? '#f1f5f9' : '#ffffff',
                color: '#475569',
                fontWeight: 600,
                fontSize: '13.5px',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              Option A: Copy-paste <code style={{ color: '#dc2626' }}>StudentPaginated</code>, <code style={{ color: '#dc2626' }}>CoursePaginated</code>, and <code style={{ color: '#dc2626' }}>GradePaginated</code> for each entity.
            </button>
            <button
              onClick={() => setHookAnswer('generics')}
              style={{
                flex: '1 1 240px',
                padding: '12px 18px',
                borderRadius: '10px',
                border: hookAnswer === 'generics' ? '2px solid #2563eb' : '1px solid #cbd5e1',
                backgroundColor: hookAnswer === 'generics' ? '#eff6ff' : '#ffffff',
                color: '#0f172a',
                fontWeight: 700,
                fontSize: '13.5px',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              Option B: Declare a single generic <code style={{ color: '#2563eb' }}>PaginatedResult&lt;T&gt;</code> that accepts any entity shape dynamically.
            </button>
          </div>

          {hookAnswer && (
            <div style={{
              marginTop: '16px',
              padding: '14px 18px',
              borderRadius: '8px',
              backgroundColor: hookAnswer === 'generics' ? '#ecfdf5' : '#fef2f2',
              border: `1px solid ${hookAnswer === 'generics' ? '#a7f3d0' : '#fecaca'}`,
              fontSize: '13.5px',
              lineHeight: '1.5',
              color: hookAnswer === 'generics' ? '#065f46' : '#991b1b'
            }}>
              {hookAnswer === 'generics' ? (
                <>
                  <strong>🎯 Spot on!</strong> A generic interface like <code style={{ fontWeight: 700 }}>PaginatedResult&lt;T&gt;</code> is like a standardized shipping container. The container handles pagination, page count, and item indexing identically, whether the cargo <code style={{ fontWeight: 700 }}>&lt;T&gt;</code> is a Student, Course, or System Log.
                </>
              ) : (
                <>
                  <strong>⚠️ That leads to code bloat and maintenance nightmares!</strong> Copy-pasting duplicate pagination structures violates DRY (Don't Repeat Yourself) principles. If you add a "pageSize" field later, you would have to edit 10 files.
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* SECTION B: Architecture Comparison                                    */}
      {/* ===================================================================== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>
              Duplication vs. Generic Engineering Architecture
            </h2>
            <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
              Compare copy-pasted rigid interfaces with a single reusable generic container.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '6px', backgroundColor: '#f1f5f9', padding: '4px', borderRadius: '10px' }}>
            <button
              onClick={() => setArchTab('hardcoded')}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
                backgroundColor: archTab === 'hardcoded' ? '#ffffff' : 'transparent',
                color: archTab === 'hardcoded' ? '#dc2626' : '#64748b',
                boxShadow: archTab === 'hardcoded' ? '0 2px 4px rgba(0,0,0,0.06)' : 'none'
              }}
            >
              Duplicated Interfaces (Anti-Pattern)
            </button>
            <button
              onClick={() => setArchTab('generics')}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
                backgroundColor: archTab === 'generics' ? '#2563eb' : 'transparent',
                color: archTab === 'generics' ? '#ffffff' : '#64748b',
                boxShadow: archTab === 'generics' ? '0 2px 4px rgba(0,0,0,0.06)' : 'none'
              }}
            >
              Reusable Generic Container (&lt;T&gt;)
            </button>
          </div>
        </div>

        {/* Code Showcase Comparison */}
        <div style={{
          backgroundColor: '#0f172a',
          borderRadius: '12px',
          padding: '20px',
          color: '#f8fafc',
          fontFamily: 'Consolas, Monaco, monospace',
          fontSize: '13px',
          lineHeight: '1.6'
        }}>
          {archTab === 'generics' ? (
            <>
              <div style={{ color: '#94a3b8' }}>// ✅ Master Generic Container (Defined ONCE for the entire project)</div>
              <div><span style={{ color: '#f43f5e' }}>export interface</span> <span style={{ color: '#38bdf8' }}>PaginatedResult</span>&lt;<span style={{ color: '#f59e0b' }}>T</span>&gt; {'{'}</div>
              <div style={{ paddingLeft: '18px' }}><span style={{ color: '#e2e8f0' }}>items:</span> <span style={{ color: '#f59e0b' }}>T</span>[];</div>
              <div style={{ paddingLeft: '18px' }}><span style={{ color: '#e2e8f0' }}>totalCount:</span> <span style={{ color: '#38bdf8' }}>number</span>;</div>
              <div style={{ paddingLeft: '18px' }}><span style={{ color: '#e2e8f0' }}>currentPage:</span> <span style={{ color: '#38bdf8' }}>number</span>;</div>
              <div style={{ paddingLeft: '18px' }}><span style={{ color: '#e2e8f0' }}>totalPages:</span> <span style={{ color: '#38bdf8' }}>number</span>;</div>
              <div>{'}'}</div>
              <br />
              <div style={{ color: '#94a3b8' }}>// Instant Type-Safe Instantiation across different domain entities:</div>
              <div><span style={{ color: '#f43f5e' }}>type</span> <span style={{ color: '#38bdf8' }}>StudentFeed</span> = PaginatedResult&lt;<span style={{ color: '#a3e635' }}>EnrolledStudent</span>&gt;; <span style={{ color: '#94a3b8' }}>// Items typed as EnrolledStudent[]</span></div>
              <div><span style={{ color: '#f43f5e' }}>type</span> <span style={{ color: '#38bdf8' }}>CourseFeed</span> = PaginatedResult&lt;<span style={{ color: '#a3e635' }}>WorkshopCourse</span>&gt;;  <span style={{ color: '#94a3b8' }}>// Items typed as WorkshopCourse[]</span></div>
            </>
          ) : (
            <>
              <div style={{ color: '#ef4444' }}>// ❌ Duplicated Redundant Interfaces (Rigid, Fragile, Violates DRY)</div>
              <div><span style={{ color: '#f43f5e' }}>interface</span> StudentPaginated {'{'} items: <span style={{ color: '#a3e635' }}>EnrolledStudent</span>[]; total: number; page: number; {'}'}</div>
              <div><span style={{ color: '#f43f5e' }}>interface</span> CoursePaginated  {'{'} items: <span style={{ color: '#a3e635' }}>WorkshopCourse</span>[]; total: number; page: number; {'}'}</div>
              <div><span style={{ color: '#f43f5e' }}>interface</span> GradePaginated   {'{'} items: <span style={{ color: '#a3e635' }}>StudentGrade</span>[];   total: number; page: number; {'}'}</div>
              <br />
              <div style={{ color: '#fca5a5' }}>// ⚠️ Problem: Changing pagination logic requires updating 10+ interfaces!</div>
            </>
          )}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* SECTION C: 4 Pillars of Generics & Enums                              */}
      {/* ===================================================================== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
          The 4 Pillars of Generics & Enums in TypeScript
        </h2>
        <p style={{ fontSize: '14px', color: '#64748b', margin: '0 0 20px 0' }}>
          Click each pillar to discover how enterprise architecture scales without code duplication.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '10px', marginBottom: '20px' }}>
          {Object.entries(pillarsInfo).map(([key, item]) => (
            <button
              key={key}
              onClick={() => setSelectedPillar(key)}
              style={{
                padding: '12px 14px',
                borderRadius: '10px',
                border: selectedPillar === key ? '2px solid #2563eb' : '1px solid #e2e8f0',
                backgroundColor: selectedPillar === key ? '#eff6ff' : '#f8fafc',
                color: selectedPillar === key ? '#1d4ed8' : '#334155',
                fontWeight: 700,
                fontSize: '13px',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.15s ease'
              }}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Selected Pillar Inspection Card */}
        <div style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #cbd5e1',
          borderRadius: '12px',
          padding: '24px'
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: '0 0 10px 0' }}>
            {pillarsInfo[selectedPillar].title}
          </h3>
          
          <div style={{ backgroundColor: '#0f172a', padding: '12px 16px', borderRadius: '8px', color: '#38bdf8', fontFamily: 'monospace', fontSize: '13px', marginBottom: '16px', whiteSpace: 'pre-wrap' }}>
            {pillarsInfo[selectedPillar].syntax}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
            <div style={{ backgroundColor: '#ffffff', padding: '14px 18px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, color: '#2563eb', textTransform: 'uppercase' }}>Why It Matters</span>
              <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: '1.5', margin: '6px 0 0 0' }}>
                {pillarsInfo[selectedPillar].whyNeeded}
              </p>
            </div>
            <div style={{ backgroundColor: '#ffffff', padding: '14px 18px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, color: '#059669', textTransform: 'uppercase' }}>React Engineering Usage</span>
              <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: '1.5', margin: '6px 0 0 0' }}>
                {pillarsInfo[selectedPillar].reactUsage}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* SECTION D: Mini Interactive Experiment (Generic Container Switcher)  */}
      {/* ===================================================================== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <span style={{ fontSize: '11px', fontWeight: 800, color: '#ea580c', textTransform: 'uppercase', backgroundColor: '#fff7ed', padding: '3px 8px', borderRadius: '6px' }}>
            Hands-on Experiment
          </span>
          <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Linking Aditya Rao (Modules 1-4) to Generic Containers</span>
        </div>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>
          Interactive Generic Container: PaginatedResult&lt;T&gt;
        </h2>
        <p style={{ fontSize: '14px', color: '#64748b', margin: '0 0 20px 0' }}>
          Switch the generic type parameter <code style={{ color: '#2563eb', fontWeight: 700 }}>&lt;T&gt;</code> below to see the exact same container interface wrap different data models with 100% type safety.
        </p>

        {/* Experiment Controls */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <button
            onClick={() => { setGenericType('students'); setSamplePage(1); }}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: genericType === 'students' ? '2px solid #2563eb' : '1px solid #cbd5e1',
              backgroundColor: genericType === 'students' ? '#eff6ff' : '#ffffff',
              color: genericType === 'students' ? '#1d4ed8' : '#475569',
              fontWeight: 700,
              fontSize: '13px',
              cursor: 'pointer'
            }}
          >
            Container &lt;EnrolledStudent&gt; (Aditya Rao & Roster)
          </button>
          <button
            onClick={() => { setGenericType('tracks'); setSamplePage(1); }}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: genericType === 'tracks' ? '2px solid #059669' : '1px solid #cbd5e1',
              backgroundColor: genericType === 'tracks' ? '#ecfdf5' : '#ffffff',
              color: genericType === 'tracks' ? '#065f46' : '#475569',
              fontWeight: 700,
              fontSize: '13px',
              cursor: 'pointer'
            }}
          >
            Container &lt;WorkshopTrack&gt; (5 Workshop Days)
          </button>
        </div>

        {/* Generic Container Live Visualization */}
        <div style={{
          backgroundColor: '#f8fafc',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
          padding: '20px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', borderBottom: '1px solid #e2e8f0', paddingBottom: '10px' }}>
            <span style={{ fontSize: '13px', fontFamily: 'monospace', fontWeight: 700, color: '#0f172a' }}>
              PaginatedResult&lt;<span style={{ color: genericType === 'students' ? '#2563eb' : '#059669' }}>{genericType === 'students' ? 'EnrolledStudent' : 'WorkshopTrack'}</span>&gt;
            </span>
            <span style={{ fontSize: '12px', color: '#64748b' }}>
              Page {samplePage} of {genericType === 'students' ? 2 : 1} &bull; Total Items: {genericType === 'students' ? 3 : 5}
            </span>
          </div>

          {/* Items Rendered by the Container */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
            {genericType === 'students' ? (
              samplePage === 1 ? (
                <>
                  <div style={{ backgroundColor: '#ffffff', padding: '12px 16px', borderRadius: '8px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                      <strong>Aditya Rao (Anchor Student)</strong> &bull; USN: 1JB22CS045
                    </div>
                    <span style={{ color: '#059669', fontWeight: 700 }}>CSE &bull; 88% Attendance</span>
                  </div>
                  <div style={{ backgroundColor: '#ffffff', padding: '12px 16px', borderRadius: '8px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                      <strong>Bhavana Sharma</strong> &bull; USN: 1JB22CS012
                    </div>
                    <span style={{ color: '#059669', fontWeight: 700 }}>ISE &bull; 82% Attendance</span>
                  </div>
                </>
              ) : (
                <div style={{ backgroundColor: '#ffffff', padding: '12px 16px', borderRadius: '8px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <strong>Chetan Kumar</strong> &bull; USN: 1JB22CS089
                  </div>
                  <span style={{ color: '#dc2626', fontWeight: 700 }}>ECE &bull; 64% Attendance</span>
                </div>
              )
            ) : (
              <>
                <div style={{ backgroundColor: '#ffffff', padding: '12px 16px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <strong>Day 1 &bull; WorkshopTrack.FOUNDATIONS:</strong> Web Architecture, ES6+, Async JS & TypeScript
                </div>
                <div style={{ backgroundColor: '#ffffff', padding: '12px 16px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <strong>Day 2 &bull; WorkshopTrack.REACT_CORE:</strong> Components, Props, JSX, Virtual DOM & State
                </div>
                <div style={{ backgroundColor: '#ffffff', padding: '12px 16px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <strong>Day 3 &bull; WorkshopTrack.ROUTING_API:</strong> React Router v6, Axios, REST APIs & Context
                </div>
              </>
            )}
          </div>

          {/* Container Pagination Controls */}
          {genericType === 'students' && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button
                onClick={() => setSamplePage(1)}
                disabled={samplePage === 1}
                style={{ padding: '6px 14px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', cursor: samplePage === 1 ? 'not-allowed' : 'pointer', fontSize: '12px', fontWeight: 700, opacity: samplePage === 1 ? 0.5 : 1 }}
              >
                &larr; Page 1
              </button>
              <button
                onClick={() => setSamplePage(2)}
                disabled={samplePage === 2}
                style={{ padding: '6px 14px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', cursor: samplePage === 2 ? 'not-allowed' : 'pointer', fontSize: '12px', fontWeight: 700, opacity: samplePage === 2 ? 0.5 : 1 }}
              >
                Page 2 &rarr;
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* SECTION E: Knowledge Checkpoint (5 Diverse Question Types)            */}
      {/* ===================================================================== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Module 05 Knowledge Checkpoint
            </span>
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '2px 0 0 0' }}>
              Verify Your Generics & Enums Mastery (Question {quizStep} of 5)
            </h2>
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            {[1, 2, 3, 4, 5].map(step => (
              <div
                key={step}
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 800,
                  backgroundColor: quizStep === step ? '#f69322' : qAnswers[step] ? '#10b981' : '#f1f5f9',
                  color: quizStep === step || qAnswers[step] ? '#ffffff' : '#64748b'
                }}
              >
                {step}
              </div>
            ))}
          </div>
        </div>

        {/* Question 1: MCQ (Generic Constraints) */}
        {quizStep === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              1. Multiple Choice: In <code style={{ color: '#2563eb' }}>class Repository&lt;T extends Identifiable&gt;</code>, what does the keyword <code style={{ color: '#2563eb' }}>extends</code> accomplish?
            </p>
            {[
              { id: 'A', text: 'It creates a Java class inheritance hierarchy in the browser DOM.' },
              { id: 'B', text: 'It enforces a Generic Constraint: T must possess at least the fields defined in Identifiable (like an id property).' },
              { id: 'C', text: 'It turns off TypeScript type checking for variable T.' }
            ].map(opt => (
              <button
                key={opt.id}
                onClick={() => setQAnswers({ ...qAnswers, 1: opt.id })}
                style={{
                  padding: '12px 18px',
                  borderRadius: '10px',
                  border: qAnswers[1] === opt.id ? (opt.id === 'B' ? '2px solid #10b981' : '2px solid #ef4444') : '1px solid #cbd5e1',
                  backgroundColor: qAnswers[1] === opt.id ? (opt.id === 'B' ? '#ecfdf5' : '#fef2f2') : '#ffffff',
                  color: '#0f172a',
                  fontWeight: 600,
                  fontSize: '13.5px',
                  textAlign: 'left',
                  cursor: 'pointer'
                }}
              >
                <strong>{opt.id}.</strong> {opt.text}
              </button>
            ))}
            {qAnswers[1] && (
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: qAnswers[1] === 'B' ? '#ecfdf5' : '#fef2f2', color: qAnswers[1] === 'B' ? '#065f46' : '#991b1b', fontSize: '13px' }}>
                {qAnswers[1] === 'B' ? '✅ Correct! Generic constraints guarantee that functions and classes can safely access required fields like item.id without compiler warnings.' : '❌ Incorrect. "extends" in generic type parameters specifies a generic constraint.'}
              </div>
            )}
          </div>
        )}

        {/* Question 2: True/False (Generics Flexibility) */}
        {quizStep === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              2. True or False: A single generic container <code style={{ color: '#2563eb' }}>PaginatedResult&lt;T&gt;</code> can safely paginate numbers, strings, and custom student objects with full IntelliSense.
            </p>
            {[
              { id: 'T', text: 'True: Generics parameterize data types while preserving 100% type safety for whatever inner type is supplied.' },
              { id: 'F', text: 'False: Generics can only wrap primitive numbers.' }
            ].map(opt => (
              <button
                key={opt.id}
                onClick={() => setQAnswers({ ...qAnswers, 2: opt.id })}
                style={{
                  padding: '12px 18px',
                  borderRadius: '10px',
                  border: qAnswers[2] === opt.id ? (opt.id === 'T' ? '2px solid #10b981' : '2px solid #ef4444') : '1px solid #cbd5e1',
                  backgroundColor: qAnswers[2] === opt.id ? (opt.id === 'T' ? '#ecfdf5' : '#fef2f2') : '#ffffff',
                  color: '#0f172a',
                  fontWeight: 600,
                  fontSize: '13.5px',
                  textAlign: 'left',
                  cursor: 'pointer'
                }}
              >
                <strong>{opt.id === 'T' ? 'True' : 'False'}:</strong> {opt.text}
              </button>
            ))}
            {qAnswers[2] && (
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: qAnswers[2] === 'T' ? '#ecfdf5' : '#fef2f2', color: qAnswers[2] === 'T' ? '#065f46' : '#991b1b', fontSize: '13px' }}>
                {qAnswers[2] === 'T' ? '✅ Spot on! That is the core power of generics: maximum code reuse with zero loss of type safety.' : '❌ Incorrect. Generics work seamlessly with any valid TypeScript type.'}
              </div>
            )}
          </div>
        )}

        {/* Question 3: Bug Diagnosis */}
        {quizStep === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              3. Code Diagnosis: Why does the compiler throw an error in this generic function?
            </p>
            <div style={{ backgroundColor: '#0f172a', padding: '12px 16px', borderRadius: '8px', color: '#f8fafc', fontFamily: 'monospace', fontSize: '13px' }}>
              <div>function printId&lt;T&gt;(item: T): void {'{'}</div>
              <div>  console.log(item.id); // ⚠️ TS2339: Property 'id' does not exist on type 'T'</div>
              <div>{'}'}</div>
            </div>
            {[
              { id: 'A', text: 'T lacks a generic constraint specifying that T must contain an id property (<T extends { id: string }>).' },
              { id: 'B', text: 'console.log is not allowed inside generic functions in TypeScript.' },
              { id: 'C', text: 'The function must be renamed to printIdentifier.' }
            ].map(opt => (
              <button
                key={opt.id}
                onClick={() => setQAnswers({ ...qAnswers, 3: opt.id })}
                style={{
                  padding: '12px 18px',
                  borderRadius: '10px',
                  border: qAnswers[3] === opt.id ? (opt.id === 'A' ? '2px solid #10b981' : '2px solid #ef4444') : '1px solid #cbd5e1',
                  backgroundColor: qAnswers[3] === opt.id ? (opt.id === 'A' ? '#ecfdf5' : '#fef2f2') : '#ffffff',
                  color: '#0f172a',
                  fontWeight: 600,
                  fontSize: '13.5px',
                  textAlign: 'left',
                  cursor: 'pointer'
                }}
              >
                <strong>{opt.id}.</strong> {opt.text}
              </button>
            ))}
            {qAnswers[3] && (
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: qAnswers[3] === 'A' ? '#ecfdf5' : '#fef2f2', color: qAnswers[3] === 'A' ? '#065f46' : '#991b1b', fontSize: '13px' }}>
                {qAnswers[3] === 'A' ? '✅ Exactly! Without <T extends { id: string }>, T could be a number or boolean which has no .id property.' : '❌ Look at generic constraints: TypeScript cannot guarantee T has an "id" unless you constrain it.'}
              </div>
            )}
          </div>
        )}

        {/* Question 4: Enums Evaluation */}
        {quizStep === 4 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              4. Enum Architecture: What distinguishes a TypeScript <code style={{ color: '#2563eb' }}>enum</code> from a pure type alias?
            </p>
            {[
              { id: 'A', text: 'Enums emit an actual JavaScript runtime object in the bundle, allowing iteration and reverse lookup.' },
              { id: 'B', text: 'Enums can only store numbers between 0 and 9.' },
              { id: 'C', text: 'Enums are deleted by the compiler and cannot be referenced in React JSX.' }
            ].map(opt => (
              <button
                key={opt.id}
                onClick={() => setQAnswers({ ...qAnswers, 4: opt.id })}
                style={{
                  padding: '12px 18px',
                  borderRadius: '10px',
                  border: qAnswers[4] === opt.id ? (opt.id === 'A' ? '2px solid #10b981' : '2px solid #ef4444') : '1px solid #cbd5e1',
                  backgroundColor: qAnswers[4] === opt.id ? (opt.id === 'A' ? '#ecfdf5' : '#fef2f2') : '#ffffff',
                  color: '#0f172a',
                  fontWeight: 600,
                  fontSize: '13.5px',
                  textAlign: 'left',
                  cursor: 'pointer'
                }}
              >
                <strong>{opt.id}.</strong> {opt.text}
              </button>
            ))}
            {qAnswers[4] && (
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: qAnswers[4] === 'A' ? '#ecfdf5' : '#fef2f2', color: qAnswers[4] === 'A' ? '#065f46' : '#991b1b', fontSize: '13px' }}>
                {qAnswers[4] === 'A' ? '✅ Spot on! Enums generate real JavaScript runtime objects, making them accessible in dropdowns and iteration.' : '❌ Incorrect. Enums generate real JavaScript objects in the compiled output.'}
              </div>
            )}
          </div>
        )}

        {/* Question 5: Generic React Components */}
        {quizStep === 5 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
              5. React Generic Pattern: How do you declare a reusable generic React table component?
            </p>
            {[
              { id: 'A', text: 'const Table = <T,>({ items, renderRow }: TableProps<T>) => { ... };' },
              { id: 'B', text: 'const Table = ({ items: any }) => { ... };' },
              { id: 'C', text: 'React components cannot use generics.' }
            ].map(opt => (
              <button
                key={opt.id}
                onClick={() => setQAnswers({ ...qAnswers, 5: opt.id })}
                style={{
                  padding: '12px 18px',
                  borderRadius: '10px',
                  border: qAnswers[5] === opt.id ? (opt.id === 'A' ? '2px solid #10b981' : '2px solid #ef4444') : '1px solid #cbd5e1',
                  backgroundColor: qAnswers[5] === opt.id ? (opt.id === 'A' ? '#ecfdf5' : '#fef2f2') : '#ffffff',
                  color: '#0f172a',
                  fontWeight: 600,
                  fontSize: '13.5px',
                  textAlign: 'left',
                  cursor: 'pointer'
                }}
              >
                <strong>{opt.id}.</strong> {opt.text}
              </button>
            ))}
            {qAnswers[5] && (
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: qAnswers[5] === 'A' ? '#ecfdf5' : '#fef2f2', color: qAnswers[5] === 'A' ? '#065f46' : '#991b1b', fontSize: '13px' }}>
                {qAnswers[5] === 'A' ? '✅ Correct! The trailing comma in <T,> tells the JSX parser it is a generic type parameter rather than a JSX tag.' : '❌ Option A is the standard production syntax for generic React components in .tsx files.'}
              </div>
            )}
          </div>
        )}

        {/* Checkpoint Navigation Footer */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', paddingTop: '16px', borderTop: '1px solid #e2e8f0' }}>
          <button
            onClick={() => setQuizStep(Math.max(1, quizStep - 1))}
            disabled={quizStep === 1}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              backgroundColor: '#ffffff',
              color: '#475569',
              cursor: quizStep === 1 ? 'not-allowed' : 'pointer',
              fontSize: '13px',
              fontWeight: 700,
              opacity: quizStep === 1 ? 0.5 : 1
            }}
          >
            &larr; Previous Question
          </button>

          <span style={{ fontSize: '13px', color: '#64748b', fontWeight: 600 }}>
            {Object.keys(qAnswers).length} of 5 Completed
          </span>

          {quizStep < 5 ? (
            <button
              onClick={() => setQuizStep(quizStep + 1)}
              style={{
                padding: '8px 18px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#2563eb',
                color: '#ffffff',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 700
              }}
            >
              Next Question &rarr;
            </button>
          ) : (
            <button
              onClick={onNext}
              style={{
                padding: '8px 18px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#059669',
                color: '#ffffff',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 700
              }}
            >
              Finish & Go to Code Lab &rarr;
            </button>
          )}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* SECTION F: Key Takeaways                                              */}
      {/* ===================================================================== */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '16px'
      }}>
        <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>📦</span>
          <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>1. Reusable Generics</h4>
          <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            Write algorithms, repositories, and data tables once using &lt;T&gt; that adapt to any data model safely.
          </p>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>🔒</span>
          <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>2. Generic Constraints</h4>
          <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            Use &lt;T extends Identifiable&gt; to guarantee that passed entities contain necessary identifier keys.
          </p>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>🏷️</span>
          <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>3. Domain Enums</h4>
          <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            Group fixed sets of constants into named runtime objects for reliable dropdowns, tracking, and transitions.
          </p>
        </div>
      </div>

      {/* CTA to Step 2 */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '24px 32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 12px rgba(0,0,0,0.02)'
      }}>
        <div>
          <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>
            Ready to inspect the Generic Repository Code?
          </h3>
          <p style={{ fontSize: '13.5px', color: '#64748b', margin: 0 }}>
            Explore how EnterpriseRepository&lt;T&gt; and PaginatedResult&lt;T&gt; manage students and courses in real time.
          </p>
        </div>
        <button
          onClick={onNext}
          style={{
            padding: '12px 24px',
            borderRadius: '10px',
            border: 'none',
            background: 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)',
            color: '#ffffff',
            fontSize: '14px',
            fontWeight: 800,
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(246, 147, 34, 0.3)',
            whiteSpace: 'nowrap'
          }}
        >
          Enter Module 05 Code Lab &rarr;
        </button>
      </div>

    </div>
  );
};
