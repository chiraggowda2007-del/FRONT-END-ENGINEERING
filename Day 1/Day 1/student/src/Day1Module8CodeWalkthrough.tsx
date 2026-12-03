import React, { useState } from 'react';
import { GitWorkflowSimulator } from './GitWorkflowSimulator';

interface Day1Module8CodeWalkthroughProps {
  onPrev: () => void;
  onNextModule: () => void;
}

interface CodeLineExplanation {
  lineNum: number;
  code: string;
  category: 'interface' | 'commit' | 'branch' | 'workflow' | 'merge';
  summary: string;
  deepDive: string;
  runtimeEffect: string;
}

export const Day1Module8CodeWalkthrough: React.FC<Day1Module8CodeWalkthroughProps> = ({
  onPrev,
  onNextModule
}) => {
  // Walkthrough viewer state
  const [activeLine, setActiveLine] = useState<number>(3);
  const [visitedLines, setVisitedLines] = useState<Set<number>>(new Set([1, 2, 3]));
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const standaloneSourceCode = `// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 08: Git Version Control: Branching, Pull Requests & GitHub
// Extends Modules 1-7: Full Git commit history tracking our Student Portal!
// ============================================================================

export interface GitCommit {
  hash: string;
  type: 'feat' | 'fix' | 'docs' | 'refactor' | 'test' | 'chore';
  scope?: string;
  message: string;
  author: string;
  timestamp: string;
  branch: string;
}

export const conventionalCommitGuide = [
  "feat(tracker): implement student attendance tracker (Mod 01)",
  "feat(directory): add immutable multi-student roster (Mod 02)",
  "feat(async): add cloud API fetch with error handling (Mod 03)",
  "feat(types): enforce TypeScript structural contracts (Mod 04)",
  "feat(generics): implement GenericRepository & PaginatedResult (Mod 05)",
  "chore(tooling): configure package.json & SemVer ranges (Mod 06)",
  "chore(vite): configure lightning HMR and path aliases (Mod 07)"
];

console.log('--- Conventional Commit Specifications ---');
conventionalCommitGuide.forEach(c => console.log('✓', c));
`;

  // Line-by-line detailed explanation dictionary
  const codeLines: CodeLineExplanation[] = [
    {
      lineNum: 1,
      code: "// Day 1 - Module 08: Git & GitHub Enterprise Standards",
      category: 'workflow',
      summary: 'Header comment introducing Git and GitHub enterprise practices',
      deepDive: 'Covers branching strategies, Conventional Commits, Pull Request workflows, and merge conflict resolution.',
      runtimeEffect: 'Comments stripped during build.'
    },
    {
      lineNum: 2,
      code: "// 1. Git Commit Contract",
      category: 'interface',
      summary: 'Header comment for Git commit interface',
      deepDive: 'Provides strong typing for Git commit objects.',
      runtimeEffect: 'Comments stripped.'
    },
    {
      lineNum: 3,
      code: "export interface GitCommit {",
      category: 'interface',
      summary: 'Declare GitCommit interface',
      deepDive: 'Defines the structural contract for Git commits including hash, type, scope, author, and branch.',
      runtimeEffect: 'Contract registered in compiler AST.'
    },
    {
      lineNum: 4,
      code: "  hash: string;",
      category: 'interface',
      summary: 'Cryptographic SHA-1 or SHA-256 commit hash',
      deepDive: 'Uniquely identifies a commit snapshot in Git object database (e.g. "a1b2c3d").',
      runtimeEffect: 'Unique identifier string.'
    },
    {
      lineNum: 5,
      code: "  type: 'feat' | 'fix' | 'docs' | 'refactor' | 'test' | 'chore';",
      category: 'commit',
      summary: 'Conventional commit type literal union',
      deepDive: 'Restricts commit type to standard categories for automated changelog generation.',
      runtimeEffect: 'Compile-time union enforcement.'
    },
    {
      lineNum: 6,
      code: "  scope?: string;",
      category: 'commit',
      summary: 'Optional module scope identifier',
      deepDive: 'Specifies which section of the project was modified (e.g. "tracker", "async", "vite").',
      runtimeEffect: 'Optional string property.'
    },
    {
      lineNum: 7,
      code: "  message: string;",
      category: 'commit',
      summary: 'Imperative, present-tense description',
      deepDive: 'Concise summary of the change without trailing period.',
      runtimeEffect: 'Commit description.'
    },
    {
      lineNum: 8,
      code: "  author: string;",
      category: 'commit',
      summary: 'Engineer name or Git user identity',
      deepDive: 'Records author attribution for git blame and code review.',
      runtimeEffect: 'Author string.'
    },
    {
      lineNum: 9,
      code: "  timestamp: string;",
      category: 'commit',
      summary: 'Commit timestamp',
      deepDive: 'Used to sort commit logs chronologically.',
      runtimeEffect: 'Timestamp string.'
    },
    {
      lineNum: 10,
      code: "  branch: string;",
      category: 'branch',
      summary: 'Branch pointer where commit was recorded',
      deepDive: 'Identifies feature branch vs main branch lineage.',
      runtimeEffect: 'Branch indicator.'
    },
    {
      lineNum: 11,
      code: "}",
      category: 'interface',
      summary: 'Close GitCommit interface',
      deepDive: 'Finalizes the commit schema.',
      runtimeEffect: 'Zero runtime byte footprint.'
    },
    {
      lineNum: 12,
      code: "// 2. Conventional Commit Guide linking Modules 1-7",
      category: 'commit',
      summary: 'Header comment for historical workshop commits',
      deepDive: 'Maps the entire workshop progression into formal conventional commit history.',
      runtimeEffect: 'Comments stripped.'
    },
    {
      lineNum: 13,
      code: "export const conventionalCommitGuide = [",
      category: 'commit',
      summary: 'Declare conventional commit array',
      deepDive: 'Array of verified conventional commit strings.',
      runtimeEffect: 'Array allocated in memory.'
    },
    {
      lineNum: 14,
      code: '  "feat(tracker): implement student attendance tracker (Mod 01)",',
      category: 'commit',
      summary: 'Module 1 feature commit',
      deepDive: 'Documents initial single-student component architecture.',
      runtimeEffect: 'Commit record 1.'
    },
    {
      lineNum: 15,
      code: '  "feat(directory): add immutable multi-student roster (Mod 02)",',
      category: 'commit',
      summary: 'Module 2 feature commit',
      deepDive: 'Documents immutable multi-student array operations.',
      runtimeEffect: 'Commit record 2.'
    },
    {
      lineNum: 16,
      code: '  "feat(async): add cloud API fetch with error handling (Mod 03)",',
      category: 'commit',
      summary: 'Module 3 feature commit',
      deepDive: 'Documents asynchronous promises and error boundaries.',
      runtimeEffect: 'Commit record 3.'
    },
    {
      lineNum: 17,
      code: '  "feat(types): enforce TypeScript structural contracts (Mod 04)",',
      category: 'commit',
      summary: 'Module 4 feature commit',
      deepDive: 'Documents strict TypeScript structural typing and type guards.',
      runtimeEffect: 'Commit record 4.'
    },
    {
      lineNum: 18,
      code: '  "feat(generics): implement GenericRepository & PaginatedResult (Mod 05)",',
      category: 'commit',
      summary: 'Module 5 feature commit',
      deepDive: 'Documents reusable generics and enum workshop tracks.',
      runtimeEffect: 'Commit record 5.'
    },
    {
      lineNum: 19,
      code: '  "chore(tooling): configure package.json & SemVer ranges (Mod 06)",',
      category: 'commit',
      summary: 'Module 6 chore commit',
      deepDive: 'Documents dependency management and lockfile pinning.',
      runtimeEffect: 'Commit record 6.'
    },
    {
      lineNum: 20,
      code: '  "chore(vite): configure lightning HMR and path aliases (Mod 07)"',
      category: 'commit',
      summary: 'Module 7 chore commit',
      deepDive: 'Documents lightning HMR and path alias setup.',
      runtimeEffect: 'Commit record 7.'
    },
    {
      lineNum: 21,
      code: "];",
      category: 'commit',
      summary: 'Close commit guide array',
      deepDive: 'Finalizes the commit guide array.',
      runtimeEffect: 'Array exported.'
    },
    {
      lineNum: 22,
      code: "// 3. Console Verification Log",
      category: 'workflow',
      summary: 'Header comment for console verification',
      deepDive: 'Prints execution milestones to developer tools.',
      runtimeEffect: 'Comments stripped.'
    },
    {
      lineNum: 23,
      code: "console.log('--- Conventional Commit Specifications ---');",
      category: 'workflow',
      summary: 'Log section header to developer console',
      deepDive: 'Prints audit header.',
      runtimeEffect: 'Outputs header string in console.'
    },
    {
      lineNum: 24,
      code: "conventionalCommitGuide.forEach(c => console.log('✓', c));",
      category: 'workflow',
      summary: 'Iterate and log each verified commit',
      deepDive: 'Loops over commit guide and logs verified output to console.',
      runtimeEffect: 'Outputs 7 verified commit lines in developer tools.'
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%', boxSizing: 'border-box' }}>
      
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
              Day 1 &bull; Module 08 Interactive Code Lab
            </span>
            <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Git Branching &amp; Pull Request Workflows</span>
          </div>
          <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>
            Git History &amp; Pull Requests: Line-by-Line Code Inspector
          </h2>
          <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
            Click each line on the left to inspect Git commit contracts, Conventional Commit standards, and test the live Git studio on the right.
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
              📁 src/git_workflow_checklist.ts (24 Lines)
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
                      : line.code.includes('interface') || line.code.includes('const')
                      ? '#f43f5e'
                      : line.code.includes('export')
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
                Git Standard Compliant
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
          <GitWorkflowSimulator />

          {/* Module 8 Mastery Milestone */}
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
                Module 08 Code Lab Mastery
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
                &larr; Back to Module 08 Concept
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
                Next Module (Module 09) &rarr;
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
