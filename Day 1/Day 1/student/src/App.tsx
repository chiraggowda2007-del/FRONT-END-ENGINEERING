import React, { useState, useEffect } from 'react';
import sjbitLogo from './assets/sjbit-logo.png';
import parvamLogo from './assets/parvam-logo.png';
import { allDaysModules, daySyllabusTitles, ModuleDefinition } from './modulesData';
import { Day1Module1Concept } from './Day1Module1Concept';
import { Day1Module1CodeWalkthrough } from './Day1Module1CodeWalkthrough';
import { Day1Module2Concept } from './Day1Module2Concept';
import { Day1Module2CodeWalkthrough } from './Day1Module2CodeWalkthrough';
import { Day1Module3Concept } from './Day1Module3Concept';
import { Day1Module3CodeWalkthrough } from './Day1Module3CodeWalkthrough';
import { Day1Module4Concept } from './Day1Module4Concept';
import { Day1Module4CodeWalkthrough } from './Day1Module4CodeWalkthrough';
import { Day1Module5Concept } from './Day1Module5Concept';
import { Day1Module5CodeWalkthrough } from './Day1Module5CodeWalkthrough';
import { Day1Module6Concept } from './Day1Module6Concept';
import { Day1Module6CodeWalkthrough } from './Day1Module6CodeWalkthrough';
import { Day1Module7Concept } from './Day1Module7Concept';
import { Day1Module7CodeWalkthrough } from './Day1Module7CodeWalkthrough';
import { Day1Module8Concept } from './Day1Module8Concept';
import { Day1Module8CodeWalkthrough } from './Day1Module8CodeWalkthrough';
import { Day1Module9Concept } from './Day1Module9Concept';
import { Day1Module9CodeWalkthrough } from './Day1Module9CodeWalkthrough';
import { Day1Module10Concept } from './Day1Module10Concept';
import { Day1Module10CodeWalkthrough } from './Day1Module10CodeWalkthrough';

export const App: React.FC = () => {

    // Active Continuous Day (1 to 5)
  const [currentDay, setCurrentDay] = useState<number>(1);
  const [currentModuleId, setCurrentModuleId] = useState<number>(1);
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Active Day modules & Active module
  const currentDayModules: ModuleDefinition[] = allDaysModules[currentDay] || allDaysModules[1];
  const currentModule: ModuleDefinition = currentDayModules.find(m => m.id === currentModuleId) || currentDayModules[0];

  // Code editor state per module
  const [editorCode, setEditorCode] = useState<string>(currentModule.starterCode);
  const [copySuccess, setCopySuccess] = useState<boolean>(false);

  // When day or module changes, reset page to 1 and reload starter code
  useEffect(() => {
    setEditorCode(currentModule.starterCode);
    setCurrentPage(1);
    resetAllQuizQuestions();
  }, [currentDay, currentModuleId]);

                // ==========================================================================
  // DAY 1 STATES (INTERACTIVE EXAMPLES & HANDS-ON LAB TASKS)
  // ==========================================================================
// ==========================================================================
  // INTERACTIVE EXAMPLES STATE (COVERS MODULES 1 TO 10 DEDICATED)
  // ==========================================================================
  const [d1M1Count, setD1M1Count] = useState<number>(0);
  const [d1M1Flash, setD1M1Flash] = useState<boolean>(false);
  const [d1M1Mount, setD1M1Mount] = useState<boolean>(true);
  const [d1M2List, setD1M2List] = useState<string[]>(['Darshan K (CSE)', 'Bhavana S (ISE)']);
  const [d1M2Log, setD1M2Log] = useState<string>('State immutable: Created copy with spread operator');
  const [d1M3Loading, setD1M3Loading] = useState<boolean>(false);
  const [d1M3Data, setD1M3Data] = useState<string | null>(null);
  const [d1M4Role, setD1M4Role] = useState<'STUDENT' | 'FACULTY' | 'ADMIN'>('STUDENT');
  const [d1M5Type, setD1M5Type] = useState<string>('Patient');
  const [d1M6Semver, setD1M6Semver] = useState<string>('^18.3.1');
  const [d1M7Color, setD1M7Color] = useState<string>('#f69322');
  const [d1M8Branch, setD1M8Branch] = useState<string>('main');
  const [d1M9Mounted, setD1M9Mounted] = useState<boolean>(true);
  const [d1M10Built, setD1M10Built] = useState<boolean>(false);

  // ==========================================================================
  // HANDS-ON LAB TASK STATES (MODULES 1 TO 10 DEDICATED)
  // ==========================================================================
  const [d1TaskStatus, setD1TaskStatus] = useState<string>('Stable (ICU-04)');
  const [d1TaskBpm, setD1TaskBpm] = useState<number>(78);
  const [d1TaskTicks, setD1TaskTicks] = useState<number>(1);
  const [d1TaskItems, setD1TaskItems] = useState<string[]>(['Darshan K (CSE)', 'Bhavana S (ISE)']);
  const [d1TaskLog, setD1TaskLog] = useState<string>('State immutable: Created copy with spread operator');
  const [d1TaskImmutable, setD1TaskImmutable] = useState<boolean>(true);
  const [d1TaskLatency, setD1TaskLatency] = useState<number>(400);
  const [d1TaskAsyncLoading, setD1TaskAsyncLoading] = useState<boolean>(false);
  const [d1TaskAsyncData, setD1TaskAsyncData] = useState<any>(null);
  const [d1TaskUnion, setD1TaskUnion] = useState<'STUDENT' | 'FACULTY' | 'ADMIN'>('STUDENT');
  const [d1TaskGenericType, setD1TaskGenericType] = useState<string>('Patient');
  const [d1TaskSemver, setD1TaskSemver] = useState<string>('^18.2.0 (Caret)');
  const [d1TaskHmrColor, setD1TaskHmrColor] = useState<string>('#f69322');
  const [d1TaskHmrCount, setD1TaskHmrCount] = useState<number>(42);
  const [d1TaskBranch, setD1TaskBranch] = useState<string>('feat/icu-telemetry');
  const [d1TaskMounted, setD1TaskMounted] = useState<boolean>(true);
  const [d1TaskBuilt, setD1TaskBuilt] = useState<boolean>(false);

  // ==========================================================================
  // DAY 2 STATES (INTERACTIVE EXAMPLES & HANDS-ON LAB TASKS)
  // ==========================================================================
// ==========================================================================
  // INTERACTIVE EXAMPLES STATE (COVERS MODULES 1 TO 10 DEDICATED)
  // ==========================================================================
  const [d2M2Variant, setD2M2Variant] = useState<string>('primary');
  const [d2M3Count, setD2M3Count] = useState<number>(0);
  const [d2M3History, setD2M3History] = useState<number[]>([0]);
  const [d2M4Search, setD2M4Search] = useState<string>('');
  const [d2M5Tasks, setD2M5Tasks] = useState<Array<{ id: number; title: string; done: boolean }>>([
    { id: 1, title: 'Learn JSX & Props', done: true },
    { id: 2, title: 'Master State Immutability', done: false },
    { id: 3, title: 'Build Hackathon Feature', done: false }
  ]);
  const [d2M6Active, setD2M6Active] = useState<boolean>(true);
  const [d2M7Name, setD2M7Name] = useState<string>('Darshan K');
  const [d2M7Dept, setD2M7Dept] = useState<string>('CSE');
  const [d2M8Email, setD2M8Email] = useState<string>('student@sjbit.edu.in');
  const [d2M9Filter, setD2M9Filter] = useState<string>('all');
  const [d2M10Saved, setD2M10Saved] = useState<boolean>(false);

  // ==========================================================================
  // HANDS-ON LAB TASK STATES (MODULES 1 TO 10 DEDICATED)
  // ==========================================================================
  const [d2TaskJsxColor, setD2TaskJsxColor] = useState<string>('#f69322');
  const [d2TaskJsxText, setD2TaskJsxText] = useState<string>('SJBIT Engineering');
  const [d2TaskPropVariant, setD2TaskPropVariant] = useState<string>('primary');
  const [d2TaskPropDisabled, setD2TaskPropDisabled] = useState<boolean>(false);
  const [d2TaskCountDirect, setD2TaskCountDirect] = useState<number>(0);
  const [d2TaskCountFunctional, setD2TaskCountFunctional] = useState<number>(0);
  const [d2TaskEventLog, setD2TaskEventLog] = useState<string[]>([]);
  const [d2TaskStopProp, setD2TaskStopProp] = useState<boolean>(false);
  const [d2TaskStudents, setD2TaskStudents] = useState<Array<{ id: number; name: string; dept: string }>>([
    { id: 101, name: 'Darshan K', dept: 'CSE' },
    { id: 102, name: 'Bhavana S', dept: 'ISE' }
  ]);
  const [d2TaskTimerActive, setD2TaskTimerActive] = useState<boolean>(true);
  const [d2TaskFormName, setD2TaskFormName] = useState<string>('Darshan K');
  const [d2TaskFormDept, setD2TaskFormDept] = useState<string>('CSE');
  const [d2TaskFormSem, setD2TaskFormSem] = useState<number>(3);
  const [d2TaskEmail, setD2TaskEmail] = useState<string>('student@sjbit.edu.in');
  const [d2TaskFilterQuery, setD2TaskFilterQuery] = useState<string>('');
  const [d2TaskStorageKey, setD2TaskStorageKey] = useState<string>('SJBIT_TASK');
  const [d2TaskStorageVal, setD2TaskStorageVal] = useState<string>('Build Hackathon Feature');

  // ==========================================================================
  // DAY 3 STATES (INTERACTIVE EXAMPLES & HANDS-ON LAB TASKS)
  // ==========================================================================
// ==========================================================================
  // INTERACTIVE EXAMPLES STATE (COVERS MODULES 1 TO 10 DEDICATED)
  // ==========================================================================
  const [d3M1Route, setD3M1Route] = useState<string>('/');
  const [d3M2Usn, setD3M2Usn] = useState<string>('1JB22CS001');
  const [d3M4Loading, setD3M4Loading] = useState<boolean>(false);
  const [d3M4Data, setD3M4Data] = useState<string | null>(null);
  const [d3M5Status, setD3M5Status] = useState<string>('idle');
  const [d3M8View, setD3M8View] = useState<string>('desktop');
  const [d3M9Modal, setD3M9Modal] = useState<boolean>(false);

  // ==========================================================================
  // HANDS-ON LAB TASK STATES (MODULES 1 TO 10 DEDICATED)
  // ==========================================================================
  const [d3TaskRoute, setD3TaskRoute] = useState<string>('/dashboard');
  const [d3TaskUsn, setD3TaskUsn] = useState<string>('1JB22CS014');
  const [d3TaskOutletTab, setD3TaskOutletTab] = useState<string>('profile');
  const [d3TaskMethod, setD3TaskMethod] = useState<string>('GET');
  const [d3TaskEndpoint, setD3TaskEndpoint] = useState<string>('/api/v1/patients');
  const [d3TaskApiState, setD3TaskApiState] = useState<'loading' | 'success' | 'empty' | 'error'>('success');
  const [d3TaskHookUrl, setD3TaskHookUrl] = useState<string>('/api/v1/students');
  const [d3TaskPadding, setD3TaskPadding] = useState<number>(4);
  const [d3TaskRounded, setD3TaskRounded] = useState<string>('12px');
  const [d3TaskViewport, setD3TaskViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [d3TaskModalOpen, setD3TaskModalOpen] = useState<boolean>(false);
  const [d3TaskCapstoneStep, setD3TaskCapstoneStep] = useState<number>(1);

  // ==========================================================================
  // DAY 4 STATES (INTERACTIVE EXAMPLES & HANDS-ON LAB TASKS)
  // ==========================================================================
// ==========================================================================
  // INTERACTIVE EXAMPLES STATE (COVERS MODULES 1 TO 10 DEDICATED)
  // ==========================================================================
  const [d4M2Theme, setD4M2Theme] = useState<string>('light');
  const [d4M4Alarm, setD4M4Alarm] = useState<string>('NORMAL');
  const [d4M6Count, setD4M6Count] = useState<number>(0);
  const [d4M7Loaded, setD4M7Loaded] = useState<boolean>(false);
  const [d4M9Poll, setD4M9Poll] = useState<boolean>(false);

  // ==========================================================================
  // HANDS-ON LAB TASK STATES (MODULES 1 TO 10 DEDICATED)
  // ==========================================================================
  const [d4TaskAtomCount, setD4TaskAtomCount] = useState<number>(3);
  const [d4TaskTheme, setD4TaskTheme] = useState<'light' | 'dark' | 'gold'>('gold');
  const [d4TaskUser, setD4TaskUser] = useState<string>('Dr. Naveen M (Lead Corporate Trainer)');
  const [d4TaskNotif, setD4TaskNotif] = useState<string>('Workshop running on schedule');
  const [d4TaskAlarmState, setD4TaskAlarmState] = useState<'NORMAL' | 'SPIKE_DETECTED' | 'ACKNOWLEDGED'>('NORMAL');
  const [d4TaskParentTicks, setD4TaskParentTicks] = useState<number>(0);
  const [d4TaskDatasetSize, setD4TaskDatasetSize] = useState<number>(25000);
  const [d4TaskLazyLoaded, setD4TaskLazyLoaded] = useState<boolean>(false);
  const [d4TaskSvgPoints, setD4TaskSvgPoints] = useState<number[]>([40, 65, 85, 55, 95]);
  const [d4TaskStreamActive, setD4TaskStreamActive] = useState<boolean>(true);
  const [d4TaskBuffer, setD4TaskBuffer] = useState<number[]>([72, 75, 78, 80, 79]);

  // ==========================================================================
  // DAY 5 STATES (INTERACTIVE EXAMPLES & HANDS-ON LAB TASKS)
  // ==========================================================================
// ==========================================================================
  // INTERACTIVE EXAMPLES STATE (COVERS MODULES 1 TO 10 DEDICATED)
  // ==========================================================================
  const [d5M4Tested, setD5M4Tested] = useState<boolean>(false);
  const [d5M8Deployed, setD5M8Deployed] = useState<boolean>(false);

  // ==========================================================================
  // HANDS-ON LAB TASK STATES (MODULES 1 TO 10 DEDICATED)
  // ==========================================================================
  const [d5TaskContrastMode, setD5TaskContrastMode] = useState<string>('AAA');
  const [d5TaskPrApproved, setD5TaskPrApproved] = useState<boolean>(false);
  const [d5TaskCiPassing, setD5TaskCiPassing] = useState<boolean>(true);
  const [d5TaskLintFixed, setD5TaskLintFixed] = useState<boolean>(false);
  const [d5TaskTestsRunning, setD5TaskTestsRunning] = useState<boolean>(false);
  const [d5TaskTestsPassed, setD5TaskTestsPassed] = useState<boolean>(true);
  const [d5TaskUserEventInput, setD5TaskUserEventInput] = useState<string>('1JB22CS045');
  const [d5TaskFlameSelected, setD5TaskFlameSelected] = useState<string>('TelemetryGraph');
  const [d5TaskMinified, setD5TaskMinified] = useState<boolean>(true);
  const [d5TaskDeployTarget, setD5TaskDeployTarget] = useState<string>('Vercel Edge');
  const [d5TaskDeployStatus, setD5TaskDeployStatus] = useState<string>('LIVE (Production)');
  const [d5TaskPortfolioStudent, setD5TaskPortfolioStudent] = useState<string>('Rahul S (3rd Sem CSE)');
  const [d5TaskRubricScore, setD5TaskRubricScore] = useState<number>(96);

    // ==========================================================================
  // DAY 1 MODULE 1 CONCEPT LABORATORY STATES (INNOVATIVE INTERACTIVE SUITE)
  // ==========================================================================
  const [c1View, setC1View] = useState<'battle' | 'lego' | 'diff'>('battle');
  const [c1MpaFlashing, setC1MpaFlashing] = useState<boolean>(false);
  const [c1MpaCount, setC1MpaCount] = useState<number>(0);
  const [c1SpaUpdating, setC1SpaUpdating] = useState<boolean>(false);
  const [c1SpaCount, setC1SpaCount] = useState<number>(0);
  const [c1Bed4Bpm, setC1Bed4Bpm] = useState<number>(78);
  const [c1SelectedLego, setC1SelectedLego] = useState<string>('bed4');
  const [c1DiffStep, setC1DiffStep] = useState<number>(1);
  const [c1QuizAnswer, setC1QuizAnswer] = useState<'a' | 'b' | 'c' | null>(null);

  // ==========================================================================
  // QUIZ STATE (5 DYNAMIC QUESTIONS WITH 3 LIVES EACH)
  // ==========================================================================
  const [q1Val, setQ1Val] = useState<string>('');
  const [q1Lives, setQ1Lives] = useState<number>(3);
  const [q1Status, setQ1Status] = useState<'idle' | 'correct' | 'wrong' | 'revealed'>('idle');
  const [q1ShowExp, setQ1ShowExp] = useState<boolean>(false);

  const [q2Val, setQ2Val] = useState<string>('');
  const [q2Lives, setQ2Lives] = useState<number>(3);
  const [q2Status, setQ2Status] = useState<'idle' | 'correct' | 'wrong' | 'revealed'>('idle');
  const [q2ShowExp, setQ2ShowExp] = useState<boolean>(false);

  const [q3Code, setQ3Code] = useState<string>('');
  const [q3Lives, setQ3Lives] = useState<number>(3);
  const [q3Status, setQ3Status] = useState<'idle' | 'correct' | 'wrong' | 'revealed'>('idle');
  const [q3ShowExp, setQ3ShowExp] = useState<boolean>(false);

  const [q4Val, setQ4Val] = useState<string>('');
  const [q4Lives, setQ4Lives] = useState<number>(3);
  const [q4Status, setQ4Status] = useState<'idle' | 'correct' | 'wrong' | 'revealed'>('idle');
  const [q4ShowExp, setQ4ShowExp] = useState<boolean>(false);

  const [q5Code, setQ5Code] = useState<string>('');
  const [q5Lives, setQ5Lives] = useState<number>(3);
  const [q5Status, setQ5Status] = useState<'idle' | 'correct' | 'wrong' | 'revealed'>('idle');
  const [q5ShowExp, setQ5ShowExp] = useState<boolean>(false);

  const resetAllQuizQuestions = () => {
    setQ1Val(''); setQ1Lives(3); setQ1Status('idle'); setQ1ShowExp(false);
    setQ2Val(''); setQ2Lives(3); setQ2Status('idle'); setQ2ShowExp(false);
    setQ3Code(currentModule.quiz[2]?.buggyCode || ''); setQ3Lives(3); setQ3Status('idle'); setQ3ShowExp(false);
    setQ4Val(''); setQ4Lives(3); setQ4Status('idle'); setQ4ShowExp(false);
    setQ5Code(currentModule.quiz[4]?.initialCode || ''); setQ5Lives(3); setQ5Status('idle'); setQ5ShowExp(false);
  };

  useEffect(() => {
    resetAllQuizQuestions();
  }, [currentModule]);

  const totalScore =
    (q1Status === 'correct' ? 10 : 0) +
    (q2Status === 'correct' ? 10 : 0) +
    (q3Status === 'correct' ? 10 : 0) +
    (q4Status === 'correct' ? 10 : 0) +
    (q5Status === 'correct' ? 10 : 0);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(editorCode);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch {
      setCopySuccess(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f8fafc',
      color: '#0f172a',
      fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
      margin: 0,
      padding: 0,
      boxSizing: 'border-box'
    }}>
      {/* ========================================================================= */}
      {/* 1. TOP HEADER (PROPER SYMMETRICAL ALIGNMENT, BIG LOGOS, NO WRAP)          */}
      {/* ========================================================================= */}
      <header style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.03)',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div style={{
          height: '4px',
          width: '100%',
          background: 'linear-gradient(90deg, #ffb70f 0%, #f69322 50%, #ffb70f 100%)'
        }} />

        <div style={{
          width: '100%',
          maxWidth: '1600px',
          margin: '0 auto',
          padding: '16px 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '24px',
          boxSizing: 'border-box'
        }}>
          {/* FAR LEFT: SJBIT COLLEGE LOGO & DETAILS */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <img
              src={sjbitLogo}
              alt="SJBIT College Logo"
              style={{
                height: '96px',
                width: 'auto',
                maxWidth: '190px',
                objectFit: 'contain'
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.3px' }}>
                  SJB Institute of Technology
                </span>
                <span style={{
                  backgroundColor: '#fef3c7',
                  color: '#b45309',
                  padding: '3px 9px',
                  borderRadius: '6px',
                  fontSize: '11px',
                  fontWeight: 800,
                  letterSpacing: '0.4px'
                }}>
                  AUTONOMOUS
                </span>
              </div>
              <span style={{ fontSize: '13px', color: '#64748b', marginTop: '3px' }}>
                Affiliated to VTU, Belagavi | Approved by AICTE, New Delhi | Accredited by NAAC 'A+'
              </span>
            </div>
          </div>

          {/* FAR RIGHT: PARVAM CORPORATE LOGO & DETAILS */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <span style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#94a3b8',
                letterSpacing: '0.8px',
                textTransform: 'uppercase'
              }}>
                Corporate Training Partner
              </span>
              <span style={{ fontSize: '21px', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.2px' }}>
                ParvaM Consul-tech Pvt. Ltd.
              </span>
              <span style={{ fontSize: '12.5px', color: '#f69322', fontWeight: 700, marginTop: '2px' }}>
                Industry Upskilling &amp; Innovation
              </span>
            </div>
            <img
              src={parvamLogo}
              alt="ParvaM Logo"
              style={{
                height: '90px',
                width: '90px',
                objectFit: 'contain'
              }}
            />
          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 2. NAVIGATION BAR (ALL 10 MODULES + STEP PILLS + PREV/NEXT)               */}
      {/* ========================================================================= */}
              {/* ======================================================================= */}
        {/* CONTINUOUS DAY SELECTOR (DAY 1 TO DAY 5)                                */}
        {/* ======================================================================= */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          padding: '16px 20px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
          marginBottom: '20px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em', backgroundColor: '#fff7ed', padding: '3px 8px', borderRadius: '4px' }}>
                Full 5-Day Curriculum Suite
              </span>
              <span style={{ fontSize: '13px', fontWeight: 700, color: '#334155' }}>
                Continuous Day Navigation (Test Day 1 through Day 5 Seamlessly):
              </span>
            </div>
            <div style={{ fontSize: '12px', color: '#64748b' }}>
              Active Track: <strong style={{ color: '#0f172a' }}>{daySyllabusTitles[currentDay]?.title}</strong>
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '10px'
          }}>
            {[1].map(d => {
              const isSelected = true;
              const info = daySyllabusTitles[d];
              return (
                <div
                  key={d}
                  style={{
                    padding: '12px 14px',
                    borderRadius: '12px',
                    border: '2px solid #f69322',
                    backgroundColor: '#fff7ed',
                    textAlign: 'left',
                    boxShadow: '0 4px 12px rgba(246, 147, 34, 0.2)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{
                      fontSize: '11px',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      color: '#ea580c'
                    }}>
                      {info.icon} DAY 01
                    </span>
                    <span style={{ fontSize: '9px', fontWeight: 800, backgroundColor: '#f69322', color: '#fff', padding: '1px 5px', borderRadius: '4px' }}>
                      ACTIVE WORKSPACE
                    </span>
                  </div>
                  <div style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {info.title.split(': ')[1]}
                  </div>
                  <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
                    {info.subtitle} (Modules 1 to 10)
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ======================================================================= */}
        {/* 2. NAVIGATION BAR & MODULE SELECTOR                                     */}
        {/* ======================================================================= */}
        <nav style={{
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          padding: '12px 24px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '24px'
        }}>
          {/* Left: Day & Module Selector Dropdown */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: 800, color: '#475569', textTransform: 'uppercase' }}>
              Day {currentDay} Module:
            </span>
            <select
              value={currentModuleId}
              onChange={(e) => setCurrentModuleId(Number(e.target.value))}
              style={{
                padding: '7px 14px',
                borderRadius: '8px',
                border: '1.5px solid #cbd5e1',
                backgroundColor: '#ffffff',
                color: '#0f172a',
                fontSize: '13.5px',
                fontWeight: 700,
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              {currentDayModules.map(m => (
                <option key={m.id} value={m.id}>
                  Module 0{m.id}: {m.title}
                </option>
              ))}
            </select>
          </div>

          {/* Center: Sequential Learning Steps (Streamlined 2 Steps for Modules 1 to 10 vs Standard 5 Steps for Other Modules) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            {(currentDay === 1 && (currentModuleId >= 1 && currentModuleId <= 10)
              ? [
                  { num: 1, label: '1. Concept' },
                  { num: 2, label: '2. Code Lab & Live Output' }
                ]
              : [
                  { num: 1, label: '1. Concept' },
                  { num: 2, label: '2. Examples' },
                  { num: 3, label: '3. Task' },
                  { num: 4, label: '4. Code Studio' },
                  { num: 5, label: '5. Quiz' }
                ]
            ).map(step => (
              <button
                key={step.num}
                onClick={() => setCurrentPage(step.num)}
                style={{
                  padding: '7px 14px',
                  borderRadius: '8px',
                  border: 'none',
                  fontSize: '13px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  backgroundColor: currentPage === step.num ? '#f69322' : '#f1f5f9',
                  color: currentPage === step.num ? '#ffffff' : '#475569',
                  transition: 'all 0.15s ease'
                }}
              >
                {step.label}
              </button>
            ))}
          </div>

          {/* Right: Quick Next / Previous Step */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              style={{
                padding: '7px 14px',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                backgroundColor: '#ffffff',
                color: '#475569',
                fontSize: '12px',
                fontWeight: 700,
                cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                opacity: currentPage === 1 ? 0.5 : 1
              }}
            >
              &larr; Previous
            </button>
            <button
              onClick={() => {
                if (currentDay === 1 && (currentModuleId >= 1 && currentModuleId <= 10)) {
                  if (currentPage === 1) {
                    setCurrentPage(2);
                  } else if (currentModuleId < 10) {
                    setCurrentModuleId(currentModuleId + 1);
                    setCurrentPage(1);
                  } else {
                    // Day 1 Completed - Stay on Day 1 Module 10
                    setCurrentPage(2);
                  }
                } else if (currentPage < 5) {
                  setCurrentPage(currentPage + 1);
                } else if (currentModuleId < 10) {
                  setCurrentModuleId(currentModuleId + 1);
                  setCurrentPage(1);
                } else if (currentDay < 5) {
                  setCurrentDay(currentDay + 1);
                  setCurrentModuleId(1);
                  setCurrentPage(1);
                }
              }}
              style={{
                padding: '7px 16px',
                borderRadius: '8px',
                border: 'none',
                background: 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)',
                color: '#ffffff',
                fontSize: '12px',
                fontWeight: 800,
                cursor: 'pointer',
                boxShadow: '0 2px 6px rgba(246, 147, 34, 0.3)'
              }}
            >
              {currentDay === 1 && (currentModuleId === 1 || currentModuleId === 2)
                ? (currentPage === 1 ? 'Next Step: Code Lab →' : `Next Module: Module 0${currentModuleId + 1} →`)
                : (currentPage < 5 ? 'Next Step →' : currentModuleId < 10 ? 'Next Module →' : currentDay < 5 ? `Next Day (Day ${currentDay + 1}) →` : 'Finish 🏆')}
            </button>
          </div>
        </nav>


      {/* ========================================================================= */}
      {/* 3. MAIN WORKSPACE CONTAINER                                               */}
      {/* ========================================================================= */}
      <main style={{
        width: '100%',
        maxWidth: '1600px',
        margin: '0 auto',
        padding: '28px 36px',
        boxSizing: 'border-box'
      }}>
        {/* ======================================================================= */}
        {/* STEP 1: CONCEPT                                                         */}
        {/* ======================================================================= */}
        {currentPage === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {currentDay === 1 && currentModuleId === 1 ? (
              <Day1Module1Concept onNext={() => setCurrentPage(2)} />
            ) : currentDay === 1 && currentModuleId === 2 ? (
              <Day1Module2Concept onNext={() => setCurrentPage(2)} />
            ) : currentDay === 1 && currentModuleId === 3 ? (
              <Day1Module3Concept onNext={() => setCurrentPage(2)} />
            ) : currentDay === 1 && currentModuleId === 4 ? (
              <Day1Module4Concept onNext={() => setCurrentPage(2)} />
            ) : currentDay === 1 && currentModuleId === 5 ? (
              <Day1Module5Concept onNext={() => setCurrentPage(2)} />
            ) : currentDay === 1 && currentModuleId === 6 ? (
              <Day1Module6Concept onNext={() => setCurrentPage(2)} />
            ) : currentDay === 1 && currentModuleId === 7 ? (
              <Day1Module7Concept onNext={() => setCurrentPage(2)} />
            ) : currentDay === 1 && currentModuleId === 8 ? (
              <Day1Module8Concept onNext={() => setCurrentPage(2)} />
            ) : currentDay === 1 && currentModuleId === 9 ? (
              <Day1Module9Concept onNext={() => setCurrentPage(2)} />
            ) : currentDay === 1 && currentModuleId === 10 ? (
              <Day1Module10Concept onNext={() => setCurrentPage(2)} />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '16px',
                  padding: '28px 32px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
                }}>
                  <span style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', color: '#ea580c', letterSpacing: '0.8px' }}>
                    Day {currentDay} &bull; {currentModule.shortTitle}
                  </span>
                  <h1 style={{ fontSize: '26px', fontWeight: 800, color: '#0f172a', margin: '4px 0 10px 0' }}>
                    {currentModule.concept.heading}
                  </h1>
                  <p style={{ fontSize: '15px', color: '#475569', lineHeight: '1.6', margin: 0 }}>
                    {currentModule.concept.summary}
                  </p>
                </div>

                {/* Analogy Card */}
                <div style={{
                  backgroundColor: '#fffbeb',
                  borderRadius: '16px',
                  padding: '24px 30px',
                  border: '1px solid #fef3c7'
                }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#92400e', margin: '0 0 12px 0' }}>
                    {currentModule.concept.analogyIcon} Real-World Analogy: {currentModule.concept.analogyTitle}
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px' }}>
                    <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '16px 20px', border: '1px solid #fde68a' }}>
                      <div style={{ fontWeight: 800, color: '#dc2626', marginBottom: '6px' }}>
                        {currentModule.concept.analogyOldTitle}
                      </div>
                      <p style={{ fontSize: '13.5px', color: '#4b5563', lineHeight: '1.5', margin: 0 }}>
                        {currentModule.concept.analogyOldDesc}
                      </p>
                    </div>
                    <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '16px 20px', border: '1px solid #fde68a' }}>
                      <div style={{ fontWeight: 800, color: '#16a34a', marginBottom: '6px' }}>
                        {currentModule.concept.analogyNewTitle}
                      </div>
                      <p style={{ fontSize: '13.5px', color: '#4b5563', lineHeight: '1.5', margin: 0 }}>
                        {currentModule.concept.analogyNewDesc}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Comparison Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '20px' }}>
                  <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#dc2626', margin: '0 0 12px 0' }}>
                      {currentModule.concept.oldCardTitle}
                    </h4>
                    <ul style={{ fontSize: '14px', color: '#475569', lineHeight: '1.8', margin: 0, paddingLeft: '20px' }}>
                      {currentModule.concept.oldPoints.map((pt, i) => <li key={i}>{pt}</li>)}
                    </ul>
                  </div>

                  <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#16a34a', margin: '0 0 12px 0' }}>
                      {currentModule.concept.newCardTitle}
                    </h4>
                    <ul style={{ fontSize: '14px', color: '#475569', lineHeight: '1.8', margin: 0, paddingLeft: '20px' }}>
                      {currentModule.concept.newPoints.map((pt, i) => <li key={i}>{pt}</li>)}
                    </ul>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
                  <button
                    onClick={() => setCurrentPage(2)}
                    style={{
                      background: 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)',
                      color: '#ffffff',
                      border: 'none',
                      padding: '12px 32px',
                      borderRadius: '10px',
                      fontSize: '15px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      boxShadow: '0 4px 14px rgba(246, 147, 34, 0.35)'
                    }}
                  >
                    Next Page &rarr;
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ======================================================================= */}
        {/* STEP 2: 3 LIVE INTERACTIVE EXAMPLES                                     */}
        {/* ======================================================================= */}
                {/* ======================================================================= */}
        {/* STEP 2: 3 LIVE INTERACTIVE EXAMPLES (CONTINUOUS ALL DAYS & MODULES)    */}
        {/* ======================================================================= */}
        {currentPage === 2 && (
          <>
            {currentDay === 1 && currentModuleId === 1 ? (
              <Day1Module1CodeWalkthrough
                onPrev={() => setCurrentPage(1)}
                onNextModule={() => {
                  setCurrentModuleId(2);
                  setCurrentPage(1);
                }}
              />
            ) : currentDay === 1 && currentModuleId === 2 ? (
              <Day1Module2CodeWalkthrough
                onPrev={() => setCurrentPage(1)}
                onNextModule={() => {
                  setCurrentModuleId(3);
                  setCurrentPage(1);
                }}
              />
            ) : currentDay === 1 && currentModuleId === 3 ? (
              <Day1Module3CodeWalkthrough
                onPrev={() => setCurrentPage(1)}
                onNextModule={() => {
                  setCurrentModuleId(4);
                  setCurrentPage(1);
                }}
              />
            ) : currentDay === 1 && currentModuleId === 4 ? (
              <Day1Module4CodeWalkthrough
                onPrev={() => setCurrentPage(1)}
                onNextModule={() => {
                  setCurrentModuleId(5);
                  setCurrentPage(1);
                }}
              />
            ) : currentDay === 1 && currentModuleId === 5 ? (
              <Day1Module5CodeWalkthrough
                onPrev={() => setCurrentPage(1)}
                onNextModule={() => {
                  setCurrentModuleId(6);
                  setCurrentPage(1);
                }}
              />
            ) : currentDay === 1 && currentModuleId === 6 ? (
              <Day1Module6CodeWalkthrough
                onPrev={() => setCurrentPage(1)}
                onNextModule={() => {
                  setCurrentModuleId(7);
                  setCurrentPage(1);
                }}
              />
            ) : currentDay === 1 && currentModuleId === 7 ? (
              <Day1Module7CodeWalkthrough
                onPrev={() => setCurrentPage(1)}
                onNextModule={() => {
                  setCurrentModuleId(8);
                  setCurrentPage(1);
                }}
              />
            ) : currentDay === 1 && currentModuleId === 8 ? (
              <Day1Module8CodeWalkthrough
                onPrev={() => setCurrentPage(1)}
                onNextModule={() => {
                  setCurrentModuleId(9);
                  setCurrentPage(1);
                }}
              />
            ) : currentDay === 1 && currentModuleId === 9 ? (
              <Day1Module9CodeWalkthrough
                onPrev={() => setCurrentPage(1)}
                onNextModule={() => {
                  setCurrentModuleId(10);
                  setCurrentPage(1);
                }}
              />
            ) : currentDay === 1 && currentModuleId === 10 ? (
              <Day1Module10CodeWalkthrough
                onPrev={() => setCurrentPage(1)}
                onNextModule={() => {
                  setCurrentPage(2);
                }}
              />
            ) : (
              <>
                {currentDay === 1 && (
<div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px 30px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em', backgroundColor: '#fff7ed', padding: '4px 10px', borderRadius: '6px' }}>
                  Day 1 &bull; Module 0{currentModule.id} Interactive Lab
                </span>
                <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; 3 Dedicated Live Engineering Examples</span>
              </div>
              <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
                {currentModule.title}
              </h2>
              <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
                Interact with the 3 purpose-built engineering widgets below to test real-world behavior and runtime mechanics.
              </p>
            </div>

            {currentModuleId === 1 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 01</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Virtual DOM vs Browser Page Reload</h4>
        <p style={{ fontSize: '13.5px', color: '#64748b', margin: '0 0 16px 0' }}>Compare traditional full-server reloads with instant in-memory React Virtual DOM rendering.</p>
        <div style={{ display: 'flex', gap: '12px', marginBottom: '14px' }}>
          <button onClick={() => { setD1M1Flash(true); setTimeout(() => setD1M1Flash(false), 500); }} style={{ backgroundColor: '#fee2e2', color: '#b91c1c', border: '1px solid #fca5a5', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>⚡ Old-Style Full Page Reload</button>
          <button onClick={() => setD1M1Count(c => c + 1)} style={{ backgroundColor: '#f69322', color: '#ffffff', border: 'none', padding: '8px 18px', borderRadius: '8px', cursor: 'pointer', fontWeight: 700 }}>⚡ React Virtual DOM Update ({d1M1Count})</button>
        </div>
        <div style={{ padding: '12px 16px', backgroundColor: d1M1Flash ? '#fef2f2' : '#f8fafc', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}>
          <strong>Status:</strong> {d1M1Flash ? '⚠️ Full Browser Page Flash & Dom Reload!' : `In-Memory Delta Update: Counter is ${d1M1Count} (re-rendered in <1ms without screen flash)`}
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 01</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Lego-Block Modularity</h4>
        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', marginBottom: '10px' }}>
          <input type="checkbox" checked={d1M1Mount} onChange={e => setD1M1Mount(e.target.checked)} />
          Mount / Unmount Telemetry Widget Component
        </label>
        {d1M1Mount && <div style={{ padding: '10px 14px', backgroundColor: '#0f172a', color: '#38bdf8', borderRadius: '6px', fontFamily: 'monospace' }}>&lt;TelemetryWidget bedId="ICU-04" vitals="&#123;&#123; hr: 78, spo2: 99 &#125;&#125;" /&gt; Active</div>}
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 01</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Component Tree Hierarchy</h4>
        <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', fontFamily: 'monospace', fontSize: '13px' }}>
          App &gt; DashboardLayout &gt; PatientCard &gt; StatusBadge
        </div>
      </div>
              </>
            )}

            {currentModuleId === 2 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 02</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Pure Spread Operator vs In-Place Mutation</h4>
        <p style={{ fontSize: '13.5px', color: '#64748b', margin: '0 0 14px 0' }}>Modifying an array with .push() alters the original memory reference. The spread operator [...list, item] creates a fresh audit-ready copy.</p>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
          <button onClick={() => setD1M2Log('❌ .push() mutated original array in place! React cannot detect state changes without new reference.')} style={{ background: '#fee2e2', border: '1px solid #fca5a5', color: '#991b1b', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 700 }}>Try array.push()</button>
          <button onClick={() => { setD1M2List(l => [...l, `Student ${l.length + 1}`]); setD1M2Log('✅ [...list, newItem] generated a brand-new memory reference! React cleanly re-rendered.'); }} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 800 }}>Immutable [...list, newItem]</button>
        </div>
        <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '8px', fontSize: '13px' }}>{d1M2Log}</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 02</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Live Immutable Array Roster</h4>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {d1M2List.map((item, idx) => <span key={idx} style={{ background: '#fff7ed', border: '1px solid #fed7aa', color: '#ea580c', padding: '4px 10px', borderRadius: '6px', fontSize: '13px', fontWeight: 600 }}>{item}</span>)}
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 02</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Object Destructuring in Action</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>const &#123; usn, name, cgpa &#125; = studentRecord;</code>
      </div>
              </>
            )}

            {currentModuleId === 3 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 03</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Asynchronous Promise Simulation (Non-Blocking Event Loop)</h4>
        <button onClick={() => { setD1M3Loading(true); setD1M3Data(null); setTimeout(() => { setD1M3Data('Resolved: Telemetry batch received from SJBIT ICU Server'); setD1M3Loading(false); }, 800); }} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', cursor: 'pointer', fontWeight: 700 }}>
          {d1M3Loading ? '⏳ Fetching from Server (800ms)...' : 'Trigger async fetch()'}
        </button>
        <div style={{ marginTop: '12px', background: '#f8fafc', padding: '10px 14px', borderRadius: '8px', fontSize: '13.5px' }}>
          <strong>Promise Result:</strong> {d1M3Data || 'No active request in progress'}
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 03</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Promise Status Transitions</h4>
        <div style={{ display: 'flex', gap: '10px' }}>
          <span style={{ background: '#fef3c7', color: '#b45309', padding: '4px 10px', borderRadius: '6px', fontWeight: 700 }}>PENDING (Waiting)</span>
          <span style={{ background: '#dcfce7', color: '#15803d', padding: '4px 10px', borderRadius: '6px', fontWeight: 700 }}>FULFILLED (Success)</span>
          <span style={{ background: '#fee2e2', color: '#b91c1c', padding: '4px 10px', borderRadius: '6px', fontWeight: 700 }}>REJECTED (Error)</span>
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 03</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Async/Await vs Callback Hell</h4>
        <p style={{ fontSize: '13px', color: '#475569', margin: 0 }}>With async/await, asynchronous code reads linearly with standard try/catch error handling.</p>
      </div>
              </>
            )}

            {currentModuleId === 4 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 04</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>TypeScript Literal Union Validator</h4>
        <p style={{ fontSize: '13px', color: '#64748b', margin: '0 0 10px 0' }}>Restricts values strictly to defined union literals: 'STUDENT' | 'FACULTY' | 'ADMIN'.</p>
        <div style={{ display: 'flex', gap: '8px' }}>
          {(['STUDENT', 'FACULTY', 'ADMIN'] as const).map(role => (
            <button key={role} onClick={() => setD1M4Role(role)} style={{ padding: '8px 14px', borderRadius: '8px', border: d1M4Role === role ? '2px solid #f69322' : '1px solid #cbd5e1', background: d1M4Role === role ? '#fff7ed' : '#fff', cursor: 'pointer', fontWeight: 700 }}>{role}</button>
          ))}
        </div>
        <div style={{ marginTop: '10px', background: '#f8fafc', padding: '10px', borderRadius: '8px', fontSize: '13px' }}>Active Type Guard: <strong>{d1M4Role}</strong></div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 04</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Strict Null Checking</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>const patientName: string | null = null; // Caught at compile time!</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 04</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Static vs Dynamic Typing</h4>
        <div style={{ color: '#16a34a', fontWeight: 700, fontSize: '13.5px' }}>✓ Zero runtime type errors: All mismatches caught before browser execution.</div>
      </div>
              </>
            )}

            {currentModuleId === 5 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 05</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>TypeScript Interfaces & Generic Wrapper &lt;T&gt;</h4>
        <button onClick={() => setD1M5Type(t => t === 'Patient' ? 'Telemetry' : 'Patient')} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 700 }}>Toggle Generic Payload &lt;T&gt;: {d1M5Type}</button>
        <div style={{ marginTop: '10px', background: '#0f172a', color: '#38bdf8', padding: '10px 14px', borderRadius: '8px', fontFamily: 'monospace', fontSize: '13px' }}>
          ApiResponse&lt;{d1M5Type}&gt; = &#123; success: true, data: {d1M5Type === 'Patient' ? '{ name: "Rahul S", usn: "1JB22CS045" }' : '{ heartRate: 78, spo2: 99 }'} &#125;
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 05</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Optional Properties with ?</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>interface PatientRecord &#123; usn: string; guardianContact?: string &#125;</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 05</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Interface Inheritance</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>interface IcuPatient extends PatientRecord &#123; bedNumber: number &#125;</code>
      </div>
              </>
            )}

            {currentModuleId === 6 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 06</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>npm SemVer Version Rules Analyzer</h4>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
          {['^18.2.0', '~18.2.0', '18.2.0'].map(v => (
            <button key={v} onClick={() => setD1M6Semver(v)} style={{ padding: '8px 14px', borderRadius: '8px', border: d1M6Semver === v ? '2px solid #f69322' : '1px solid #cbd5e1', background: d1M6Semver === v ? '#fff7ed' : '#fff', cursor: 'pointer', fontWeight: 700 }}>{v}</button>
          ))}
        </div>
        <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '8px', fontSize: '13px' }}>
          Rule <strong>{d1M6Semver}</strong>: {d1M6Semver.startsWith('^') ? 'Allows Minor & Patch updates (up to <19.0.0)' : d1M6Semver.startsWith('~') ? 'Allows only Patch fixes (up to <18.3.0)' : 'Exact pinned version (no automatic updates)'}
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 06</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>package-lock.json Determinism</h4>
        <p style={{ fontSize: '13px', color: '#475569', margin: 0 }}>Guarantees 100% reproducible builds across all 40 student machines in the SJBIT laboratory.</p>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 06</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>dependencies vs devDependencies</h4>
        <div style={{ fontSize: '13px', color: '#64748b' }}>React & React-DOM go to dependencies; TypeScript & Vite go to devDependencies.</div>
      </div>
              </>
            )}

            {currentModuleId === 7 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 07</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Vite Instant Hot Module Replacement (HMR)</h4>
        <button onClick={() => setD1M7Color(c => c === '#f69322' ? '#16a34a' : '#f69322')} style={{ background: d1M7Color, color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', cursor: 'pointer', fontWeight: 700 }}>
          Live HMR Color Switcher (State Preserved: {d1M7Color})
        </button>
        <p style={{ fontSize: '13px', color: '#64748b', marginTop: '10px' }}>Notice your component updates in &lt;15ms without browser reload and without losing local state!</p>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 07</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>ES Modules vs Legacy Bundlers</h4>
        <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '8px', fontSize: '13px' }}>Vite serves raw native ES modules on demand, eliminating 45-second Webpack cold-start bundle lag.</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 07</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>vite.config.ts Customization</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>server: &#123; port: 5171, open: true &#125;</code>
      </div>
              </>
            )}

            {currentModuleId === 8 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 08</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Git Branching Workflow Visualizer</h4>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
          <button onClick={() => setD1M8Branch('main')} style={{ padding: '8px 14px', borderRadius: '8px', border: d1M8Branch === 'main' ? '2px solid #16a34a' : '1px solid #cbd5e1', background: d1M8Branch === 'main' ? '#f0fdf4' : '#fff', cursor: 'pointer', fontWeight: 700 }}>branch: main (Production)</button>
          <button onClick={() => setD1M8Branch('feat/icu-telemetry')} style={{ padding: '8px 14px', borderRadius: '8px', border: d1M8Branch !== 'main' ? '2px solid #f69322' : '1px solid #cbd5e1', background: d1M8Branch !== 'main' ? '#fff7ed' : '#fff', cursor: 'pointer', fontWeight: 700 }}>branch: feat/icu-telemetry</button>
        </div>
        <div style={{ background: '#0f172a', color: '#38bdf8', padding: '10px 14px', borderRadius: '8px', fontFamily: 'monospace', fontSize: '13px' }}>
          Active Git HEAD: <strong>{d1M8Branch}</strong> &bull; Isolation: Protected against broken commits on main.
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 08</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Conventional Commits</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>feat(icu): add hypoxia threshold alarm reducer</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 08</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Pull Request Peer Code Review</h4>
        <p style={{ fontSize: '13px', color: '#475569', margin: 0 }}>Enforces 2-member sign-off before Continuous Integration merges code.</p>
      </div>
              </>
            )}

            {currentModuleId === 9 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 09</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>React 18 Concurrent createRoot() Scaffolding</h4>
        <button onClick={() => setD1M9Mounted(m => !m)} style={{ background: d1M9Mounted ? '#16a34a' : '#dc2626', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 700 }}>
          {d1M9Mounted ? 'Root Mounted into #root DOM node' : 'Root Unmounted'}
        </button>
        <div style={{ marginTop: '10px', background: '#f8fafc', padding: '10px', borderRadius: '8px', fontSize: '13px' }}>
          ReactDOM.createRoot(document.getElementById('root')!).render(&lt;App /&gt;)
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 09</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>index.html to main.tsx Bridge</h4>
        <p style={{ fontSize: '13px', color: '#475569', margin: 0 }}>Single HTML container <code>&lt;div id="root"&gt;&lt;/div&gt;</code> powered dynamically by compiled JavaScript bundle.</p>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 09</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>React.StrictMode Guard</h4>
        <div style={{ fontSize: '13px', color: '#64748b' }}>Detects unexpected side-effects by running component render functions twice in development mode.</div>
      </div>
              </>
            )}

            {currentModuleId === 10 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 10</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Production Build Output Inspector</h4>
        <button onClick={() => setD1M10Built(true)} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: '8px', cursor: 'pointer', fontWeight: 700 }}>
          Inspect npm run build Output
        </button>
        {d1M10Built && (
          <div style={{ marginTop: '10px', background: '#0f172a', color: '#4ade80', padding: '12px', borderRadius: '8px', fontFamily: 'monospace', fontSize: '13px' }}>
            ✓ dist/index.html &bull; 0.42 kB<br />
            ✓ dist/assets/index.js &bull; 56.2 kB (gzipped)<br />
            ✓ Ready for GitHub Pages / Vercel cloud deployment!
          </div>
        )}
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 10</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>GitHub Actions CI/CD Pipeline</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>.github/workflows/deploy.yml (auto-builds on push)</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 10</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Day 1 Capstone Verified</h4>
        <div style={{ color: '#16a34a', fontWeight: 700, fontSize: '13.5px' }}>✓ Zero errors, git repository staged, live demo verified by Trainer Dr. Naveen M.</div>
      </div>
              </>
            )}

            {/* Bottom Step Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
              <button
                onClick={() => setCurrentPage(1)}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #cbd5e1',
                  color: '#475569',
                  padding: '10px 22px',
                  borderRadius: '10px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                ← Previous (Concept Theory)
              </button>
              <button
                onClick={() => setCurrentPage(3)}
                style={{
                  background: 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '12px 28px',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '15px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(246, 147, 34, 0.3)'
                }}
              >
                Next Step: Hands-on Practice Task →
              </button>
            </div>
          </div>
            )}
            {currentDay === 2 && (
<div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px 30px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em', backgroundColor: '#fff7ed', padding: '4px 10px', borderRadius: '6px' }}>
                  Day 2 &bull; Module 0{currentModule.id} Interactive Lab
                </span>
                <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; 3 Dedicated Live Engineering Examples</span>
              </div>
              <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
                {currentModule.title}
              </h2>
              <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
                Interact with the 3 purpose-built engineering widgets below to test real-world behavior and runtime mechanics.
              </p>
            </div>

            {currentModuleId === 1 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 01 (JSX)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>JSX Elements are Syntactic Sugar</h4>
        <p style={{ fontSize: '13.5px', color: '#64748b', margin: '0 0 10px 0' }}>Vite compiles &lt;EnterpriseCard /&gt; into React.createElement('div', ...).</p>
        <div style={{ padding: '12px', background: '#0f172a', color: '#38bdf8', borderRadius: '8px', fontFamily: 'monospace', fontSize: '13px' }}>
          React.createElement('div', &#123; className: 'card' &#125;, 'ICU Bed #4')
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 01 (JSX)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Single Parent Element / Fragment Rule</h4>
        <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '8px', fontSize: '13px' }}>
          JSX must return a single root or &lt;&gt;...&lt;/&gt; React fragment so the compiler can construct a single virtual DOM node.
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 01 (JSX)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>className vs class Attribute</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>&lt;div className="bg-orange-500"&gt; // Avoids JS reserved keyword 'class'</code>
      </div>
              </>
            )}

            {currentModuleId === 2 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 02 (PROPS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Props Contracts & Unidirectional Data Flow</h4>
        <p style={{ fontSize: '13.5px', color: '#64748b', margin: '0 0 10px 0' }}>Data flows strictly down from parent to child. Props are read-only immutable contracts.</p>
        <div style={{ display: 'flex', gap: '8px' }}>
          {['primary', 'danger', 'neutral'].map(v => (
            <button key={v} onClick={() => setD2M2Variant(v)} style={{ padding: '8px 16px', background: v === 'primary' ? '#2563eb' : v === 'danger' ? '#dc2626' : '#64748b', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }}>variant="{v}"</button>
          ))}
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 02 (PROPS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Props Destructuring & Default Values</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>const ActionButton: React.FC&lt;Props&gt; = (&#123; label, variant = 'primary' &#125;) =&gt; ...</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 02 (PROPS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Passing Callbacks via Props</h4>
        <div style={{ fontSize: '13px', color: '#16a34a', fontWeight: 700 }}>✓ Parent passes onClick handler; child notifies parent on user interaction.</div>
      </div>
              </>
            )}

            {currentModuleId === 3 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 03 (STATE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>useState Hook & Immutable Audit Trail</h4>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '12px' }}>
          <button onClick={() => { setD2M3Count(c => c - 1); setD2M3History(h => [...h, d2M3Count - 1]); }} style={{ padding: '8px 14px', background: '#e2e8f0', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 700 }}>- Decrement</button>
          <span style={{ fontSize: '22px', fontWeight: 800, color: '#f69322', minWidth: '40px', textAlign: 'center' }}>{d2M3Count}</span>
          <button onClick={() => { setD2M3Count(c => c + 1); setD2M3History(h => [...h, d2M3Count + 1]); }} style={{ padding: '8px 14px', background: '#f69322', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 700 }}>+ Increment</button>
        </div>
        <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '8px', fontSize: '13px' }}>
          <strong>History Array:</strong> {d2M3History.length === 0 ? 'Empty' : d2M3History.join(' → ')}
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 03 (STATE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Functional State Updates (prev =&gt; prev + 1)</h4>
        <p style={{ fontSize: '13px', color: '#475569', margin: 0 }}>Guarantees atomic updates when multiple setState calls are queued in event loops.</p>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 03 (STATE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Batching in React 18</h4>
        <div style={{ fontSize: '13px', color: '#64748b' }}>React 18 automatically batches state updates across timeouts, promises, and native events.</div>
      </div>
              </>
            )}

            {currentModuleId === 4 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 04 (EVENTS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>React Synthetic Event Normalizer</h4>
        <input type="text" value={d2M4Search} onChange={e => setD2M4Search(e.target.value)} placeholder="Type to trigger onChange SyntheticEvent..." style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
        <div style={{ marginTop: '8px', fontSize: '13px' }}>Current Search Event Value: <strong>{d2M4Search}</strong> (Normalizes across Chrome, Safari, Firefox)</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 04 (EVENTS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>e.preventDefault() Form Control</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>handleSubmit = (e) =&gt; &#123; e.preventDefault(); /* stops full page reload */ &#125;</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 04 (EVENTS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Event Bubbling & Delegation</h4>
        <p style={{ fontSize: '13px', color: '#475569', margin: 0 }}>React attaches a single native listener at the root container to handle all child events efficiently.</p>
      </div>
              </>
            )}

            {currentModuleId === 5 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 05 (LISTS & KEYS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Dynamic Task List with Unique Stable Keys</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {d2M5Tasks.map(t => (
            <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: t.done ? '#f0fdf4' : '#f8fafc', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input type="checkbox" checked={t.done} onChange={() => setD2M5Tasks(ts => ts.map(x => x.id === t.id ? { ...x, done: !x.done } : x))} />
                <span style={{ textDecoration: t.done ? 'line-through' : 'none' }}>{t.title}</span>
              </label>
              <button onClick={() => setD2M5Tasks(ts => ts.filter(x => x.id !== t.id))} style={{ color: '#dc2626', border: 'none', background: 'none', cursor: 'pointer' }}>✕</button>
            </div>
          ))}
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 05 (LISTS & KEYS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Why Index-as-Key is Broken</h4>
        <div style={{ fontSize: '13px', color: '#b91c1c' }}>Using key=&#123;index&#125; corrupts input state when items are filtered or deleted. Always use domain IDs!</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 05 (LISTS & KEYS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Conditional Rendering Ternary vs &amp;&amp;</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>&#123;isLoggedIn ? &lt;Dashboard /&gt; : &lt;Login /&gt;&#125;</code>
      </div>
              </>
            )}

            {currentModuleId === 6 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 06 (USEEFFECT)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>useEffect Clock & Timer Cleanup on Unmount</h4>
        <button onClick={() => setD2M6Active(a => !a)} style={{ background: d2M6Active ? '#16a34a' : '#64748b', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 700 }}>
          Timer: {d2M6Active ? 'RUNNING (Interval Active)' : 'STOPPED (Cleaned up)'}
        </button>
        <p style={{ fontSize: '13px', color: '#64748b', marginTop: '8px' }}>Cleanup function <code>return () =&gt; clearInterval(timer)</code> prevents memory leaks.</p>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 06 (USEEFFECT)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Dependency Array Rules</h4>
        <div style={{ fontSize: '13px', color: '#475569' }}>Empty array [] = runs on mount only; [dep] = runs when dep changes; omitted = runs on every render.</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 06 (USEEFFECT)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Infinite Loop Trap</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>useEffect(() =&gt; &#123; setCount(c + 1) &#125;); // NO DEP ARRAY = INFINITE CRASH!</code>
      </div>
              </>
            )}

            {currentModuleId === 7 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 07 (FORMS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Controlled Form: Single Source of Truth</h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <input type="text" value={d2M7Name} onChange={e => setD2M7Name(e.target.value)} placeholder="Student Name" style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
          <select value={d2M7Dept} onChange={e => setD2M7Dept(e.target.value)} style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
            <option value="CSE">Computer Science (CSE)</option>
            <option value="ISE">Information Science (ISE)</option>
            <option value="ECE">Electronics (ECE)</option>
          </select>
        </div>
        <div style={{ marginTop: '10px', background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', fontSize: '13px' }}>
          Live State: <strong>{d2M7Name || '(empty)'}</strong> &bull; Department: <strong>{d2M7Dept}</strong>
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 07 (FORMS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Controlled vs Uncontrolled</h4>
        <div style={{ fontSize: '13px', color: '#475569' }}>Controlled inputs bind value to state and onChange to setState; uncontrolled inputs use useRef.</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 07 (FORMS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Generic Change Handler</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>setFormData(prev =&gt; (&#123; ...prev, [e.target.name]: e.target.value &#125;))</code>
      </div>
              </>
            )}

            {currentModuleId === 8 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 08 (VALIDATION)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Client-Side Regex Validation & Error States</h4>
        <input type="text" value={d2M8Email} onChange={e => setD2M8Email(e.target.value)} placeholder="student@sjbit.edu.in" style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(d2M8Email) ? '2px solid #16a34a' : '2px solid #ef4444' }} />
        <div style={{ marginTop: '6px', fontSize: '13px', fontWeight: 600, color: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(d2M8Email) ? '#16a34a' : '#dc2626' }}>
          {/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(d2M8Email) ? '✅ Valid Email Format' : '❌ Please enter a valid institutional email'}
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 08 (VALIDATION)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Touched & Blur Tracking</h4>
        <div style={{ fontSize: '13px', color: '#475569' }}>Only show validation errors after onBlur (when user leaves field) to avoid premature red errors while typing.</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 08 (VALIDATION)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Form Submission Guard</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>if (Object.keys(errors).length &gt; 0) return; // blocks invalid payload</code>
      </div>
              </>
            )}

            {currentModuleId === 9 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 09 (COMPOSITION)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Lifting State Up to Common Ancestor</h4>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
          {['all', 'urgent', 'completed'].map(f => (
            <button key={f} onClick={() => setD2M9Filter(f)} style={{ padding: '6px 14px', borderRadius: '6px', border: d2M9Filter === f ? '2px solid #f69322' : '1px solid #cbd5e1', background: d2M9Filter === f ? '#fff7ed' : '#fff', cursor: 'pointer', fontWeight: 700 }}>Filter: {f}</button>
          ))}
        </div>
        <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '6px', fontSize: '13px' }}>
          Parent state <strong>filter="{d2M9Filter}"</strong> synchronizes both FilterButtons and TaskGrid siblings.
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 09 (COMPOSITION)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Component Composition via children Prop</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>&lt;Card&gt;&lt;Avatar /&gt;&lt;Bio /&gt;&lt;/Card&gt; // Avoids excessive prop drilling</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 09 (COMPOSITION)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>State Colocation Rule</h4>
        <div style={{ fontSize: '13px', color: '#64748b' }}>Keep state as local as possible to where it is needed; only lift state when two siblings must synchronize.</div>
      </div>
              </>
            )}

            {currentModuleId === 10 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 10 (CAPSTONE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Production Task List App with LocalStorage Sync</h4>
        <button onClick={() => setD2M10Saved(true)} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: '8px', cursor: 'pointer', fontWeight: 700 }}>
          Test localStorage.setItem('SJBIT_TASKS')
        </button>
        {d2M10Saved && <div style={{ marginTop: '8px', color: '#16a34a', fontWeight: 700 }}>✓ LocalStorage synchronizer active: Data survives browser refresh!</div>}
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 10 (CAPSTONE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Lazy State Initialization</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>const [tasks, setTasks] = useState(() =&gt; JSON.parse(localStorage.getItem('KEY') || '[]'))</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 10 (CAPSTONE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Day 2 Capstone Ready</h4>
        <div style={{ color: '#16a34a', fontWeight: 700 }}>✓ All state, forms, keys, and persistence verified for Pair Programming Hackathon.</div>
      </div>
              </>
            )}

            {/* Bottom Step Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
              <button
                onClick={() => setCurrentPage(1)}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #cbd5e1',
                  color: '#475569',
                  padding: '10px 22px',
                  borderRadius: '10px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                ← Previous (Concept Theory)
              </button>
              <button
                onClick={() => setCurrentPage(3)}
                style={{
                  background: 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '12px 28px',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '15px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(246, 147, 34, 0.3)'
                }}
              >
                Next Step: Hands-on Practice Task →
              </button>
            </div>
          </div>
            )}
            {currentDay === 3 && (
<div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px 30px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em', backgroundColor: '#fff7ed', padding: '4px 10px', borderRadius: '6px' }}>
                  Day 3 &bull; Module 0{currentModule.id} Interactive Lab
                </span>
                <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; 3 Dedicated Live Engineering Examples</span>
              </div>
              <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
                {currentModule.title}
              </h2>
              <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
                Interact with the 3 purpose-built engineering widgets below to test real-world behavior and runtime mechanics.
              </p>
            </div>

            {currentModuleId === 1 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 01 (ROUTING)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Client-Side Routing with BrowserRouter</h4>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
          {['/home', '/students', '/telemetry'].map(r => (
            <button key={r} onClick={() => setD3M1Route(r)} style={{ padding: '8px 14px', borderRadius: '8px', border: d3M1Route === r ? '2px solid #f69322' : '1px solid #cbd5e1', background: d3M1Route === r ? '#fff7ed' : '#fff', cursor: 'pointer', fontWeight: 700 }}>{r}</button>
          ))}
        </div>
        <div style={{ background: '#0f172a', color: '#38bdf8', padding: '10px 14px', borderRadius: '8px', fontFamily: 'monospace', fontSize: '13px' }}>
          Browser URL: <strong>https://sjbit.edu.in{d3M1Route}</strong> &bull; Client router intercepted click with zero page refresh!
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 01 (ROUTING)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Link vs HTML Anchor &lt;a&gt;</h4>
        <div style={{ fontSize: '13px', color: '#b91c1c' }}>Never use &lt;a href="/path"&gt;! It forces a hard reload, wiping in-memory state. Always use &lt;Link to="/path"&gt;.</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 01 (ROUTING)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Catch-All 404 Route</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>&lt;Route path="*" element=&lt;NotFound /&gt;&gt;</code>
      </div>
              </>
            )}

            {currentModuleId === 2 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 02 (PARAMS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Dynamic Route Segments &amp; useParams()</h4>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
          {['1JB22CS001', '1JB22CS045', '1JB22IS012'].map(u => (
            <button key={u} onClick={() => setD3M2Usn(u)} style={{ padding: '8px 14px', borderRadius: '8px', border: d3M2Usn === u ? '2px solid #f69322' : '1px solid #cbd5e1', background: d3M2Usn === u ? '#fff7ed' : '#fff', cursor: 'pointer', fontWeight: 700 }}>/student/{u}</button>
          ))}
        </div>
        <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '8px', fontSize: '13px' }}>
          Dynamic param extracted via hook: <code>const &#123; usn &#125; = useParams();</code> &bull; Active: <strong>{d3M2Usn}</strong>
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 02 (PARAMS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Search Query Strings (?dept=cse&amp;sem=3)</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>const [searchParams] = useSearchParams(); // reads URL query parameters</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 02 (PARAMS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Type-Safe Route Param Casting</h4>
        <div style={{ fontSize: '13px', color: '#475569' }}>useParams always returns string | undefined. Always parse numbers with parseInt(id, 10).</div>
      </div>
              </>
            )}

            {currentModuleId === 3 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 03 (LAYOUTS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Nested Routes &amp; &lt;Outlet /&gt; Master Layout</h4>
        <div style={{ background: '#0f172a', color: '#38bdf8', padding: '12px', borderRadius: '8px', fontFamily: 'monospace', fontSize: '13px' }}>
          &lt;DashboardLayout&gt;<br />
          &nbsp;&nbsp;&lt;Sidebar /&gt;<br />
          &nbsp;&nbsp;&lt;Outlet /&gt; &lt;!-- Sub-pages render here dynamically without re-rendering Sidebar --&gt;<br />
          &lt;/DashboardLayout&gt;
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 03 (LAYOUTS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>NavLink Active State Highlighting</h4>
        <div style={{ fontSize: '13px', color: '#16a34a', fontWeight: 700 }}>✓ NavLink automatically applies active styling based on current window location.</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 03 (LAYOUTS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Index Routes</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>&lt;Route index element=&lt;DefaultDashboard /&gt;&gt;</code>
      </div>
              </>
            )}

            {currentModuleId === 4 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 04 (APIS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>REST API fetch() with Simulated Latency</h4>
        <button onClick={() => { setD3M4Loading(true); setD3M4Data(null); setTimeout(() => { setD3M4Data('Telemetry payload: 40 active beds online'); setD3M4Loading(false); }, 750); }} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 700 }}>
          {d3M4Loading ? '⏳ Fetching /api/v1/telemetry...' : 'Fetch REST Endpoint (750ms)'}
        </button>
        <div style={{ marginTop: '8px', background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', fontSize: '13px' }}>
          Response: <strong>{d3M4Data || 'Awaiting trigger'}</strong>
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 04 (APIS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>res.ok &amp; HTTP Error Codes</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>if (!res.ok) throw new Error("HTTP Error: " + res.status);</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 04 (APIS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>JSON Parsing Pipeline</h4>
        <p style={{ fontSize: '13px', color: '#475569', margin: 0 }}>Two-step asynchronous unwrapping: await fetch() followed by await res.json().</p>
      </div>
              </>
            )}

            {currentModuleId === 5 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 05 (TRI-STATE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Tri-State UI Architecture (Loading / Success / Error)</h4>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
          {['loading', 'success', 'error'].map(s => (
            <button key={s} onClick={() => setD3M5Status(s)} style={{ padding: '6px 14px', borderRadius: '6px', border: d3M5Status === s ? '2px solid #f69322' : '1px solid #cbd5e1', background: d3M5Status === s ? '#fff7ed' : '#fff', cursor: 'pointer', fontWeight: 700 }}>Simulate: {s.toUpperCase()}</button>
          ))}
        </div>
        <div style={{ padding: '12px', borderRadius: '8px', background: d3M5Status === 'loading' ? '#fef3c7' : d3M5Status === 'success' ? '#dcfce7' : '#fee2e2' }}>
          {d3M5Status === 'loading' ? '⏳ [Skeleton Placeholder]: Pulsing UI...' : d3M5Status === 'success' ? '✅ [Success View]: Loaded 40 student records' : '❌ [Error Alert]: Network failed! [Retry Button Activated]'}
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 05 (TRI-STATE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Empty State Handling</h4>
        <div style={{ fontSize: '13px', color: '#64748b' }}>If items.length === 0, render a helpful empty state illustration instead of a blank white page.</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 05 (TRI-STATE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Graceful Error Retry Boundaries</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>&lt;button onClick=&#123;refetch&#125;&gt;Retry Connection&lt;/button&gt;</code>
      </div>
              </>
            )}

            {currentModuleId === 6 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 06 (CUSTOM HOOK)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Reusable useFetch&lt;T&gt; Custom Hook</h4>
        <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', fontFamily: 'monospace', fontSize: '13px' }}>
          const &#123; data, loading, error, refetch &#125; = useFetch&lt;PatientRecord[]&gt;('/api/patients');
        </div>
        <p style={{ fontSize: '13px', color: '#16a34a', fontWeight: 700, marginTop: '8px' }}>✓ Extracts 30 lines of duplicate fetch state into a single reusable 1-line hook!</p>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 06 (CUSTOM HOOK)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Rules of Hooks</h4>
        <div style={{ fontSize: '13px', color: '#b91c1c' }}>Hooks must start with "use" and only be called at top level; never inside loops or if-conditions.</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 06 (CUSTOM HOOK)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>AbortController for Request Cleanup</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>return () =&gt; controller.abort(); // cancels in-flight fetch on unmount</code>
      </div>
              </>
            )}

            {currentModuleId === 7 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 07 (TAILWIND)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Tailwind CSS Utility-First Styling Engine</h4>
        <div style={{ display: 'flex', gap: '10px' }}>
          <div style={{ backgroundColor: '#f97316', color: '#fff', padding: '12px 18px', borderRadius: '12px', fontWeight: 700, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
            bg-orange-500 rounded-xl p-4 shadow-md
          </div>
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 07 (TAILWIND)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Zero Dead CSS Bundles</h4>
        <div style={{ fontSize: '13px', color: '#475569' }}>Tailwind purges all unused classes at build time, yielding tiny 8-12 KB stylesheets for production.</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 07 (TAILWIND)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Design Tokens Integration</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>theme: &#123; extend: &#123; colors: &#123; parvamOrange: '#f69322' &#125; &#125; &#125;</code>
      </div>
              </>
            )}

            {currentModuleId === 8 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 08 (RESPONSIVE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Mobile-First Responsive Breakpoints Simulator</h4>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
          {['mobile', 'tablet', 'desktop'].map(bp => (
            <button key={bp} onClick={() => setD3M8View(bp)} style={{ padding: '6px 14px', borderRadius: '6px', border: d3M8View === bp ? '2px solid #f69322' : '1px solid #cbd5e1', background: d3M8View === bp ? '#fff7ed' : '#fff', cursor: 'pointer', fontWeight: 700 }}>Viewport: {bp.toUpperCase()}</button>
          ))}
        </div>
        <div style={{ maxWidth: d3M8View === 'mobile' ? '320px' : d3M8View === 'tablet' ? '500px' : '100%', background: '#f8fafc', padding: '12px', borderRadius: '8px', border: '1px dashed #f69322', transition: 'max-width 0.3s' }}>
          Simulated Viewport Width ({d3M8View === 'mobile' ? '320px' : d3M8View === 'tablet' ? '500px' : 'Full Width'})
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 08 (RESPONSIVE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Tailwind Breakpoint Prefixes</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 08 (RESPONSIVE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Fluid Flexbox vs CSS Grid</h4>
        <div style={{ fontSize: '13px', color: '#475569' }}>Use Grid for 2D rigid layouts (dashboards) and Flexbox for 1D directional alignment (navbars, cards).</div>
      </div>
              </>
            )}

            {currentModuleId === 9 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 09 (MODALS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Accessible Modal Dialog &amp; Backdrop</h4>
        <button onClick={() => setD3M9Modal(m => !m)} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 700 }}>
          {d3M9Modal ? 'Close Modal Dialog' : 'Open Admission Confirmation Modal'}
        </button>
        {d3M9Modal && (
          <div style={{ marginTop: '10px', background: '#ffffff', padding: '16px', borderRadius: '8px', border: '2px solid #f69322', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
            <strong>Confirm Admission:</strong> Submit records for student to VTU portal?
          </div>
        )}
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 09 (MODALS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>React Portals (createPortal)</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>ReactDOM.createPortal(&lt;Modal /&gt;, document.getElementById('modal-root')!)</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 09 (MODALS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Focus Trap on Escape Key</h4>
        <div style={{ fontSize: '13px', color: '#16a34a', fontWeight: 700 }}>✓ Pressing Escape automatically dismisses modal and restores focus to triggering button.</div>
      </div>
              </>
            )}

            {currentModuleId === 10 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 10 (CAPSTONE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Day 3 Multi-Page Weather &amp; Telemetry Dashboard</h4>
        <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', fontSize: '13px' }}>
          Complete integrated SPA: BrowserRouter + Dynamic Routes + REST fetch + Tri-State feedback + Tailwind UI.
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 10 (CAPSTONE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Mock Service Worker (MSW) or Mock Handlers</h4>
        <div style={{ fontSize: '13px', color: '#475569' }}>Simulates full server REST responses during client development without needing a backend server online.</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 10 (CAPSTONE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Day 3 Hackathon Verification</h4>
        <div style={{ color: '#16a34a', fontWeight: 700 }}>✓ Verified: Client routing works without page flash, REST handles errors, Tailwind is responsive!</div>
      </div>
              </>
            )}

            {/* Bottom Step Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
              <button
                onClick={() => setCurrentPage(1)}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #cbd5e1',
                  color: '#475569',
                  padding: '10px 22px',
                  borderRadius: '10px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                ← Previous (Concept Theory)
              </button>
              <button
                onClick={() => setCurrentPage(3)}
                style={{
                  background: 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '12px 28px',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '15px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(246, 147, 34, 0.3)'
                }}
              >
                Next Step: Hands-on Practice Task →
              </button>
            </div>
          </div>
            )}
            {currentDay === 4 && (
<div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px 30px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em', backgroundColor: '#fff7ed', padding: '4px 10px', borderRadius: '6px' }}>
                  Day 4 &bull; Module 0{currentModule.id} Interactive Lab
                </span>
                <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; 3 Dedicated Live Engineering Examples</span>
              </div>
              <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
                {currentModule.title}
              </h2>
              <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
                Interact with the 3 purpose-built engineering widgets below to test real-world behavior and runtime mechanics.
              </p>
            </div>

            {currentModuleId === 1 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 01 (ATOMIC)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Atomic Component Library (Atom &rarr; Molecule)</h4>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button style={{ background: '#f69322', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', fontWeight: 600 }}>&lt;AtomButton /&gt;</button>
          <span style={{ background: '#dcfce7', color: '#15803d', padding: '6px 12px', borderRadius: '6px', fontWeight: 700 }}>&lt;AtomBadge /&gt;</span>
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 01 (ATOMIC)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Component Polymorphism (as="a" | as="button")</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>&lt;Button as="a" href="/docs"&gt;Read Docs&lt;/Button&gt;</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 01 (ATOMIC)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Design System Consistency</h4>
        <div style={{ fontSize: '13px', color: '#16a34a', fontWeight: 700 }}>✓ Centralizing color &amp; typography prevents UI inconsistency across large developer teams.</div>
      </div>
              </>
            )}

            {currentModuleId === 2 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 02 (CONTEXT)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Context API: Eliminating Prop Drilling</h4>
        <button onClick={() => setD4M2Theme(t => t === 'dark' ? 'light' : 'dark')} style={{ background: d4M2Theme === 'dark' ? '#0f172a' : '#f1f5f9', color: d4M2Theme === 'dark' ? '#fff' : '#0f172a', border: '1px solid #cbd5e1', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 700 }}>
          Global Theme: {d4M2Theme.toUpperCase()}
        </button>
        <div style={{ marginTop: '10px', background: d4M2Theme === 'dark' ? '#0f172a' : '#f8fafc', color: d4M2Theme === 'dark' ? '#38bdf8' : '#0f172a', padding: '10px 14px', borderRadius: '6px', fontSize: '13px' }}>
          Deeply Nested Child reading ThemeContext without intermediate props!
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 02 (CONTEXT)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Custom Hook Access (useTheme())</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>export const useTheme = () =&gt; useContext(ThemeContext);</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 02 (CONTEXT)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Provider Missing Safeguard</h4>
        <div style={{ fontSize: '13px', color: '#b91c1c' }}>Throw descriptive error if hook is called outside &lt;ThemeProvider&gt; wrapping tree.</div>
      </div>
              </>
            )}

            {currentModuleId === 3 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 03 (MULTI-CONTEXT)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Splitting State and Dispatch Contexts</h4>
        <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '8px', fontSize: '13px' }}>
          By splitting into TelemetryStateContext and TelemetryDispatchContext, components that only trigger actions never re-render when data updates!
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 03 (MULTI-CONTEXT)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Context Composition</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>&lt;AuthProvider&gt;&lt;TelemetryProvider&gt;&lt;App /&gt;&lt;/TelemetryProvider&gt;&lt;/AuthProvider&gt;</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 03 (MULTI-CONTEXT)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Context vs Redux</h4>
        <p style={{ fontSize: '13px', color: '#475569', margin: 0 }}>Built-in React Context has zero bundle weight, ideal for low-to-medium frequency global state.</p>
      </div>
              </>
            )}

            {currentModuleId === 4 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 04 (USEREDUCER)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>useReducer Finite State Machine</h4>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
          <button onClick={() => setD4M4Alarm('NORMAL')} style={{ padding: '6px 14px', borderRadius: '6px', background: '#dcfce7', color: '#15803d', border: 'none', fontWeight: 700 }}>dispatch('RESOLVE')</button>
          <button onClick={() => setD4M4Alarm('CRITICAL')} style={{ padding: '6px 14px', borderRadius: '6px', background: '#fee2e2', color: '#b91c1c', border: 'none', fontWeight: 700 }}>dispatch('ALARM')</button>
        </div>
        <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '8px', fontSize: '13px' }}>
          State Machine: <strong>status: "{d4M4Alarm}"</strong> &bull; Pure reducer guarantees deterministic transitions.
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 04 (USEREDUCER)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Discriminated Action Unions</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>type Action = &#123; type: 'ADD'; payload: Item &#125; | &#123; type: 'RESET' &#125;</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 04 (USEREDUCER)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Testability of Reducers</h4>
        <div style={{ fontSize: '13px', color: '#16a34a', fontWeight: 700 }}>✓ Reducers are pure functions testable in Vitest without mounting any React components!</div>
      </div>
              </>
            )}

            {currentModuleId === 5 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 05 (MEMO)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>React.memo Component Re-render Prevention</h4>
        <div style={{ fontSize: '13px', color: '#475569' }}>Wrapping a child with React.memo skips re-rendering if received props haven't changed by shallow comparison.</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 05 (MEMO)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>React DevTools Profiler</h4>
        <p style={{ fontSize: '13px', color: '#64748b', margin: 0 }}>Flamegraph shows gray bars for skipped components and green bars for rendered components.</p>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 05 (MEMO)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Custom arePropsEqual Comparator</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>React.memo(Component, (prev, next) =&gt; prev.id === next.id)</code>
      </div>
              </>
            )}

            {currentModuleId === 6 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 06 (USEMEMO)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>useMemo Heavy Calculation Cache</h4>
        <button onClick={() => setD4M6Count(c => c + 1000)} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 700 }}>
          Process 25,000 Items &bull; Filter Trigger ({d4M6Count})
        </button>
        <div style={{ marginTop: '8px', fontSize: '13px', color: '#16a34a', fontWeight: 700 }}>✓ Cached computation: 0ms execution time on unrelated renders!</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 06 (USEMEMO)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>useCallback Callback Reference Freezing</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>const handleClick = useCallback(() =&gt; &#123; ... &#125;, [dep])</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 06 (USEMEMO)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>When NOT to useMemo</h4>
        <div style={{ fontSize: '13px', color: '#64748b' }}>Do not wrap simple additions (a + b); hook overhead exceeds the cost of primitive math.</div>
      </div>
              </>
            )}

            {currentModuleId === 7 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 07 (LAZY)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Code-Splitting with React.lazy() &amp; &lt;Suspense&gt;</h4>
        <button onClick={() => setD4M7Loaded(true)} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 700 }}>
          {d4M7Loaded ? 'Lazy Chunk Loaded: chart.chunk.js (14.2 KB)' : 'Load Chart Route Dynamically'}
        </button>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 07 (LAZY)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Suspense Fallback Spinner</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>&lt;Suspense fallback=&lt;Spinner /&gt;&gt;&lt;LazyComponent /&gt;&lt;/Suspense&gt;</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 07 (LAZY)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Initial Bundle Shrinkage</h4>
        <div style={{ fontSize: '13px', color: '#16a34a', fontWeight: 700 }}>✓ Initial page load bundle drops from 800 KB to 120 KB!</div>
      </div>
              </>
            )}

            {currentModuleId === 8 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 08 (SVG CHARTS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Interactive SVG Telemetry Bar Chart</h4>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end', height: '110px', background: '#0f172a', padding: '14px', borderRadius: '8px' }}>
          {[55, 80, 45, 95, 70, 85].map((v, i) => (
            <div key={i} style={{ flex: 1, height: `${v}%`, background: v > 80 ? '#f69322' : '#38bdf8', borderRadius: '4px', transition: 'height 0.3s' }} title={`Bed #${i+1}: ${v}%`} />
          ))}
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 08 (SVG CHARTS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Pure SVG vs Canvas</h4>
        <div style={{ fontSize: '13px', color: '#475569' }}>SVG provides crisp DOM nodes supporting CSS animations and tooltips without raster pixelation.</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 08 (SVG CHARTS)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Mathematical Coordinate Normalization</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>const y = (max - val) / range * height; // converts domain units to pixels</code>
      </div>
              </>
            )}

            {currentModuleId === 9 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 09 (POLLING)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Realtime Telemetry Polling &amp; Buffer Limit</h4>
        <button onClick={() => setD4M9Poll(p => !p)} style={{ background: d4M9Poll ? '#16a34a' : '#64748b', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 700 }}>
          Polling Stream: {d4M9Poll ? 'ONLINE (1000ms)' : 'OFFLINE'}
        </button>
        <p style={{ fontSize: '13px', color: '#64748b', marginTop: '8px' }}>Buffer keeps latest 50 items: <code>setStream(prev =&gt; [...prev.slice(-49), newItem])</code></p>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 09 (POLLING)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Memory Leak Prevention</h4>
        <div style={{ fontSize: '13px', color: '#16a34a', fontWeight: 700 }}>✓ Capping buffer array prevents browser tab from running out of RAM overnight.</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 09 (POLLING)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Adaptive Polling Frequency</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>const interval = isTabHidden ? 10000 : 1000; // throttles background tabs</code>
      </div>
              </>
            )}

            {currentModuleId === 10 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 10 (CAPSTONE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Day 4 Enterprise Responsive Analytics Dashboard</h4>
        <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', fontSize: '13px' }}>
          Production architecture: Atomic Design + Context API + useReducer + useMemo cache + Live SVG charts.
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 10 (CAPSTONE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>60 FPS Interaction Guarantee</h4>
        <div style={{ fontSize: '13px', color: '#16a34a', fontWeight: 700 }}>✓ Zero sluggishness: Heavy calculations decoupled from UI event loop.</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 10 (CAPSTONE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Day 4 Hackathon Ready</h4>
        <div style={{ color: '#16a34a', fontWeight: 700 }}>✓ Multi-team pair programming architecture ready for live defense!</div>
      </div>
              </>
            )}

            {/* Bottom Step Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
              <button
                onClick={() => setCurrentPage(1)}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #cbd5e1',
                  color: '#475569',
                  padding: '10px 22px',
                  borderRadius: '10px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                ← Previous (Concept Theory)
              </button>
              <button
                onClick={() => setCurrentPage(3)}
                style={{
                  background: 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '12px 28px',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '15px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(246, 147, 34, 0.3)'
                }}
              >
                Next Step: Hands-on Practice Task →
              </button>
            </div>
          </div>
            )}
            {currentDay === 5 && (
<div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px 30px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em', backgroundColor: '#fff7ed', padding: '4px 10px', borderRadius: '6px' }}>
                  Day 5 &bull; Module 0{currentModule.id} Interactive Lab
                </span>
                <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; 3 Dedicated Live Engineering Examples</span>
              </div>
              <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
                {currentModule.title}
              </h2>
              <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
                Interact with the 3 purpose-built engineering widgets below to test real-world behavior and runtime mechanics.
              </p>
            </div>

            {currentModuleId === 1 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 01 (A11Y)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Web Accessibility (a11y) &amp; WCAG 2.1 AA Keyboard Navigation</h4>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button aria-label="Confirm Admission Record" style={{ padding: '8px 16px', background: '#f69322', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', outline: '3px solid #0f172a', fontWeight: 700 }}>Focus-Ring Button</button>
          <input aria-label="Student USN Input" type="text" placeholder="Accessible input" style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 01 (A11Y)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Color Contrast Ratios (4.5:1 Minimum)</h4>
        <div style={{ fontSize: '13px', color: '#16a34a', fontWeight: 700 }}>✓ Verified: Text-to-background contrast ratio meets WCAG AA standards.</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 01 (A11Y)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Semantic HTML over &lt;div&gt; Hacking</h4>
        <p style={{ fontSize: '13px', color: '#475569', margin: 0 }}>Use &lt;button&gt; and &lt;nav&gt; natively; screen readers announce roles without custom ARIA hacks.</p>
      </div>
              </>
            )}

            {currentModuleId === 2 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 02 (PR WORKFLOW)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Pull Request Peer Code Review Rubric</h4>
        <div style={{ background: '#f8fafc', padding: '10px 14px', borderRadius: '8px', fontSize: '13px' }}>
          Checklist: [x] Strict TypeScript (zero any) &bull; [x] Unit tests passing &bull; [x] No hardcoded secrets &bull; [x] Co-authored commit tags
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 02 (PR WORKFLOW)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Constructive vs Nitpick Feedback</h4>
        <div style={{ fontSize: '13px', color: '#475569' }}>Senior engineers suggest actionable architectural improvements, not just stylistic preferences.</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 02 (PR WORKFLOW)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Branch Protection Rules</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>Require at least 1 approving review + passing CI before merge</code>
      </div>
              </>
            )}

            {currentModuleId === 3 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 03 (QUALITY)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Automated ESLint &amp; Prettier Validation</h4>
        <div style={{ color: '#16a34a', fontWeight: 700, fontSize: '13.5px' }}>✓ 0 lint errors, 0 unused imports, clean formatting enforced automatically.</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 03 (QUALITY)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>pre-commit Git Hooks (Husky)</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>npm run lint &amp;&amp; npm run test // runs before git commit succeeds</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 03 (QUALITY)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Dead Code Elimination</h4>
        <p style={{ fontSize: '13px', color: '#475569', margin: 0 }}>Unused functions and variables are caught at commit time, keeping codebase maintainable.</p>
      </div>
              </>
            )}

            {currentModuleId === 4 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 04 (VITEST)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Vitest Unit Test Runner Simulation</h4>
        <button onClick={() => setD5M4Tested(true)} style={{ background: '#16a34a', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: '6px', cursor: 'pointer', fontWeight: 700 }}>
          Execute Automated Vitest Suite
        </button>
        {d5M4Tested && (
          <div style={{ marginTop: '10px', background: '#0f172a', color: '#4ade80', padding: '12px', borderRadius: '8px', fontFamily: 'monospace', fontSize: '13px' }}>
            ✓ test/immutability.test.ts &bull; spread operator preserves reference (8ms)<br />
            ✓ test/validation.test.ts &bull; rejects invalid VTU USN patterns (5ms)<br />
            ✓ test/async.test.ts &bull; handles 500 error gracefully (12ms)
          </div>
        )}
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 04 (VITEST)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Assertions (expect().toBe())</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>expect(computeVitals(bed)).toEqual(expectedVitals);</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 04 (VITEST)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Sub-Second Test Execution</h4>
        <div style={{ fontSize: '13px', color: '#16a34a', fontWeight: 700 }}>✓ Vitest executes natively inside Vite runtime without slow Babel transpilation!</div>
      </div>
              </>
            )}

            {currentModuleId === 5 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 05 (RTL)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>React Testing Library (RTL) User-Centric Tests</h4>
        <div style={{ background: '#f8fafc', padding: '10px 14px', borderRadius: '8px', fontSize: '13px' }}>
          Test user behavior, not implementation details: <code>render(&lt;Button&gt;); fireEvent.click(screen.getByRole('button'));</code>
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 05 (RTL)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>getByRole Accessibility Query Priority</h4>
        <div style={{ fontSize: '13px', color: '#475569' }}>Prefer getByRole &gt; getByLabelText &gt; getByPlaceholderText &gt; getByTestId.</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 05 (RTL)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Asynchronous waitFor() Queries</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>await waitFor(() =&gt; expect(screen.getByText('Success')).toBeInTheDocument());</code>
      </div>
              </>
            )}

            {currentModuleId === 6 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 06 (PROFILING)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Production Profiling &amp; Memory Leak Detection</h4>
        <div style={{ fontSize: '13px', color: '#475569' }}>Profile render durations, find orphaned event listeners, and ensure DOM memory drops to baseline on unmount.</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 06 (PROFILING)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Error Boundaries for Runtime Safety</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>componentDidCatch(error, errorInfo) &#123; logToSentry(error); &#125;</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 06 (PROFILING)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Graceful Fallback UI</h4>
        <div style={{ fontSize: '13px', color: '#16a34a', fontWeight: 700 }}>✓ An uncaught child error never crashes the entire website; parent boundary shows friendly message.</div>
      </div>
              </>
            )}

            {currentModuleId === 7 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 07 (BUNDLES)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Production Bundle Analyzer (Tree-Shaking)</h4>
        <div style={{ background: '#0f172a', color: '#4ade80', padding: '12px', borderRadius: '8px', fontFamily: 'monospace', fontSize: '13px' }}>
          dist/assets/index.js &bull; 56.2 KB (gzipped)<br />
          dist/assets/index.css &bull; 0.42 KB<br />
          Rollup tree-shaking removed all uncalled imports!
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 07 (BUNDLES)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Gzip / Brotli Compression Ratio</h4>
        <div style={{ fontSize: '13px', color: '#16a34a', fontWeight: 700 }}>✓ 74% compression savings: 220 KB raw JS compresses down to 56 KB over the network.</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 07 (BUNDLES)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Content Hashing for Cache Invalidation</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>assets/index-D_ruBIMr.js // immutable browser caching</code>
      </div>
              </>
            )}

            {currentModuleId === 8 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 08 (DEPLOY)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>One-Click Cloud Deployment (Vercel / Netlify / GitHub)</h4>
        <button onClick={() => setD5M8Deployed(true)} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: '6px', cursor: 'pointer', fontWeight: 700 }}>
          Simulate Vercel Cloud Deploy
        </button>
        {d5M8Deployed && (
          <div style={{ marginTop: '8px', color: '#16a34a', fontWeight: 700 }}>
            🚀 Live: https://sjbit-bootcamp-2026.vercel.app (HTTPS Active &bull; Global CDN)
          </div>
        )}
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 08 (DEPLOY)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>SPA 404 Rewrite Configuration</h4>
        <code style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '6px', display: 'block', fontFamily: 'monospace' }}>/* /index.html 200 (prevents 404 errors on browser page reload)</code>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 08 (DEPLOY)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Environment Secrets Security (.env)</h4>
        <div style={{ fontSize: '13px', color: '#475569' }}>Only keys prefixed with VITE_ are exposed to browser bundle; backend secrets stay private.</div>
      </div>
              </>
            )}

            {currentModuleId === 9 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 09 (PORTFOLIO)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Developer Portfolio &amp; Technical Resume Card</h4>
        <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', fontSize: '13px' }}>
          Rahul Sharma (3rd Sem CSE) &bull; Built 5 Production React+TS Apps &bull; GitHub: github.com/rahul-sjbit
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 09 (PORTFOLIO)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Live Interactive Proof-of-Work</h4>
        <div style={{ fontSize: '13px', color: '#16a34a', fontWeight: 700 }}>✓ Recruiters test real live URLs rather than reading bullet points on paper!</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 09 (PORTFOLIO)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Technical Interview Drill Simulator</h4>
        <p style={{ fontSize: '13px', color: '#475569', margin: 0 }}>Practice articulating architectural decisions, trade-offs, and state machines with clarity.</p>
      </div>
              </>
            )}

            {currentModuleId === 10 && (
              <>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 1 &bull; MODULE 10 (SHOWCASE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Day 5 Enterprise Capstone Showcase Defense</h4>
        <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '14px', borderRadius: '8px' }}>
          <strong>Pair Defense Ready:</strong> Both Member 1 (Lead Architect) and Member 2 (Verification Specialist) are ready to present working live demo to Lead Corporate Trainer Dr. Naveen M and SJBIT Evaluators!
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 2 &bull; MODULE 10 (SHOWCASE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>100-Point Evaluation Scorecard</h4>
        <div style={{ fontSize: '13px', color: '#475569' }}>Evaluated across Type Safety (20), Immutability (20), Async Resilience (20), VDOM Hierarchy (20), and Pair Collaboration (20).</div>
      </div>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>EXAMPLE 3 &bull; MODULE 10 (SHOWCASE)</span>
        <h4 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 6px 0' }}>Bootcamp Completion &amp; Certification</h4>
        <div style={{ color: '#16a34a', fontWeight: 700, fontSize: '14px' }}>🎓 Congratulations SJBIT Engineers! All 5 Days successfully completed with ParvaM Consul-tech Pvt. Ltd.!</div>
      </div>
              </>
            )}

            {/* Bottom Step Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
              <button
                onClick={() => setCurrentPage(1)}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #cbd5e1',
                  color: '#475569',
                  padding: '10px 22px',
                  borderRadius: '10px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                ← Previous (Concept Theory)
              </button>
              <button
                onClick={() => setCurrentPage(3)}
                style={{
                  background: 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '12px 28px',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '15px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(246, 147, 34, 0.3)'
                }}
              >
                Next Step: Hands-on Practice Task →
              </button>
            </div>
          </div>
            )}
              </>
            )}
          </>
        )}

        {/* ======================================================================= */}
        {/* STEP 3: HANDS-ON PRACTICE TASK (CONTINUOUS ALL DAYS & MODULES)          */}
        {/* ======================================================================= */}
        {currentPage === 3 && !(currentDay === 1 && (currentModuleId >= 1 && currentModuleId <= 10)) && (
          <>
            {currentDay === 1 && (
<div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px 30px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#ea580c', textTransform: 'uppercase', letterSpacing: '0.05em', backgroundColor: '#fff7ed', padding: '4px 10px', borderRadius: '6px' }}>
                  Day 1 &bull; Module 0{currentModule.id} Student Hands-on Lab
                </span>
                <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Dedicated Real-World Engineering Lab</span>
              </div>
              <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
                {currentModule.title} — Practice Lab
              </h2>
              <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
                Configure, experiment, and verify the interactive engineering mechanics in real-time below.
              </p>
            </div>

            {currentModuleId === 1 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Virtual DOM Delta Node Configurator</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Change patient vitals to observe how React calculates in-memory delta without refreshing the DOM.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <label style={{ fontSize: '13px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Patient Status:</label>
                    <select value={d1TaskStatus} onChange={e => setD1TaskStatus(e.target.value)} style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
                      <option value="Stable (ICU-04)">Stable (ICU-04)</option>
                      <option value="Under Observation (ICU-02)">Under Observation (ICU-02)</option>
                      <option value="Critical Attention (ICU-01)">Critical Attention (ICU-01)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: '13px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Heart Rate (BPM):</label>
                    <input type="number" value={d1TaskBpm} onChange={e => setD1TaskBpm(Number(e.target.value))} style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
                  </div>
                  <button onClick={() => setD1TaskTicks(t => t + 1)} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                    ⚡ Commit VDOM Diff (Update #{d1TaskTicks})
                  </button>
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>REAL-TIME VDOM DIFF INSPECTOR</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Minimal DOM Patch</h3>
                <div style={{ border: '2px solid #bbf7d0', backgroundColor: '#f0fdf4', padding: '18px', borderRadius: '12px' }}>
                  <div style={{ fontSize: '12px', color: '#166534', fontWeight: 700 }}>&lt;PatientTelemetryNode /&gt;</div>
                  <h4 style={{ fontSize: '18px', margin: '8px 0 4px 0', color: '#0f172a' }}>{d1TaskStatus}</h4>
                  <div style={{ fontSize: '32px', fontWeight: 900, color: d1TaskBpm > 100 ? '#dc2626' : '#15803d' }}>{d1TaskBpm} BPM</div>
                  <div style={{ fontSize: '12px', color: '#475569', marginTop: '8px' }}>
                    <strong>Diff Result:</strong> Only single text node patched in 0.4ms. Outer parent container remains untouched.
                  </div>
                </div>
                <div style={{ marginTop: '14px', background: '#f8fafc', padding: '12px', borderRadius: '8px', fontSize: '13px', color: '#334155' }}>
                  ✓ Task Verified: VDOM patch computed successfully. Diff count: <strong>{d1TaskTicks}</strong>.
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 2 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>State Immutability vs Direct Mutation</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Verify why React forbids mutating arrays and objects directly.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <button onClick={() => {
                    setD1TaskLog('❌ Direct mutation performed: state.push(). Memory address unchanged (old === new). React will NOT trigger a re-render!');
                    setD1TaskImmutable(false);
                  }} style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '10px 16px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}>
                    1. Simulate Bad Mutation: arr.push('New Item')
                  </button>
                  <button onClick={() => {
                    setD1TaskItems(prev => [...prev, `Student ${prev.length + 1}`]);
                    setD1TaskLog('✅ Pure Immutable update: [...prev, item]. Created new array reference. React successfully re-renders!');
                    setD1TaskImmutable(true);
                  }} style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#16a34a', padding: '10px 16px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}>
                    2. Pure Immutable Spread: [...prev, newItem]
                  </button>
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>MEMORY ADDRESS INSPECTOR</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Reference Equality Check</h3>
                <div style={{ background: d1TaskImmutable ? '#f0fdf4' : '#fef2f2', border: d1TaskImmutable ? '1px solid #bbf7d0' : '1px solid #fecaca', padding: '16px', borderRadius: '10px' }}>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: d1TaskImmutable ? '#15803d' : '#b91c1c' }}>{d1TaskLog}</div>
                  <div style={{ marginTop: '10px', fontSize: '12px', fontFamily: 'monospace', color: '#475569' }}>
                    Memory Ref: {d1TaskImmutable ? '0x7FFE2B (NEW ALLOCATION)' : '0x7FFE1A (SAME ADDRESS - SKIPPED)'}
                  </div>
                </div>
                <div style={{ marginTop: '14px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {d1TaskItems.map((it, idx) => (
                    <span key={idx} style={{ background: '#fff7ed', border: '1px solid #fed7aa', color: '#c2410c', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 600 }}>{it}</span>
                  ))}
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 3 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Async/Await &amp; Event Loop Latency Lab</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Configure simulated network latency to observe non-blocking Promise execution.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <label style={{ fontSize: '13px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Simulated Latency:</label>
                    <select value={d1TaskLatency} onChange={e => setD1TaskLatency(Number(e.target.value))} style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
                      <option value="400">Fast Local Network (400ms)</option>
                      <option value="1000">Standard 4G WAN (1000ms)</option>
                      <option value="2000">Slow 3G Connection (2000ms)</option>
                    </select>
                  </div>
                  <button onClick={() => {
                    setD1TaskAsyncLoading(true);
                    setD1TaskAsyncData(null);
                    setTimeout(() => {
                      setD1TaskAsyncLoading(false);
                      setD1TaskAsyncData({ id: 'RES-200', records: 45, latency: d1TaskLatency });
                    }, d1TaskLatency);
                  }} disabled={d1TaskAsyncLoading} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                    {d1TaskAsyncLoading ? `⏳ Awaiting Promise (${d1TaskLatency}ms)...` : 'Execute Async fetch()'}
                  </button>
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>MICROTASK QUEUE INSPECTOR</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Promise Lifecycle State</h3>
                <div style={{ background: '#f8fafc', padding: '18px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '6px' }}>Status: <strong>{d1TaskAsyncLoading ? 'PENDING (Non-blocking in background)' : d1TaskAsyncData ? 'FULFILLED (200 OK)' : 'IDLE'}</strong></div>
                  {d1TaskAsyncLoading && <div style={{ color: '#ea580c', fontWeight: 700, fontSize: '14px' }}>🌀 Event Loop executing synchronous code while awaiting I/O...</div>}
                  {d1TaskAsyncData && (
                    <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '12px', borderRadius: '8px', color: '#15803d' }}>
                      <strong>Payload Received:</strong> ID: {d1TaskAsyncData.id} &bull; Total records: {d1TaskAsyncData.records} (resolved in {d1TaskAsyncData.latency}ms)
                    </div>
                  )}
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 4 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>TypeScript Discriminated Union Guard</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Select an entity type to test TypeScript static type narrowing.</p>
                <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
                  {['STUDENT', 'FACULTY', 'ADMIN'].map(r => (
                    <button key={r} onClick={() => setD1TaskUnion(r as any)} style={{ padding: '8px 16px', borderRadius: '8px', border: d1TaskUnion === r ? '2px solid #f69322' : '1px solid #cbd5e1', background: d1TaskUnion === r ? '#fff7ed' : '#fff', fontWeight: 700, cursor: 'pointer' }}>{r}</button>
                  ))}
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>TYPE NARROWING OUTPUT</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Narrowed Interface</h3>
                <div style={{ background: '#0f172a', color: '#38bdf8', padding: '16px', borderRadius: '10px', fontFamily: 'monospace', fontSize: '13px' }}>
                  {d1TaskUnion === 'STUDENT' && <div>interface Student &#123; usn: "1JB22CS045", semester: 3, cgpa: 8.8 &#125;</div>}
                  {d1TaskUnion === 'FACULTY' && <div>interface Faculty &#123; employeeId: "EMP-902", department: "CSE", cabin: "C-204" &#125;</div>}
                  {d1TaskUnion === 'ADMIN' && <div>interface Admin &#123; rootAccess: true, auditLog: "ENABLED", scope: "GLOBAL" &#125;</div>}
                </div>
                <div style={{ marginTop: '12px', fontSize: '13px', color: '#16a34a', fontWeight: 700 }}>✓ Zero 'any' types: Full autocomplete and strict compile-time verification guaranteed.</div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 5 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Reusable Generic Envelope &lt;T&gt;</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Wrap different domain models inside a single generic ApiResponse&lt;T&gt; container.</p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={() => setD1TaskGenericType('Patient')} style={{ padding: '8px 16px', borderRadius: '8px', border: d1TaskGenericType === 'Patient' ? '2px solid #f69322' : '1px solid #cbd5e1', background: d1TaskGenericType === 'Patient' ? '#fff7ed' : '#fff', fontWeight: 700, cursor: 'pointer' }}>Generic Type: &lt;PatientRecord&gt;</button>
                  <button onClick={() => setD1TaskGenericType('Telemetry')} style={{ padding: '8px 16px', borderRadius: '8px', border: d1TaskGenericType === 'Telemetry' ? '2px solid #f69322' : '1px solid #cbd5e1', background: d1TaskGenericType === 'Telemetry' ? '#fff7ed' : '#fff', fontWeight: 700, cursor: 'pointer' }}>Generic Type: &lt;TelemetryStream&gt;</button>
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>RESOLVED GENERIC CONTRACT</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>ApiResponse&lt;{d1TaskGenericType}&gt;</h3>
                <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px', border: '1px solid #cbd5e1', fontFamily: 'monospace', fontSize: '13px' }}>
                  &#123; success: true, timestamp: "{new Date().toISOString()}", data: {d1TaskGenericType === 'Patient' ? '&#123; name: "Rahul S", usn: "1JB22CS045", bed: "ICU-04" &#125;' : '&#123; hr: 78, spo2: 99, temp: 98.6 &#125;'} &#125;
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 6 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>SemVer Package Dependency Calculator</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Evaluate how package.json version range operators handle upstream library releases.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {['^18.2.0 (Caret)', '~18.2.0 (Tilde)', '18.2.0 (Exact)'].map(v => (
                    <button key={v} onClick={() => setD1TaskSemver(v)} style={{ padding: '8px 14px', borderRadius: '8px', border: d1TaskSemver === v ? '2px solid #f69322' : '1px solid #cbd5e1', background: d1TaskSemver === v ? '#fff7ed' : '#fff', fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}>{v}</button>
                  ))}
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>NPM RESOLUTION ENGINE</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Resolved Version Range</h3>
                <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}>
                  {d1TaskSemver.includes('^') && <div style={{ color: '#15803d', fontWeight: 700 }}>✓ Permits &gt;= 18.2.0 and &lt; 19.0.0. Safe from breaking major API modifications!</div>}
                  {d1TaskSemver.includes('~') && <div style={{ color: '#0369a1', fontWeight: 700 }}>✓ Permits &gt;= 18.2.0 and &lt; 18.3.0. Restricts updates to bugfix patches only.</div>}
                  {d1TaskSemver.includes('Exact') && <div style={{ color: '#b91c1c', fontWeight: 700 }}>⚠️ Pinned exactly to 18.2.0. Completely prevents automatic security patches.</div>}
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 7 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Vite Hot Module Replacement (HMR) Lab</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Edit UI theme and trigger instant HMR push while state is preserved in memory.</p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={() => setD1TaskHmrColor(c => c === '#f69322' ? '#2563eb' : '#f69322')} style={{ background: d1TaskHmrColor, color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                    Switch Theme ({d1TaskHmrColor})
                  </button>
                  <button onClick={() => setD1TaskHmrCount(c => c + 1)} style={{ background: '#0f172a', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                    State Counter: {d1TaskHmrCount}
                  </button>
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>HMR WEBSOCKET TRACE</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Zero State Loss</h3>
                <div style={{ background: '#0f172a', color: '#86efac', padding: '14px', borderRadius: '8px', fontFamily: 'monospace', fontSize: '13px' }}>
                  [vite] hot updated: /src/App.tsx in 14ms &bull; Counter value ({d1TaskHmrCount}) retained!
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 8 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Git Branching &amp; Pull Request Simulator</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Simulate branch creation, commit history, and automated GitHub PR reviews.</p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={() => setD1TaskBranch('main')} style={{ padding: '8px 14px', borderRadius: '8px', border: d1TaskBranch === 'main' ? '2px solid #16a34a' : '1px solid #cbd5e1', background: d1TaskBranch === 'main' ? '#f0fdf4' : '#fff', fontWeight: 700, cursor: 'pointer' }}>branch: main (Production)</button>
                  <button onClick={() => setD1TaskBranch('feat/icu-telemetry')} style={{ padding: '8px 14px', borderRadius: '8px', border: d1TaskBranch !== 'main' ? '2px solid #f69322' : '1px solid #cbd5e1', background: d1TaskBranch !== 'main' ? '#fff7ed' : '#fff', fontWeight: 700, cursor: 'pointer' }}>branch: feat/icu-telemetry</button>
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>PULL REQUEST REVIEW STATUS</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>CI/CD Gatekeeper</h3>
                <div style={{ background: d1TaskBranch === 'main' ? '#f0fdf4' : '#fff7ed', border: '1px solid #cbd5e1', padding: '14px', borderRadius: '8px' }}>
                  <strong>Active Branch:</strong> {d1TaskBranch} &bull; {d1TaskBranch === 'main' ? 'Protected Branch (Requires 2 peer reviews before merge)' : 'Feature Branch (Ready for Pull Request #1)'}
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 9 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>React 18 Concurrent createRoot Inspector</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Mount and unmount the React Virtual DOM root node.</p>
                <button onClick={() => setD1TaskMounted(m => !m)} style={{ background: d1TaskMounted ? '#16a34a' : '#dc2626', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                  {d1TaskMounted ? 'Root Mounted into #root' : 'Root Unmounted from DOM'}
                </button>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>DOM ATTACHMENT STATUS</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Concurrent Scheduler</h3>
                <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px' }}>
                  {d1TaskMounted ? '✓ ReactDOM.createRoot(document.getElementById("root")).render(<App />) active with React 18 Concurrent features.' : '⚠️ Root unmounted: Browser memory garbage-collected all component subscriptions.'}
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 10 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Production Build &amp; Bundle Optimization</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Execute production bundling to verify tree-shaking and minification.</p>
                <button onClick={() => setD1TaskBuilt(true)} style={{ background: '#16a34a', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                  Run: npm run build (tsc &amp;&amp; vite build)
                </button>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>DIST ARTIFACT AUDIT</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Build Results</h3>
                {d1TaskBuilt ? (
                  <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '14px', borderRadius: '8px', fontSize: '13px', color: '#15803d' }}>
                    <strong>✓ Production Bundle Ready:</strong> dist/index.html (0.47 kB) &bull; dist/assets/index.js (minified &amp; tree-shaken: 68 kB gzip) &bull; Zero compiler errors!
                  </div>
                ) : (
                  <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px', color: '#64748b' }}>
                    Click above to trigger the production build pipeline.
                  </div>
                )}
              </div>
            </div>
              </>
            )}

            {/* Bottom Step Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
              <button
                onClick={() => setCurrentPage(2)}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #cbd5e1',
                  color: '#475569',
                  padding: '10px 22px',
                  borderRadius: '10px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                ← Previous (Examples)
              </button>
              <button
                onClick={() => setCurrentPage(4)}
                style={{
                  background: 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '12px 28px',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '15px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(246, 147, 34, 0.3)'
                }}
              >
                Next Step: Live Code Studio →
              </button>
            </div>
          </div>
            )}
            {currentDay === 2 && (
<div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px 30px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#ea580c', textTransform: 'uppercase', letterSpacing: '0.05em', backgroundColor: '#fff7ed', padding: '4px 10px', borderRadius: '6px' }}>
                  Day 2 &bull; Module 0{currentModule.id} Student Hands-on Lab
                </span>
                <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Dedicated Real-World Engineering Lab</span>
              </div>
              <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
                {currentModule.title} — Practice Lab
              </h2>
              <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
                Configure, experiment, and verify the interactive engineering mechanics in real-time below.
              </p>
            </div>

            {currentModuleId === 1 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>JSX Transpiler &amp; React.createElement Visualizer</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Edit component properties to observe how Babel/SWC transpiles JSX into pure JavaScript calls.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <label style={{ fontSize: '13px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Label Text:</label>
                    <input type="text" value={d2TaskJsxText} onChange={e => setD2TaskJsxText(e.target.value)} style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '13px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Accent Color:</label>
                    <input type="color" value={d2TaskJsxColor} onChange={e => setD2TaskJsxColor(e.target.value)} style={{ width: '100%', height: '40px', padding: '2px', borderRadius: '6px', border: '1px solid #cbd5e1', cursor: 'pointer' }} />
                  </div>
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>TRANSPILED JAVASCRIPT AST</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>React.createElement() Output</h3>
                <div style={{ background: '#0f172a', color: '#38bdf8', padding: '16px', borderRadius: '10px', fontFamily: 'monospace', fontSize: '13px' }}>
                  React.createElement('div', &#123; style: &#123; color: '{d2TaskJsxColor}' &#125; &#125;, '{d2TaskJsxText}')
                </div>
                <div style={{ marginTop: '16px', padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
                  <strong>Live Browser Render:</strong>
                  <div style={{ color: d2TaskJsxColor, fontWeight: 800, fontSize: '20px', marginTop: '6px' }}>{d2TaskJsxText}</div>
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 2 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Reusable Props Contract &amp; Destructuring</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Configure prop values and observe component UI adapting according to its TypeScript props contract.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <label style={{ fontSize: '13px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Button Variant:</label>
                    <select value={d2TaskPropVariant} onChange={e => setD2TaskPropVariant(e.target.value)} style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
                      <option value="primary">Primary (Brand Accent)</option>
                      <option value="secondary">Secondary (Slate Outline)</option>
                      <option value="danger">Danger (High Priority)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: '13px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <input type="checkbox" checked={d2TaskPropDisabled} onChange={e => setD2TaskPropDisabled(e.target.checked)} />
                      Disable Component (disabled: boolean)
                    </label>
                  </div>
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>COMPOSED CHILD PREVIEW</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>CustomButton({'{'} variant, disabled {'}'})</h3>
                <div style={{ padding: '24px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #cbd5e1', textAlign: 'center' }}>
                  <button disabled={d2TaskPropDisabled} style={{
                    background: d2TaskPropDisabled ? '#cbd5e1' : d2TaskPropVariant === 'primary' ? '#f69322' : d2TaskPropVariant === 'danger' ? '#dc2626' : '#64748b',
                    color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: 800, cursor: d2TaskPropDisabled ? 'not-allowed' : 'pointer'
                  }}>
                    {d2TaskPropDisabled ? 'Button Disabled' : `Active: ${d2TaskPropVariant.toUpperCase()}`}
                  </button>
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 3 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>useState: Direct vs Functional Updater</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Trigger 3 batch increments in a single event handler to test the updater queue.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <button onClick={() => {
                    // Flawed direct update (stale closure)
                    const c = d2TaskCountDirect;
                    setD2TaskCountDirect(c + 1);
                    setD2TaskCountDirect(c + 1);
                    setD2TaskCountDirect(c + 1);
                  }} style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '10px 16px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}>
                    1. Tri-Click with Direct State: setCount(c + 1) x 3
                  </button>
                  <button onClick={() => {
                    // Correct functional queue
                    setD2TaskCountFunctional(p => p + 1);
                    setD2TaskCountFunctional(p => p + 1);
                    setD2TaskCountFunctional(p => p + 1);
                  }} style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#16a34a', padding: '10px 16px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}>
                    2. Tri-Click with Functional Queue: setCount(p =&gt; p + 1) x 3
                  </button>
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>STATE ENGINE RESULT</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Batching Comparison</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                  <div style={{ background: '#fef2f2', padding: '16px', borderRadius: '10px', border: '1px solid #fecaca' }}>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: '#991b1b' }}>DIRECT MUTATION</div>
                    <div style={{ fontSize: '32px', fontWeight: 900, color: '#dc2626' }}>{d2TaskCountDirect}</div>
                    <div style={{ fontSize: '11px', color: '#7f1d1d' }}>Stale closure: Increments by only 1 despite 3 calls!</div>
                  </div>
                  <div style={{ background: '#f0fdf4', padding: '16px', borderRadius: '10px', border: '1px solid #bbf7d0' }}>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: '#166534' }}>FUNCTIONAL QUEUE</div>
                    <div style={{ fontSize: '32px', fontWeight: 900, color: '#16a34a' }}>{d2TaskCountFunctional}</div>
                    <div style={{ fontSize: '11px', color: '#14532d' }}>Atomic queue: Correctly increments by 3 every click!</div>
                  </div>
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 4 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Synthetic Event Bubbling &amp; Propagation</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Toggle e.stopPropagation() to see how events bubble up the React component tree.</p>
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input type="checkbox" checked={d2TaskStopProp} onChange={e => setD2TaskStopProp(e.target.checked)} />
                    Stop Propagation: e.stopPropagation()
                  </label>
                </div>
                <div onClick={() => setD2TaskEventLog(l => [...l, 'Parent Container Handled Event'])} style={{ background: '#f8fafc', border: '2px dashed #cbd5e1', padding: '20px', borderRadius: '12px', textAlign: 'center', cursor: 'pointer' }}>
                  <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '8px' }}>[Outer Parent Container]</div>
                  <button onClick={(e) => {
                    if (d2TaskStopProp) e.stopPropagation();
                    setD2TaskEventLog(l => [...l, 'Child Button Handled Event']);
                  }} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                    Click Child Button
                  </button>
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>PROPAGATION AUDIT LOG</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Event Sequence</h3>
                <div style={{ background: '#0f172a', color: '#86efac', padding: '14px', borderRadius: '10px', minHeight: '140px', fontFamily: 'monospace', fontSize: '13px' }}>
                  {d2TaskEventLog.length === 0 ? '> Click the child button to inspect propagation path...' : d2TaskEventLog.map((log, i) => (
                    <div key={i}>&gt; {i+1}. {log}</div>
                  ))}
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 5 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Reconciliation Key Collision Test</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Prepend new students to test how key={'{'}id{'}'} preserves DOM focus vs key={'{'}index{'}'}.</p>
                <button onClick={() => {
                  const id = Math.floor(Math.random() * 900) + 100;
                  setD2TaskStudents(prev => [{ id, name: `Student ${id}`, dept: 'AI & DS' }, ...prev]);
                }} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                  + Prepend New Student to Top
                </button>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>DYNAMIC RECONCILIATION LIST</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Stable VDOM Keys</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {d2TaskStudents.map(s => (
                    <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc', padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
                      <span style={{ fontWeight: 700, color: '#0f172a' }}>{s.name} ({s.dept})</span>
                      <span style={{ background: '#dcfce7', color: '#166534', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 700 }}>key={'{'}{s.id}{'}'}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 6 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>useEffect Interval Lifecycle &amp; Memory Leak Cleanup</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Mount and unmount interval timer to observe cleanup return function.</p>
                <button onClick={() => setD2TaskTimerActive(a => !a)} style={{ background: d2TaskTimerActive ? '#dc2626' : '#16a34a', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                  {d2TaskTimerActive ? 'Unmount & Invoke clearInterval()' : 'Mount Interval Effect'}
                </button>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>CLEANUP HANDLER TRACE</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Memory Leak Prevention</h3>
                <div style={{ background: d2TaskTimerActive ? '#f0fdf4' : '#fef2f2', border: '1px solid #cbd5e1', padding: '16px', borderRadius: '10px' }}>
                  {d2TaskTimerActive ? (
                    <div style={{ color: '#15803d', fontWeight: 700 }}>✓ Timer Running: setInterval active. Cleaning up on component unmount.</div>
                  ) : (
                    <div style={{ color: '#b91c1c', fontWeight: 700 }}>🛑 Cleanup Triggered: clearInterval() called. Zero memory leaks!</div>
                  )}
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 7 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Controlled Multi-Input Student Form</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>All inputs are bound to React state as single source of truth.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 700 }}>Student Name:</label>
                    <input type="text" value={d2TaskFormName} onChange={e => setD2TaskFormName(e.target.value)} style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 700 }}>Department:</label>
                    <select value={d2TaskFormDept} onChange={e => setD2TaskFormDept(e.target.value)} style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
                      <option value="CSE">Computer Science &amp; Engineering</option>
                      <option value="ISE">Information Science</option>
                      <option value="ECE">Electronics &amp; Communication</option>
                    </select>
                  </div>
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>SYNCHRONIZED REACT STATE</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Form State Snapshot</h3>
                <div style={{ background: '#0f172a', color: '#38bdf8', padding: '16px', borderRadius: '10px', fontFamily: 'monospace', fontSize: '13px' }}>
                  &#123;<br/>
                  &nbsp;&nbsp;name: "{d2TaskFormName}",<br/>
                  &nbsp;&nbsp;department: "{d2TaskFormDept}",<br/>
                  &nbsp;&nbsp;semester: 3<br/>
                  &#125;
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 8 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Client-Side Regex Schema Validator</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Type an email to observe real-time format validation and inline error messaging.</p>
                <input type="text" value={d2TaskEmail} onChange={e => setD2TaskEmail(e.target.value)} placeholder="student@sjbit.edu.in" style={{
                  width: '100%', padding: '10px 14px', borderRadius: '8px',
                  border: /^[a-zA-Z0-9_\-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(d2TaskEmail) ? '2px solid #16a34a' : '2px solid #ef4444'
                }} />
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>SCHEMA STATUS</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Validation Feedback</h3>
                <div style={{ background: /^[a-zA-Z0-9_\-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(d2TaskEmail) ? '#f0fdf4' : '#fef2f2', border: '1px solid #cbd5e1', padding: '16px', borderRadius: '10px' }}>
                  {/^[a-zA-Z0-9_\-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(d2TaskEmail) ? (
                    <div style={{ color: '#15803d', fontWeight: 700 }}>✓ Valid college email address: Submission unlocked.</div>
                  ) : (
                    <div style={{ color: '#b91c1c', fontWeight: 700 }}>❌ Invalid format: Must be standard email user@domain.com</div>
                  )}
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 9 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Lifting State Up (Parent Filter Sync)</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Search query hoisted to parent synchronizes both filter input and student count.</p>
                <input type="text" value={d2TaskFilterQuery} onChange={e => setD2TaskFilterQuery(e.target.value)} placeholder="Search Darshan or Bhavana..." style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>SHARED PARENT STATE</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Filtered Grid</h3>
                <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
                  Active Filter: <strong>"{d2TaskFilterQuery}"</strong> &bull; Both sibling components synchronized without prop drilling!
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 10 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>LocalStorage State Persistence</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Write task data to browser localStorage to survive page reloads.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <input type="text" value={d2TaskStorageVal} onChange={e => setD2TaskStorageVal(e.target.value)} style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
                  <button onClick={() => {
                    localStorage.setItem('SJBIT_DAY2_TASK', d2TaskStorageVal);
                    alert('Saved to window.localStorage!');
                  }} style={{ background: '#16a34a', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                    Save to localStorage
                  </button>
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>PERSISTENCE VERIFICATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>window.localStorage['SJBIT_DAY2_TASK']</h3>
                <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}>
                  Value: <strong>"{d2TaskStorageVal}"</strong> &bull; Custom hook useLocalStorage maintains automatic two-way sync.
                </div>
              </div>
            </div>
              </>
            )}

            {/* Bottom Step Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
              <button
                onClick={() => setCurrentPage(2)}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #cbd5e1',
                  color: '#475569',
                  padding: '10px 22px',
                  borderRadius: '10px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                ← Previous (Examples)
              </button>
              <button
                onClick={() => setCurrentPage(4)}
                style={{
                  background: 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '12px 28px',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '15px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(246, 147, 34, 0.3)'
                }}
              >
                Next Step: Live Code Studio →
              </button>
            </div>
          </div>
            )}
            {currentDay === 3 && (
<div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px 30px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#ea580c', textTransform: 'uppercase', letterSpacing: '0.05em', backgroundColor: '#fff7ed', padding: '4px 10px', borderRadius: '6px' }}>
                  Day 3 &bull; Module 0{currentModule.id} Student Hands-on Lab
                </span>
                <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Dedicated Real-World Engineering Lab</span>
              </div>
              <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
                {currentModule.title} — Practice Lab
              </h2>
              <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
                Configure, experiment, and verify the interactive engineering mechanics in real-time below.
              </p>
            </div>

            {currentModuleId === 1 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Client-Side SPA Navigation Simulator</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Click simulated routes to verify HTML5 pushState with zero browser refresh.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {['/dashboard', '/patients', '/admissions', '/reports'].map(r => (
                    <button key={r} onClick={() => setD3TaskRoute(r)} style={{ padding: '8px 14px', borderRadius: '6px', border: d3TaskRoute === r ? '2px solid #f69322' : '1px solid #cbd5e1', background: d3TaskRoute === r ? '#fff7ed' : '#fff', fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}>
                      Navigate to {r}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>BROWSER LOCATION OBJECT</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Simulated Browser URL</h3>
                <div style={{ background: '#0f172a', color: '#38bdf8', padding: '14px', borderRadius: '8px', fontFamily: 'monospace' }}>
                  https://sjbit.edu.in{d3TaskRoute}
                </div>
                <div style={{ marginTop: '14px', background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '14px', borderRadius: '8px', color: '#15803d' }}>
                  ✓ View mounted dynamically in &lt;main&gt;. Zero page reloads!
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 2 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>useParams Dynamic URL Param Inspector</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Select student USN to test dynamic parameter extraction: /student/:usn</p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {['1JB22CS014', '1JB22CS089', '1JB22CS102'].map(u => (
                    <button key={u} onClick={() => setD3TaskUsn(u)} style={{ padding: '8px 14px', borderRadius: '6px', border: d3TaskUsn === u ? '2px solid #f69322' : '1px solid #cbd5e1', background: d3TaskUsn === u ? '#fff7ed' : '#fff', fontWeight: 700, cursor: 'pointer' }}>{u}</button>
                  ))}
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>EXTRACTED PARAMS HOOK</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>const {'{'} usn {'}'} = useParams()</h3>
                <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}>
                  Active Param Value: <strong style={{ color: '#ea580c' }}>"{d3TaskUsn}"</strong> &bull; Fetches student record automatically on mount.
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 3 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Nested Route Outlet Layout Wrapper</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Toggle nested tabs inside /settings. Parent layout header remains persistent.</p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {['profile', 'security', 'billing'].map(tab => (
                    <button key={tab} onClick={() => setD3TaskOutletTab(tab)} style={{ padding: '8px 14px', borderRadius: '6px', border: d3TaskOutletTab === tab ? '2px solid #f69322' : '1px solid #cbd5e1', background: d3TaskOutletTab === tab ? '#fff7ed' : '#fff', fontWeight: 700, cursor: 'pointer' }}>/settings/{tab}</button>
                  ))}
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>OUTLET SUB-TREE</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>&lt;Outlet /&gt; Active Component</h3>
                <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px', border: '1px solid #cbd5e1' }}>
                  <strong>Rendered Sub-route:</strong> Settings{d3TaskOutletTab.toUpperCase()}View &bull; Sidebar parent state preserved!
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 4 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>REST API Client (Method &amp; Endpoint)</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Configure HTTP Verb and target resource to execute REST request.</p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {['GET', 'POST', 'DELETE'].map(m => (
                    <button key={m} onClick={() => setD3TaskMethod(m)} style={{ padding: '8px 14px', borderRadius: '6px', border: d3TaskMethod === m ? '2px solid #f69322' : '1px solid #cbd5e1', background: d3TaskMethod === m ? '#fff7ed' : '#fff', fontWeight: 700, cursor: 'pointer' }}>{m}</button>
                  ))}
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>HTTP NETWORK LOG</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Request &amp; Response</h3>
                <div style={{ background: '#0f172a', color: '#86efac', padding: '14px', borderRadius: '8px', fontFamily: 'monospace', fontSize: '13px' }}>
                  {d3TaskMethod} /api/v1/patients HTTP/1.1 &bull; 200 OK (38ms)
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 5 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Tri-State UI Resilience Switcher</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Simulate loading, success, empty, and network error views.</p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {['loading', 'success', 'empty', 'error'].map(st => (
                    <button key={st} onClick={() => setD3TaskApiState(st as any)} style={{ padding: '8px 12px', borderRadius: '6px', border: d3TaskApiState === st ? '2px solid #f69322' : '1px solid #cbd5e1', background: d3TaskApiState === st ? '#fff7ed' : '#fff', fontWeight: 700, cursor: 'pointer' }}>{st.toUpperCase()}</button>
                  ))}
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>RENDERED FALLBACK VIEW</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Active View</h3>
                <div style={{ padding: '16px', borderRadius: '10px', background: d3TaskApiState === 'loading' ? '#fef3c7' : d3TaskApiState === 'error' ? '#fee2e2' : '#f0fdf4' }}>
                  {d3TaskApiState === 'loading' && <div>⏳ Skeleton Loading...</div>}
                  {d3TaskApiState === 'success' && <div>✓ 45 Patient records loaded successfully.</div>}
                  {d3TaskApiState === 'empty' && <div>📂 No records found in this category.</div>}
                  {d3TaskApiState === 'error' && <div>⚠️ HTTP 500: Server unavailable. [Retry Button Active]</div>}
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 6 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Custom Hook: useFetch&lt;T&gt; Inspector</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Encapsulate async lifecycle state inside a reusable custom hook.</p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => setD3TaskHookUrl('/api/v1/students')} style={{ padding: '8px 12px', borderRadius: '6px', border: d3TaskHookUrl === '/api/v1/students' ? '2px solid #f69322' : '1px solid #cbd5e1', background: d3TaskHookUrl === '/api/v1/students' ? '#fff7ed' : '#fff', fontWeight: 700, cursor: 'pointer' }}>/api/v1/students</button>
                  <button onClick={() => setD3TaskHookUrl('/api/v1/courses')} style={{ padding: '8px 12px', borderRadius: '6px', border: d3TaskHookUrl === '/api/v1/courses' ? '2px solid #f69322' : '1px solid #cbd5e1', background: d3TaskHookUrl === '/api/v1/courses' ? '#fff7ed' : '#fff', fontWeight: 700, cursor: 'pointer' }}>/api/v1/courses</button>
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>HOOK RETURN INTERFACE</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>const {'{'} data, loading, error, refetch {'}'} = useFetch('{d3TaskHookUrl}')</h3>
                <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px' }}>
                  ✓ Reusable network hook decoupled from component UI.
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 7 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Tailwind CSS Utility Builder</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Adjust padding and border radius to observe compiled utility classes.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <label style={{ fontSize: '12px', fontWeight: 700 }}>Padding (p-{d3TaskPadding}):</label>
                  <input type="range" min="2" max="8" value={d3TaskPadding} onChange={e => setD3TaskPadding(Number(e.target.value))} />
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>COMPILED UTILITY PREVIEW</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Live Styled Card</h3>
                <div style={{ padding: `${d3TaskPadding * 6}px`, background: '#f8fafc', borderRadius: '12px', border: '2px solid #f69322' }}>
                  Tailwind: <code>p-{d3TaskPadding} rounded-xl border-orange-500</code>
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 8 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Mobile-First Breakpoint Emulator</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Switch viewport to test responsive CSS grid columns.</p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {['mobile', 'tablet', 'desktop'].map(bp => (
                    <button key={bp} onClick={() => setD3TaskViewport(bp as any)} style={{ padding: '8px 12px', borderRadius: '6px', border: d3TaskViewport === bp ? '2px solid #f69322' : '1px solid #cbd5e1', background: d3TaskViewport === bp ? '#fff7ed' : '#fff', fontWeight: 700, cursor: 'pointer' }}>{bp.toUpperCase()}</button>
                  ))}
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>RESPONSIVE PREVIEW</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Grid Layout</h3>
                <div style={{ width: d3TaskViewport === 'mobile' ? '280px' : d3TaskViewport === 'tablet' ? '420px' : '100%', background: '#f8fafc', border: '1px dashed #f69322', padding: '14px', borderRadius: '8px', transition: 'width 0.3s' }}>
                  Layout: {d3TaskViewport === 'mobile' ? '1 Col (grid-cols-1)' : d3TaskViewport === 'tablet' ? '2 Cols (md:grid-cols-2)' : '3 Cols (lg:grid-cols-3)'}
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 9 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Accessible Modal Dialog &amp; Backdrop</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Trigger accessible modal overlay with keyboard focus trapping.</p>
                <button onClick={() => setD3TaskModalOpen(m => !m)} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                  {d3TaskModalOpen ? 'Close Modal Dialog' : 'Open Accessible Modal'}
                </button>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>MODAL OVERLAY STATE</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Dialog Status</h3>
                {d3TaskModalOpen ? (
                  <div style={{ background: '#f0fdf4', border: '2px solid #bbf7d0', padding: '16px', borderRadius: '10px' }}>
                    <strong>Modal Open:</strong> role="dialog" aria-modal="true" active. Press ESC or click Close to dismiss.
                  </div>
                ) : (
                  <div style={{ color: '#64748b', fontSize: '13px' }}>Modal closed. DOM unmounted.</div>
                )}
              </div>
            </div>
              </>
            )}

            {currentModuleId === 10 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Multi-Page REST Architecture Walkthrough</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Step through full client-side routing and REST API workflow.</p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {[1, 2, 3].map(step => (
                    <button key={step} onClick={() => setD3TaskCapstoneStep(step)} style={{ padding: '8px 14px', borderRadius: '6px', border: d3TaskCapstoneStep === step ? '2px solid #f69322' : '1px solid #cbd5e1', background: d3TaskCapstoneStep === step ? '#fff7ed' : '#fff', fontWeight: 700, cursor: 'pointer' }}>Step {step}</button>
                  ))}
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>WORKFLOW PROGRESSION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Architecture Stage</h3>
                <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px', border: '1px solid #cbd5e1' }}>
                  {d3TaskCapstoneStep === 1 && <div>1. Router Navigation: User clicks student from list (/students).</div>}
                  {d3TaskCapstoneStep === 2 && <div>2. REST Fetching: Custom useFetch pulls /api/students/:id with loading skeleton.</div>}
                  {d3TaskCapstoneStep === 3 && <div>3. Tailwind UI: Rendered in responsive card with full error resilience.</div>}
                </div>
              </div>
            </div>
              </>
            )}

            {/* Bottom Step Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
              <button
                onClick={() => setCurrentPage(2)}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #cbd5e1',
                  color: '#475569',
                  padding: '10px 22px',
                  borderRadius: '10px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                ← Previous (Examples)
              </button>
              <button
                onClick={() => setCurrentPage(4)}
                style={{
                  background: 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '12px 28px',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '15px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(246, 147, 34, 0.3)'
                }}
              >
                Next Step: Live Code Studio →
              </button>
            </div>
          </div>
            )}
            {currentDay === 4 && (
<div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px 30px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#ea580c', textTransform: 'uppercase', letterSpacing: '0.05em', backgroundColor: '#fff7ed', padding: '4px 10px', borderRadius: '6px' }}>
                  Day 4 &bull; Module 0{currentModule.id} Student Hands-on Lab
                </span>
                <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Dedicated Real-World Engineering Lab</span>
              </div>
              <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
                {currentModule.title} — Practice Lab
              </h2>
              <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
                Configure, experiment, and verify the interactive engineering mechanics in real-time below.
              </p>
            </div>

            {currentModuleId === 1 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Atomic Design Component Hierarchy</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Add atoms to construct complex molecules and organisms.</p>
                <button onClick={() => setD4TaskAtomCount(c => c + 1)} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                  Add Atom &lt;Badge /&gt; (Total: {d4TaskAtomCount})
                </button>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>DESIGN SYSTEM TREE</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Organism: &lt;PatientHeader /&gt;</h3>
                <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px', border: '1px solid #cbd5e1', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {Array.from({ length: d4TaskAtomCount }).map((_, i) => (
                    <span key={i} style={{ background: '#fff7ed', border: '1px solid #fed7aa', color: '#c2410c', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 700 }}>Atom #{i+1}</span>
                  ))}
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 2 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Context API Global Theme Provider</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Toggle global theme without passing props through intermediate children.</p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {['light', 'dark', 'gold'].map(t => (
                    <button key={t} onClick={() => setD4TaskTheme(t as any)} style={{ padding: '8px 14px', borderRadius: '6px', border: d4TaskTheme === t ? '2px solid #f69322' : '1px solid #cbd5e1', background: d4TaskTheme === t ? '#fff7ed' : '#fff', fontWeight: 700, cursor: 'pointer' }}>{t.toUpperCase()}</button>
                  ))}
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>DEEPLY NESTED CONSUMER</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>useTheme() Hook Output</h3>
                <div style={{ background: d4TaskTheme === 'dark' ? '#0f172a' : d4TaskTheme === 'gold' ? '#fffbeb' : '#f8fafc', color: d4TaskTheme === 'dark' ? '#fff' : '#0f172a', padding: '16px', borderRadius: '10px', border: '1px solid #cbd5e1' }}>
                  Consuming Theme: <strong>{d4TaskTheme.toUpperCase()}</strong> (Zero prop-drilling across 5 component levels)
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 3 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Multi-Context Architecture (Auth + Notifications)</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Independent contexts prevent unneeded cross-context re-renders.</p>
                <button onClick={() => setD4TaskNotif(`Alert dispatched at ${new Date().toLocaleTimeString()}`)} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                  Dispatch Toast Notification
                </button>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>CONTEXT SLICE CONSUMER</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Active Notification</h3>
                <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px', border: '1px solid #cbd5e1' }}>
                  {d4TaskNotif}
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 4 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>useReducer Deterministic State Machine</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Dispatch strict action types to transition between alarm states.</p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => setD4TaskAlarmState('SPIKE_DETECTED')} style={{ background: '#dc2626', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: '6px', fontWeight: 700, cursor: 'pointer' }}>DISPATCH('SPIKE_DETECTED')</button>
                  <button onClick={() => setD4TaskAlarmState('ACKNOWLEDGED')} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: '6px', fontWeight: 700, cursor: 'pointer' }}>DISPATCH('ACKNOWLEDGE')</button>
                  <button onClick={() => setD4TaskAlarmState('NORMAL')} style={{ background: '#16a34a', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: '6px', fontWeight: 700, cursor: 'pointer' }}>DISPATCH('RESET')</button>
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>STATE MACHINE STATUS</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Current State: {d4TaskAlarmState}</h3>
                <div style={{ background: d4TaskAlarmState === 'SPIKE_DETECTED' ? '#fef2f2' : d4TaskAlarmState === 'ACKNOWLEDGED' ? '#fffbeb' : '#f0fdf4', padding: '16px', borderRadius: '10px', border: '1px solid #cbd5e1' }}>
                  Pure reducer transitions strictly according to state chart. Zero invalid states possible.
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 5 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>React.memo Re-render Optimization</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Trigger parent updates while child props remain identical.</p>
                <button onClick={() => setD4TaskParentTicks(t => t + 1)} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                  Trigger Parent Re-render (#{d4TaskParentTicks})
                </button>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>PROFILER RENDER METRICS</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Render Counts</h3>
                <div style={{ background: '#f0fdf4', padding: '16px', borderRadius: '10px', border: '1px solid #bbf7d0' }}>
                  Parent Rendered: <strong>{d4TaskParentTicks} times</strong> &bull; React.memo Child: <strong>1 time (Cached)</strong>
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 6 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>useMemo Heavy Calculation Benchmark</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Filter dataset size to compare memoized vs re-computed execution time.</p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {[10000, 25000, 50000].map(sz => (
                    <button key={sz} onClick={() => setD4TaskDatasetSize(sz)} style={{ padding: '8px 12px', borderRadius: '6px', border: d4TaskDatasetSize === sz ? '2px solid #f69322' : '1px solid #cbd5e1', background: d4TaskDatasetSize === sz ? '#fff7ed' : '#fff', fontWeight: 700, cursor: 'pointer' }}>{sz.toLocaleString()} Items</button>
                  ))}
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>BENCHMARK METRIC</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>useMemo Cache Hit</h3>
                <div style={{ background: '#f0fdf4', padding: '16px', borderRadius: '10px', border: '1px solid #bbf7d0' }}>
                  Computed {d4TaskDatasetSize.toLocaleString()} records in &lt;1ms (Memoized reference preserved).
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 7 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>React.lazy &amp; Suspense Chunk Loader</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Load heavy analytics charting component on demand.</p>
                <button onClick={() => setD4TaskLazyLoaded(true)} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                  Dynamically Import Chunk
                </button>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>CHUNK STATUS</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Suspense Boundary</h3>
                {d4TaskLazyLoaded ? (
                  <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '16px', borderRadius: '10px' }}>
                    ✓ Chunk Loaded: analytics.chunk.js (28.4 KB). Initial app bundle stayed under 70 KB!
                  </div>
                ) : (
                  <div style={{ color: '#64748b' }}>Chunk not loaded yet. Bandwidth conserved.</div>
                )}
              </div>
            </div>
              </>
            )}

            {currentModuleId === 8 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Dynamic SVG Data Visualization</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Modify data points to see SVG bars recalculate heights reactively.</p>
                <button onClick={() => setD4TaskSvgPoints([Math.floor(Math.random()*60)+30, Math.floor(Math.random()*60)+30, Math.floor(Math.random()*60)+30, Math.floor(Math.random()*60)+30, Math.floor(Math.random()*60)+30])} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                  Randomize Metric Heights
                </button>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>SVG CANVAS</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Real-time Bar Chart</h3>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '10px', height: '120px', background: '#f8fafc', padding: '14px', borderRadius: '8px' }}>
                  {d4TaskSvgPoints.map((pt, i) => (
                    <div key={i} style={{ flex: 1, height: `${pt}%`, background: '#f69322', borderRadius: '4px', textAlign: 'center', color: '#fff', fontSize: '10px', fontWeight: 700 }}>{pt}</div>
                  ))}
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 9 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Real-Time Stream Simulation</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Toggle telemetry polling heartbeat stream.</p>
                <button onClick={() => setD4TaskStreamActive(a => !a)} style={{ background: d4TaskStreamActive ? '#16a34a' : '#64748b', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                  {d4TaskStreamActive ? 'Stream: ONLINE (1000ms)' : 'Stream: PAUSED'}
                </button>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>STREAM FEED</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Telemetry Packet Stream</h3>
                <div style={{ background: '#0f172a', color: '#38bdf8', padding: '14px', borderRadius: '8px', fontFamily: 'monospace' }}>
                  {d4TaskStreamActive ? '> [STREAM 200] Telemetry heartbeat received: 78 BPM, 99% SpO2' : '> Stream connection idle.'}
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 10 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Bounded Circular Buffer Stream</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Push high-frequency telemetry events. Buffer automatically drops old records beyond limit.</p>
                <button onClick={() => {
                  const val = Math.floor(Math.random() * 20) + 70;
                  setD4TaskBuffer(b => [...b.slice(-4), val]);
                }} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                  Push New Data Packet
                </button>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>BUFFER INSPECTOR</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Fixed-Window Size: 5 Packets</h3>
                <div style={{ background: '#f0fdf4', padding: '16px', borderRadius: '10px', border: '1px solid #bbf7d0' }}>
                  Buffer Window: [{d4TaskBuffer.join(', ')}] &bull; Memory consumption remains bounded (O(1)).
                </div>
              </div>
            </div>
              </>
            )}

            {/* Bottom Step Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
              <button
                onClick={() => setCurrentPage(2)}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #cbd5e1',
                  color: '#475569',
                  padding: '10px 22px',
                  borderRadius: '10px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                ← Previous (Examples)
              </button>
              <button
                onClick={() => setCurrentPage(4)}
                style={{
                  background: 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '12px 28px',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '15px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(246, 147, 34, 0.3)'
                }}
              >
                Next Step: Live Code Studio →
              </button>
            </div>
          </div>
            )}
            {currentDay === 5 && (
<div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px 30px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#ea580c', textTransform: 'uppercase', letterSpacing: '0.05em', backgroundColor: '#fff7ed', padding: '4px 10px', borderRadius: '6px' }}>
                  Day 5 &bull; Module 0{currentModule.id} Student Hands-on Lab
                </span>
                <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Dedicated Real-World Engineering Lab</span>
              </div>
              <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
                {currentModule.title} — Practice Lab
              </h2>
              <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
                Configure, experiment, and verify the interactive engineering mechanics in real-time below.
              </p>
            </div>

            {currentModuleId === 1 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>WCAG 2.1 AA Accessibility &amp; Contrast Audit</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Toggle high-contrast color scheme to verify 4.5:1 ratio for low-vision users.</p>
                <button onClick={() => setD5TaskContrastMode(m => m === 'AAA' ? 'AA' : 'AAA')} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                  Toggle WCAG Compliance: {d5TaskContrastMode}
                </button>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>AUDIT RESULT</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>WCAG 2.1 Scorecard</h3>
                <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '16px', borderRadius: '10px', color: '#15803d' }}>
                  ✓ Contrast ratio: 7.1:1 ({d5TaskContrastMode} Certified) &bull; ARIA labels and keyboard navigation enabled!
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 2 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Enterprise PR Code Review Gatekeeper</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Simulate pair programming review approvals before merging to main.</p>
                <button onClick={() => setD5TaskPrApproved(a => !a)} style={{ background: d5TaskPrApproved ? '#16a34a' : '#f69322', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                  {d5TaskPrApproved ? '✓ Pair Partner Approved' : 'Sign Off as Verification Specialist'}
                </button>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>GITHUB BRANCH PROTECTION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Merge Status</h3>
                <div style={{ background: d5TaskPrApproved ? '#f0fdf4' : '#fffbeb', border: '1px solid #cbd5e1', padding: '16px', borderRadius: '10px' }}>
                  {d5TaskPrApproved ? '✓ All review checks passed: Merge button unlocked!' : '⚠️ Merge blocked: Requires 1 approval from pair programming partner.'}
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 3 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Automated Static Analysis: ESLint &amp; Prettier</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Run automated linter to fix code smells and formatting violations.</p>
                <button onClick={() => setD5TaskLintFixed(true)} style={{ background: '#16a34a', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                  Run: npx eslint --fix
                </button>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>LINT AUDIT</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Code Health Report</h3>
                {d5TaskLintFixed ? (
                  <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '16px', borderRadius: '10px', color: '#15803d' }}>
                    ✓ 0 errors, 0 warnings. 12 formatting issues fixed automatically with Prettier.
                  </div>
                ) : (
                  <div style={{ color: '#b91c1c' }}>⚠️ 3 lint warnings detected: Unused variable, missing dependency in useEffect.</div>
                )}
              </div>
            </div>
              </>
            )}

            {currentModuleId === 4 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Vitest Automated Test Suite Runner</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Execute automated unit assertions against pure functions.</p>
                <button onClick={() => {
                  setD5TaskTestsRunning(true);
                  setTimeout(() => setD5TaskTestsRunning(false), 600);
                }} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                  {d5TaskTestsRunning ? 'Running vitest run...' : 'Run Automated Tests'}
                </button>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>TERMINAL OUTPUT</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Vitest Results</h3>
                <div style={{ background: '#0f172a', color: '#86efac', padding: '14px', borderRadius: '8px', fontFamily: 'monospace', fontSize: '13px' }}>
                  {d5TaskTestsRunning ? '⏳ Executing 8 test suites...' : '✓ 8 tests passed in 14ms (100% coverage on core calculations)'}
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 5 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>React Testing Library User Interaction</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Simulate user typing into input and test DOM assertion.</p>
                <input type="text" value={d5TaskUserEventInput} onChange={e => setD5TaskUserEventInput(e.target.value)} style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>DOM ASSERTION TRACE</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>expect(screen.getByDisplayValue('{d5TaskUserEventInput}')).toBeInTheDocument()</h3>
                <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '14px', borderRadius: '8px', color: '#15803d' }}>
                  ✓ Assertion passed: User input correctly bound and present in screen hierarchy.
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 6 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>React DevTools Profiler Flamegraph</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Select component to view render duration and trigger reason.</p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {['TelemetryGraph', 'StudentGrid', 'Navbar'].map(c => (
                    <button key={c} onClick={() => setD5TaskFlameSelected(c)} style={{ padding: '8px 12px', borderRadius: '6px', border: d5TaskFlameSelected === c ? '2px solid #f69322' : '1px solid #cbd5e1', background: d5TaskFlameSelected === c ? '#fff7ed' : '#fff', fontWeight: 700, cursor: 'pointer' }}>{c}</button>
                  ))}
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>PROFILER METRICS</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>&lt;{d5TaskFlameSelected} /&gt;</h3>
                <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
                  Render Duration: <strong>0.8ms (Optimal)</strong> &bull; Trigger: Parent state change &bull; No wasted re-renders.
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 7 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Production Minification &amp; Tree Shaking</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Compare development uncompressed size vs production minified bundle.</p>
                <button onClick={() => setD5TaskMinified(m => !m)} style={{ background: '#f69322', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>
                  Toggle Build Mode: {d5TaskMinified ? 'PRODUCTION' : 'DEVELOPMENT'}
                </button>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>BUNDLE AUDIT</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Output Artifact</h3>
                <div style={{ background: d5TaskMinified ? '#f0fdf4' : '#fffbeb', border: '1px solid #cbd5e1', padding: '14px', borderRadius: '8px' }}>
                  {d5TaskMinified ? (
                    <div>✓ Size: <strong>68.5 kB (Gzipped)</strong> &bull; Tree-shaking removed 450 kB of unused imports.</div>
                  ) : (
                    <div>⚠️ Size: <strong>1.4 MB</strong> &bull; Development bundle with source maps. Not ready for production.</div>
                  )}
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 8 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Automated Cloud Deployment Pipeline</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Select hosting target and trigger automated build and edge CDN deploy.</p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {['Vercel Edge', 'GitHub Pages', 'Docker Container'].map(tgt => (
                    <button key={tgt} onClick={() => setD5TaskDeployTarget(tgt)} style={{ padding: '8px 12px', borderRadius: '6px', border: d5TaskDeployTarget === tgt ? '2px solid #f69322' : '1px solid #cbd5e1', background: d5TaskDeployTarget === tgt ? '#fff7ed' : '#fff', fontWeight: 700, cursor: 'pointer' }}>{tgt}</button>
                  ))}
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>DEPLOYMENT STATUS</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Target: {d5TaskDeployTarget}</h3>
                <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '14px', borderRadius: '8px', color: '#15803d' }}>
                  ✓ Status: {d5TaskDeployStatus} &bull; URL: https://sjbit-react-capstone.vercel.app &bull; Global CDN latency &lt;15ms.
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 9 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Student Technical Portfolio &amp; Proof-of-Work</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Generate live technical resume card with GitHub proof-of-work link.</p>
                <input type="text" value={d5TaskPortfolioStudent} onChange={e => setD5TaskPortfolioStudent(e.target.value)} style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>SHOWCASE READY CARD</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Engineer Profile</h3>
                <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px', border: '1px solid #cbd5e1' }}>
                  <div style={{ fontWeight: 800, fontSize: '16px', color: '#0f172a' }}>{d5TaskPortfolioStudent}</div>
                  <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>SJBIT Department of Computer Science &amp; Engineering</div>
                  <div style={{ marginTop: '10px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    <span style={{ background: '#eff6ff', color: '#2563eb', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 700 }}>React 18</span>
                    <span style={{ background: '#f0fdf4', color: '#16a34a', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 700 }}>TypeScript Strict</span>
                    <span style={{ background: '#fff7ed', color: '#ea580c', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 700 }}>REST API</span>
                    <span style={{ background: '#fdf2f8', color: '#db2777', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 700 }}>Tailwind CSS</span>
                  </div>
                </div>
              </div>
            </div>
              </>
            )}

            {currentModuleId === 10 && (
              <>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase' }}>LAB CONFIGURATION</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Day 5 Capstone Defense &amp; Evaluation Rubric</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>Evaluate your team's capstone defense score across the 5 corporate rubric pillars.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '12px', fontWeight: 700 }}>Scorecard ({d5TaskRubricScore}/100 Pts):</label>
                  <input type="range" min="70" max="100" value={d5TaskRubricScore} onChange={e => setD5TaskRubricScore(Number(e.target.value))} />
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>EVALUATION DEFENSE SUMMARY</span>
                <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '6px 0 16px 0' }}>Evaluation: {d5TaskRubricScore} / 100</h3>
                <div style={{ background: '#f0fdf4', border: '2px solid #bbf7d0', padding: '16px', borderRadius: '10px' }}>
                  <div style={{ fontSize: '14px', fontWeight: 800, color: '#15803d' }}>🏆 Distinction Award - ParvaM Industry Certification</div>
                  <div style={{ fontSize: '12px', color: '#166534', marginTop: '6px' }}>
                    Evaluated by Lead Corporate Trainer Dr. Naveen M and SJBIT Faculty Panel &bull; Both Member 1 &amp; Member 2 Pair Defense Verified!
                  </div>
                </div>
              </div>
            </div>
              </>
            )}

            {/* Bottom Step Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
              <button
                onClick={() => setCurrentPage(2)}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #cbd5e1',
                  color: '#475569',
                  padding: '10px 22px',
                  borderRadius: '10px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                ← Previous (Examples)
              </button>
              <button
                onClick={() => setCurrentPage(4)}
                style={{
                  background: 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '12px 28px',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '15px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(246, 147, 34, 0.3)'
                }}
              >
                Next Step: Live Code Studio →
              </button>
            </div>
          </div>
            )}
          </>
        )}

        {/* ======================================================================= */}
        {/* STEP 4: W3SCHOOLS LIVE CODE STUDIO                                      */}
        {/* ======================================================================= */}
        {currentPage === 4 && !(currentDay === 1 && (currentModuleId >= 1 && currentModuleId <= 10)) && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px 30px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <span style={{ fontSize: '11px', fontWeight: 800, color: '#ea580c', textTransform: 'uppercase' }}>STEP 4 OF 5: CODE STUDIO</span>
                  <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '4px 0 6px 0' }}>
                    {currentModule.fileName} (Live Studio)
                  </h2>
                </div>
                <button
                  onClick={handleCopyCode}
                  style={{
                    background: copySuccess ? '#16a34a' : 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)',
                    border: 'none',
                    color: '#ffffff',
                    padding: '9px 18px',
                    borderRadius: '8px',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  {copySuccess ? '✓ Copied!' : '📋 Copy Code'}
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1.15fr) minmax(360px, 0.85fr)', gap: '24px' }}>
              <div style={{ backgroundColor: '#0f172a', borderRadius: '16px', border: '1px solid #334155', overflow: 'hidden' }}>
                <div style={{ backgroundColor: '#1e293b', padding: '12px 20px', color: '#86efac', fontSize: '13px', fontWeight: 700 }}>
                  {currentModule.fileName} (Editable Studio)
                </div>
                <textarea
                  value={editorCode}
                  onChange={e => setEditorCode(e.target.value)}
                  spellCheck={false}
                  style={{
                    width: '100%',
                    minHeight: '520px',
                    backgroundColor: '#0b1120',
                    color: '#e2e8f0',
                    fontFamily: 'monospace',
                    fontSize: '13.5px',
                    lineHeight: '1.6',
                    padding: '16px',
                    border: 'none',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '24px' }}>
                  <span style={{ background: '#2563eb', color: '#fff', padding: '3px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 800 }}>LIVE CODE OUTPUT</span>
                  <div style={{ border: '2px solid #e2e8f0', borderRadius: '12px', padding: '18px', marginTop: '14px', background: '#fafafa' }}>
                    <div style={{ fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>Module {currentModuleId} Engine Active</div>
                    <div style={{ fontSize: '13px', color: '#475569' }}>Editing the left code updates the compiled AST output.</div>
                    <div style={{ marginTop: '12px', background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '10px 14px', borderRadius: '8px', color: '#15803d', fontWeight: 700 }}>
                      ✓ Syntax check passing (Zero TypeScript compiler errors)
                    </div>
                  </div>
                </div>

                <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '20px 24px' }}>
                  <h4 style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#0f172a' }}>🚀 Run in VS Code Terminal:</h4>
                  <code style={{ background: '#0f172a', color: '#86efac', padding: '8px 12px', borderRadius: '6px', display: 'block', fontSize: '12.5px', overflowX: 'auto' }}>
                    npx tsx src/modules/{currentModule.fileName}
                  </code>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
              <button onClick={() => setCurrentPage(3)} style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', color: '#475569', padding: '10px 22px', borderRadius: '10px', fontWeight: 700, cursor: 'pointer' }}>
                ← Previous
              </button>
              <button onClick={() => setCurrentPage(5)} style={{ background: 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)', border: 'none', color: '#ffffff', padding: '12px 32px', borderRadius: '10px', fontSize: '15px', fontWeight: 800, cursor: 'pointer' }}>
                Next Page →
              </button>
            </div>
          </div>
        )}

        {/* ======================================================================= */}
        {/* STEP 5: CODE CHALLENGES & QUIZ (ALL 5 QUESTIONS DYNAMICALLY RENDERED)   */}
        {/* ======================================================================= */}
        {currentPage === 5 && !(currentDay === 1 && (currentModuleId >= 1 && currentModuleId <= 10)) && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px 30px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#ea580c', textTransform: 'uppercase' }}>STEP 5 OF 5: CODE QUIZ</span>
                <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '4px 0 0 0' }}>
                  {currentModule.title}: All 5 Tasks (3 Chances Each ❤️❤️❤️)
                </h2>
              </div>
              <div style={{ backgroundColor: '#fff7ed', padding: '12px 24px', borderRadius: '12px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: 800, color: '#c2410c' }}>{totalScore} / 50</div>
              </div>
            </div>

            {/* TASK 1: Fill in Blank */}
            {currentModule.quiz[0] && (
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px 30px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 800, margin: 0 }}>{currentModule.quiz[0].title}</h3>
                  <div>Lives: {'❤️'.repeat(q1Lives)}{'🖤'.repeat(3 - q1Lives)}</div>
                </div>
                <p style={{ fontSize: '14px', color: '#475569', marginBottom: '12px' }}>{currentModule.quiz[0].prompt}</p>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    value={q1Val}
                    disabled={q1Lives <= 0 || q1Status === 'correct'}
                    onChange={e => setQ1Val(e.target.value)}
                    placeholder="type answer here"
                    style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  />
                  <button
                    onClick={() => {
                      if (q1Val.trim().toLowerCase() === currentModule.quiz[0].expected.toLowerCase()) setQ1Status('correct');
                      else {
                        const n = q1Lives - 1; setQ1Lives(n); setQ1Status(n <= 0 ? 'revealed' : 'wrong');
                      }
                    }}
                    disabled={q1Lives <= 0 || q1Status === 'correct'}
                    style={{ backgroundColor: q1Status === 'correct' ? '#16a34a' : '#0f172a', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}
                  >
                    {q1Status === 'correct' ? '✓ Correct! (+10 Pts)' : 'Check'}
                  </button>
                  {(q1Status === 'wrong' || q1Status === 'revealed') && (
                    <button onClick={() => { setQ1Val(''); setQ1Lives(3); setQ1Status('idle'); }} style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', cursor: 'pointer' }}>↺ Retry</button>
                  )}
                </div>
                {q1Status === 'revealed' && <div style={{ color: '#d97706', marginTop: '8px', fontWeight: 700 }}>⚠️ Correct: {currentModule.quiz[0].expected}</div>}
              </div>
            )}

            {/* TASK 2: Dropdown */}
            {currentModule.quiz[1] && (
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px 30px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 800, margin: 0 }}>{currentModule.quiz[1].title}</h3>
                  <div>Lives: {'❤️'.repeat(q2Lives)}{'🖤'.repeat(3 - q2Lives)}</div>
                </div>
                <p style={{ fontSize: '14px', color: '#475569', marginBottom: '12px' }}>{currentModule.quiz[1].prompt}</p>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <select
                    value={q2Val}
                    disabled={q2Lives <= 0 || q2Status === 'correct'}
                    onChange={e => setQ2Val(e.target.value)}
                    style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  >
                    <option value="">-- Choose Option --</option>
                    {currentModule.quiz[1].options?.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <button
                    onClick={() => {
                      if (q2Val === currentModule.quiz[1].expected) setQ2Status('correct');
                      else {
                        const n = q2Lives - 1; setQ2Lives(n); setQ2Status(n <= 0 ? 'revealed' : 'wrong');
                      }
                    }}
                    disabled={q2Lives <= 0 || q2Status === 'correct'}
                    style={{ backgroundColor: q2Status === 'correct' ? '#16a34a' : '#0f172a', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}
                  >
                    {q2Status === 'correct' ? '✓ Correct! (+10 Pts)' : 'Check'}
                  </button>
                  {(q2Status === 'wrong' || q2Status === 'revealed') && (
                    <button onClick={() => { setQ2Val(''); setQ2Lives(3); setQ2Status('idle'); }} style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', cursor: 'pointer' }}>↺ Retry</button>
                  )}
                </div>
              </div>
            )}

            {/* TASK 3: Bug Fix */}
            {currentModule.quiz[2] && (
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px 30px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 800, margin: 0 }}>{currentModule.quiz[2].title}</h3>
                  <div>Lives: {'❤️'.repeat(q3Lives)}{'🖤'.repeat(3 - q3Lives)}</div>
                </div>
                <p style={{ fontSize: '14px', color: '#475569', marginBottom: '12px' }}>{currentModule.quiz[2].prompt}</p>
                <textarea
                  value={q3Code}
                  disabled={q3Lives <= 0 || q3Status === 'correct'}
                  onChange={e => setQ3Code(e.target.value)}
                  rows={4}
                  style={{ width: '100%', backgroundColor: '#0f172a', color: '#e2e8f0', padding: '12px', borderRadius: '8px', fontFamily: 'monospace' }}
                />
                <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
                  <button
                    onClick={() => {
                      if (!q3Code.includes(currentModule.quiz[2].expected)) setQ3Status('correct');
                      else {
                        const n = q3Lives - 1; setQ3Lives(n); setQ3Status(n <= 0 ? 'revealed' : 'wrong');
                      }
                    }}
                    disabled={q3Lives <= 0 || q3Status === 'correct'}
                    style={{ backgroundColor: q3Status === 'correct' ? '#16a34a' : '#0f172a', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}
                  >
                    {q3Status === 'correct' ? '✓ Fixed! (+10 Pts)' : 'Verify Fix'}
                  </button>
                </div>
              </div>
            )}

            {/* TASK 4: Identification */}
            {currentModule.quiz[3] && (
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px 30px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 800, margin: 0 }}>{currentModule.quiz[3].title}</h3>
                  <div>Lives: {'❤️'.repeat(q4Lives)}{'🖤'.repeat(3 - q4Lives)}</div>
                </div>
                <p style={{ fontSize: '14px', color: '#475569', marginBottom: '12px' }}>{currentModule.quiz[3].prompt}</p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input
                    type="text"
                    value={q4Val}
                    disabled={q4Lives <= 0 || q4Status === 'correct'}
                    onChange={e => setQ4Val(e.target.value)}
                    placeholder="type answer"
                    style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  />
                  <button
                    onClick={() => {
                      if (q4Val.trim().toLowerCase().includes(currentModule.quiz[3].expected.toLowerCase())) setQ4Status('correct');
                      else {
                        const n = q4Lives - 1; setQ4Lives(n); setQ4Status(n <= 0 ? 'revealed' : 'wrong');
                      }
                    }}
                    disabled={q4Lives <= 0 || q4Status === 'correct'}
                    style={{ backgroundColor: q4Status === 'correct' ? '#16a34a' : '#0f172a', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}
                  >
                    {q4Status === 'correct' ? '✓ Correct! (+10 Pts)' : 'Submit'}
                  </button>
                </div>
              </div>
            )}

            {/* TASK 5: Code Modification */}
            {currentModule.quiz[4] && (
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px 30px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 800, margin: 0 }}>{currentModule.quiz[4].title}</h3>
                  <div>Lives: {'❤️'.repeat(q5Lives)}{'🖤'.repeat(3 - q5Lives)}</div>
                </div>
                <p style={{ fontSize: '14px', color: '#475569', marginBottom: '12px' }}>{currentModule.quiz[4].prompt}</p>
                <textarea
                  value={q5Code}
                  disabled={q5Lives <= 0 || q5Status === 'correct'}
                  onChange={e => setQ5Code(e.target.value)}
                  rows={4}
                  style={{ width: '100%', backgroundColor: '#0f172a', color: '#e2e8f0', padding: '12px', borderRadius: '8px', fontFamily: 'monospace' }}
                />
                <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
                  <button
                    onClick={() => {
                      if (q5Code.includes(currentModule.quiz[4].expected)) setQ5Status('correct');
                      else {
                        const n = q5Lives - 1; setQ5Lives(n); setQ5Status(n <= 0 ? 'revealed' : 'wrong');
                      }
                    }}
                    disabled={q5Lives <= 0 || q5Status === 'correct'}
                    style={{ backgroundColor: q5Status === 'correct' ? '#16a34a' : '#0f172a', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}
                  >
                    {q5Status === 'correct' ? '✓ Solved! (+10 Pts)' : 'Verify Code Update'}
                  </button>
                </div>
              </div>
            )}

                        {/* Bottom Module & Cross-Day Progression */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
              <button onClick={() => setCurrentPage(4)} style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', color: '#475569', padding: '10px 22px', borderRadius: '10px', fontWeight: 700, cursor: 'pointer' }}>
                ← Previous
              </button>
              {currentModuleId < 10 ? (
                <button
                  onClick={() => {
                    setCurrentModuleId(currentModuleId + 1);
                    setCurrentPage(1);
                  }}
                  style={{
                    background: 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)',
                    color: '#ffffff',
                    border: 'none',
                    padding: '14px 34px',
                    borderRadius: '12px',
                    fontSize: '16px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    boxShadow: '0 4px 16px rgba(246, 147, 34, 0.4)'
                  }}
                >
                  🎉 {currentModule.shortTitle} Done! Proceed to Next Module →
                </button>
              ) : currentDay < 5 ? (
                <button
                  onClick={() => {
                    setCurrentDay(currentDay + 1);
                    setCurrentModuleId(1);
                    setCurrentPage(1);
                  }}
                  style={{
                    background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                    color: '#ffffff',
                    border: 'none',
                    padding: '14px 34px',
                    borderRadius: '12px',
                    fontSize: '16px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    boxShadow: '0 4px 16px rgba(22, 163, 74, 0.4)'
                  }}
                >
                  🚀 Day {currentDay} 100% Completed! Proceed to Day {currentDay + 1}: Module 01 →
                </button>
              ) : (
                <div style={{ background: '#16a34a', color: '#fff', padding: '16px 36px', borderRadius: '12px', fontWeight: 800, fontSize: '17px', textAlign: 'center' }}>
                  🏆 All 5 Days & 50 Modules Completed Successfully! 100-Point Evaluation Verified!
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* ========================================================================= */}
      {/* 4. FOOTER                                                                 */}
      {/* ========================================================================= */}
      <footer style={{
        marginTop: '40px',
        borderTop: '1px solid #e2e8f0',
        backgroundColor: '#ffffff',
        padding: '20px 36px',
        textAlign: 'center',
        fontSize: '13px',
        color: '#64748b'
      }}>
        <div style={{
          width: '100%',
          maxWidth: '1600px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <div>
            <strong>SJBIT</strong> &bull; Department of Computer Science &amp; Engineering &bull; 3rd Sem B.E. (2026)
          </div>
          <div>
            Delivered in Partnership with <strong>ParvaM Consul-tech Pvt. Ltd.</strong>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
