import React, { useState } from 'react';
import { GenericStudentRepositoryPortal } from './GenericStudentRepositoryPortal';

interface Day1Module5CodeWalkthroughProps {
  onPrev: () => void;
  onNextModule: () => void;
}

interface CodeLineExplanation {
  lineNum: number;
  code: string;
  category: 'enum' | 'interface' | 'generic' | 'class' | 'state' | 'jsx';
  summary: string;
  deepDive: string;
  runtimeEffect: string;
}

export const Day1Module5CodeWalkthrough: React.FC<Day1Module5CodeWalkthroughProps> = ({
  onPrev,
  onNextModule
}) => {
  // Walkthrough viewer state
  const [activeLine, setActiveLine] = useState<number>(3);
  const [visitedLines, setVisitedLines] = useState<Set<number>>(new Set([1, 2, 3]));
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const standaloneSourceCode = `import React, { useState, useMemo } from 'react';

// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 05: TypeScript Interfaces, Enums & Reusable Generics
// Extends Modules 1-4: Generic Repository pattern & WorkshopTrack Enum!
// ============================================================================

// 1. Enum Definition
export enum WorkshopTrack {
  FOUNDATIONS = 'Day 1: Foundations',
  REACT_CORE = 'Day 2: React Core',
  ROUTING_API = 'Day 3: Routing & REST APIs',
  ADVANCED_UI = 'Day 4: Advanced UI & Hooks',
  PRODUCTION = 'Day 5: Production & Capstone'
}

// 2. Generic Constraint Interface
export interface Identifiable {
  id: string;
}

// 3. Domain Entity implementing Generic Constraint
export interface StudentRecord extends Identifiable {
  name: string;
  department: string;
  track: WorkshopTrack;
  attendance: number;
}

// 4. Generic Paginated Container Interface
export interface PaginatedResult<T> {
  items: T[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  totalPages: number;
}

// 5. In-Memory Generic Repository Class
export class GenericRepository<T extends Identifiable> {
  private records: Map<string, T> = new Map();

  constructor(initialItems: T[] = []) {
    initialItems.forEach(item => this.insert(item));
  }

  public insert(item: T): void {
    this.records.set(item.id, item);
  }

  public getAll(): T[] {
    return Array.from(this.records.values());
  }

  public paginate(page: number, pageSize: number): PaginatedResult<T> {
    const all = this.getAll();
    const startIndex = (page - 1) * pageSize;
    const paginatedItems = all.slice(startIndex, startIndex + pageSize);

    return {
      items: paginatedItems,
      totalCount: all.length,
      currentPage: page,
      pageSize,
      totalPages: Math.max(1, Math.ceil(all.length / pageSize))
    };
  }
}
`;

  // Line-by-line detailed explanation dictionary
  const codeLines: CodeLineExplanation[] = [
    {
      lineNum: 1,
      code: "import React, { useState, useMemo } from 'react';",
      category: 'generic',
      summary: 'Import React runtime, useState, and useMemo optimization hooks',
      deepDive: 'useMemo memoizes the GenericRepository instance so in-memory records persist across component re-renders.',
      runtimeEffect: 'Hooks registered in React fiber tree.'
    },
    {
      lineNum: 2,
      code: "// 1. Enum Definition",
      category: 'enum',
      summary: 'Header comment introducing domain enums',
      deepDive: 'TypeScript Enums create real runtime JavaScript objects containing key-value pairs.',
      runtimeEffect: 'Comments stripped during build.'
    },
    {
      lineNum: 3,
      code: "export enum WorkshopTrack {",
      category: 'enum',
      summary: 'Declare WorkshopTrack string enum',
      deepDive: 'Assigns semantic strings to enum constants, making console debugging and UI labels human-readable.',
      runtimeEffect: 'Emits a JavaScript IIFE function that assigns properties to a WorkshopTrack object.'
    },
    {
      lineNum: 4,
      code: "  FOUNDATIONS = 'Day 1: Foundations',",
      category: 'enum',
      summary: 'WorkshopTrack member for Day 1',
      deepDive: 'Constant key FOUNDATIONS maps to string value.',
      runtimeEffect: 'WorkshopTrack["FOUNDATIONS"] = "Day 1: Foundations".'
    },
    {
      lineNum: 5,
      code: "  REACT_CORE = 'Day 2: React Core',",
      category: 'enum',
      summary: 'WorkshopTrack member for Day 2',
      deepDive: 'Enumerated value for React core curriculum.',
      runtimeEffect: 'WorkshopTrack["REACT_CORE"] = "Day 2: React Core".'
    },
    {
      lineNum: 6,
      code: "  ROUTING_API = 'Day 3: Routing & REST APIs',",
      category: 'enum',
      summary: 'WorkshopTrack member for Day 3',
      deepDive: 'Enumerated value for Routing & REST APIs.',
      runtimeEffect: 'WorkshopTrack["ROUTING_API"] registered.'
    },
    {
      lineNum: 7,
      code: "}",
      category: 'enum',
      summary: 'Close enum definition',
      deepDive: 'Finalizes the WorkshopTrack runtime object.',
      runtimeEffect: 'Object frozen and exported.'
    },
    {
      lineNum: 8,
      code: "// 2. Generic Constraint Interface",
      category: 'interface',
      summary: 'Header comment introducing Identifiable contract',
      deepDive: 'Establishes the minimal interface needed for entities to be stored and indexed.',
      runtimeEffect: 'Comments stripped.'
    },
    {
      lineNum: 9,
      code: "export interface Identifiable {",
      category: 'interface',
      summary: 'Declare Identifiable interface',
      deepDive: 'Declares a single id: string contract. Any generic parameter <T extends Identifiable> will guarantee this id exists.',
      runtimeEffect: 'Interface registered in TypeScript compiler symbol table.'
    },
    {
      lineNum: 10,
      code: "  id: string;",
      category: 'interface',
      summary: 'Unique primary identifier string',
      deepDive: 'Used as the key in Map<string, T> storage.',
      runtimeEffect: 'Guarantees non-nullable string identifier.'
    },
    {
      lineNum: 11,
      code: "}",
      category: 'interface',
      summary: 'Close Identifiable interface',
      deepDive: 'Interface definition finalized.',
      runtimeEffect: 'Zero runtime byte footprint.'
    },
    {
      lineNum: 12,
      code: "// 3. Domain Entity implementing Generic Constraint",
      category: 'interface',
      summary: 'Header comment for StudentRecord entity',
      deepDive: 'Demonstrates interface extension in TypeScript.',
      runtimeEffect: 'Comments stripped.'
    },
    {
      lineNum: 13,
      code: "export interface StudentRecord extends Identifiable {",
      category: 'interface',
      summary: 'StudentRecord interface inheriting from Identifiable',
      deepDive: 'Inherits id: string and adds domain-specific student properties (name, department, track, attendance).',
      runtimeEffect: 'Extends AST contract.'
    },
    {
      lineNum: 14,
      code: "  name: string;",
      category: 'interface',
      summary: 'Student legal name',
      deepDive: 'String primitive type.',
      runtimeEffect: 'Type validation enforced.'
    },
    {
      lineNum: 15,
      code: "  department: string;",
      category: 'interface',
      summary: 'Engineering department branch',
      deepDive: 'Department identifier.',
      runtimeEffect: 'Type validation enforced.'
    },
    {
      lineNum: 16,
      code: "  track: WorkshopTrack;",
      category: 'interface',
      summary: 'Enrolled workshop track typed with enum',
      deepDive: 'Guarantees track matches one of the WorkshopTrack enum constants.',
      runtimeEffect: 'Prevents invalid track assignments.'
    },
    {
      lineNum: 17,
      code: "  attendance: number;",
      category: 'interface',
      summary: 'Attendance percentage',
      deepDive: 'Inherited from Modules 1-4 student model.',
      runtimeEffect: 'Numeric validation.'
    },
    {
      lineNum: 18,
      code: "}",
      category: 'interface',
      summary: 'Close StudentRecord interface',
      deepDive: 'StudentRecord contract complete.',
      runtimeEffect: 'Contract registered.'
    },
    {
      lineNum: 19,
      code: "// 4. Generic Paginated Container Interface",
      category: 'generic',
      summary: 'Header comment for generic pagination container',
      deepDive: 'Defines the universal shipping container for paginated data.',
      runtimeEffect: 'Comments stripped.'
    },
    {
      lineNum: 20,
      code: "export interface PaginatedResult<T> {",
      category: 'generic',
      summary: 'Declare generic PaginatedResult with type parameter <T>',
      deepDive: 'T can be replaced with StudentRecord, Course, Book, or Transaction without altering pagination mechanics.',
      runtimeEffect: 'Generic AST template instantiated.'
    },
    {
      lineNum: 21,
      code: "  items: T[];",
      category: 'generic',
      summary: 'Array of generic items T',
      deepDive: 'Guarantees that items will strictly contain instances of type T with full auto-complete.',
      runtimeEffect: 'Array type enforced.'
    },
    {
      lineNum: 22,
      code: "  totalCount: number;",
      category: 'generic',
      summary: 'Total record count in repository',
      deepDive: 'Used to calculate total pages and display summary metrics.',
      runtimeEffect: 'Numeric metric.'
    },
    {
      lineNum: 23,
      code: "  currentPage: number;",
      category: 'generic',
      summary: 'Active page index',
      deepDive: '1-indexed page pointer.',
      runtimeEffect: 'Active pagination cursor.'
    },
    {
      lineNum: 24,
      code: "  pageSize: number;",
      category: 'generic',
      summary: 'Items per page threshold',
      deepDive: 'Controls slice window size.',
      runtimeEffect: 'Slice boundary.'
    },
    {
      lineNum: 25,
      code: "  totalPages: number;",
      category: 'generic',
      summary: 'Calculated ceiling of totalCount / pageSize',
      deepDive: 'Guarantees next/prev boundary conditions.',
      runtimeEffect: 'Boundary guard.'
    },
    {
      lineNum: 26,
      code: "}",
      category: 'generic',
      summary: 'Close PaginatedResult interface',
      deepDive: 'Paginated container finalized.',
      runtimeEffect: 'Contract registered.'
    },
    {
      lineNum: 27,
      code: "// 5. In-Memory Generic Repository Class",
      category: 'class',
      summary: 'Header comment for generic repository class',
      deepDive: 'Implements the enterprise Repository design pattern with generics.',
      runtimeEffect: 'Comments stripped.'
    },
    {
      lineNum: 28,
      code: "export class GenericRepository<T extends Identifiable> {",
      category: 'class',
      summary: 'Generic class constrained by Identifiable',
      deepDive: '<T extends Identifiable> allows the repository to safely call item.id when saving into Map<string, T>.',
      runtimeEffect: 'Emits a reusable JavaScript ES6 class constructor.'
    }
  ];

  const handleSelectLine = (num: number) => {
    setActiveLine(num);
    const updated = new Set(visitedLines);
    updated.add(num);
    setVisitedLines(updated);
    if (updated.size >= 12 && !isCompleted) {
      setIsCompleted(true);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(standaloneSourceCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const activeLineData = codeLines.find(l => l.lineNum === activeLine) || codeLines[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Banner */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '24px 30px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em', backgroundColor: '#fff7ed', padding: '4px 10px', borderRadius: '6px' }}>
              Day 1 &bull; Module 05 Interactive Code Lab
            </span>
            <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Reusable Generics &amp; Enums</span>
          </div>
          <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>
            Generic Repository &amp; Paginated Container: Line-by-Line Inspector
          </h2>
          <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
            Click each line on the left to inspect generic constraints &lt;T extends Identifiable&gt; and test live pagination on the right.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button
            onClick={handleCopyCode}
            style={{
              padding: '9px 16px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              backgroundColor: copied ? '#ecfdf5' : '#ffffff',
              color: copied ? '#065f46' : '#334155',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            {copied ? '✅ Code Copied!' : '📋 Copy Standalone Code'}
          </button>
        </div>
      </div>

      {/* Two-Column Lab Workspace */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(460px, 1fr))',
        gap: '24px',
        alignItems: 'start'
      }}>
        
        {/* LEFT COLUMN: Interactive Code Viewer */}
        <div style={{
          backgroundColor: '#0f172a',
          borderRadius: '16px',
          padding: '20px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #334155', paddingBottom: '12px' }}>
            <span style={{ fontSize: '13px', color: '#38bdf8', fontWeight: 700, fontFamily: 'monospace' }}>
              📁 src/GenericStudentRepositoryPortal.tsx (28 Lines)
            </span>
            <span style={{ fontSize: '11px', color: '#94a3b8', backgroundColor: '#1e293b', padding: '3px 8px', borderRadius: '4px' }}>
              Lines Explored: {visitedLines.size} / {codeLines.length}
            </span>
          </div>

          {/* Code Scroll Area */}
          <div style={{
            fontFamily: 'Consolas, Monaco, monospace',
            fontSize: '12.5px',
            lineHeight: '1.6',
            maxHeight: '460px',
            overflowY: 'auto',
            paddingRight: '6px'
          }}>
            {codeLines.map((line) => {
              const isSelected = activeLine === line.lineNum;
              const isVisited = visitedLines.has(line.lineNum);
              return (
                <div
                  key={line.lineNum}
                  onClick={() => handleSelectLine(line.lineNum)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '3px 8px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    backgroundColor: isSelected ? 'rgba(246, 147, 34, 0.35)' : 'transparent',
                    borderLeft: isSelected ? '3px solid #f69322' : '3px solid transparent',
                    color: isSelected ? '#ffffff' : isVisited ? '#e2e8f0' : '#94a3b8',
                    transition: 'all 0.1s ease'
                  }}
                >
                  <span style={{
                    width: '32px',
                    color: isSelected ? '#f69322' : '#64748b',
                    fontSize: '11px',
                    userSelect: 'none',
                    textAlign: 'right',
                    paddingRight: '12px'
                  }}>
                    {line.lineNum}
                  </span>
                  <span style={{
                    whiteSpace: 'pre',
                    color: line.code.startsWith('//')
                      ? '#64748b'
                      : line.code.includes('interface') || line.code.includes('enum ') || line.code.includes('class ')
                      ? '#f43f5e'
                      : line.code.includes('export') || line.code.includes('public')
                      ? '#38bdf8'
                      : isSelected ? '#ffffff' : '#cbd5e1'
                  }}>
                    {line.code}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Deep Dive Card for Selected Line */}
          <div style={{
            backgroundColor: '#1e293b',
            borderRadius: '12px',
            padding: '16px 20px',
            border: '1px solid #334155',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Line {activeLineData.lineNum} Analysis &bull; {activeLineData.category.toUpperCase()}
              </span>
              <span style={{ fontSize: '11px', color: '#a3e635', backgroundColor: 'rgba(163, 230, 53, 0.1)', padding: '2px 8px', borderRadius: '4px' }}>
                Strict Generic Safety
              </span>
            </div>

            <h4 style={{ fontSize: '14.5px', fontWeight: 800, color: '#f8fafc', margin: 0 }}>
              {activeLineData.summary}
            </h4>

            <p style={{ fontSize: '13px', color: '#cbd5e1', lineHeight: '1.5', margin: 0 }}>
              {activeLineData.deepDive}
            </p>

            <div style={{
              backgroundColor: '#0f172a',
              borderRadius: '6px',
              padding: '8px 12px',
              borderLeft: '3px solid #2563eb',
              fontSize: '12px',
              color: '#f8fafc'
            }}>
              <strong style={{ color: '#38bdf8' }}>Runtime Effect:</strong> {activeLineData.runtimeEffect}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Live Output Sandbox */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Live Component Render */}
          <GenericStudentRepositoryPortal />

          {/* Module 5 Mastery Milestone */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            padding: '20px 24px',
            border: '1px solid #e2e8f0',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a' }}>
                Module 05 Code Lab Mastery
              </span>
              <span style={{ fontSize: '12px', fontWeight: 700, color: isCompleted ? '#059669' : '#f69322' }}>
                {isCompleted ? '🏆 Milestone Achieved!' : `${visitedLines.size}/12 Lines Inspected`}
              </span>
            </div>

            <div style={{ height: '6px', borderRadius: '3px', backgroundColor: '#f1f5f9', overflow: 'hidden' }}>
              <div style={{
                height: '100%',
                width: `${Math.min(100, (visitedLines.size / 12) * 100)}%`,
                backgroundColor: isCompleted ? '#10b981' : '#f69322',
                transition: 'width 0.3s ease'
              }} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
              <button
                onClick={onPrev}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#ffffff',
                  color: '#475569',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                &larr; Back to Module 05 Concept
              </button>

              <button
                onClick={onNextModule}
                style={{
                  padding: '8px 20px',
                  borderRadius: '8px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)',
                  color: '#ffffff',
                  fontSize: '13px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px rgba(246, 147, 34, 0.25)'
                }}
              >
                Next Module (Module 06) &rarr;
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
