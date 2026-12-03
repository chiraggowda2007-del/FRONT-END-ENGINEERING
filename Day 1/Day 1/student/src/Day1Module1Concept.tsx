import React, { useState } from 'react';

interface Day1Module1ConceptProps {
  onNext: () => void;
}

export const Day1Module1Concept: React.FC<Day1Module1ConceptProps> = ({ onNext }) => {
  // --------------------------------------------------------------------------
  // SECTION A STATE (Hook the Student Question)
  // --------------------------------------------------------------------------
  const [hookAnswer, setHookAnswer] = useState<'reload' | 'partial' | null>(null);

  // --------------------------------------------------------------------------
  // SECTION B STATE (Architecture Comparison)
  // --------------------------------------------------------------------------
  const [archTab, setArchTab] = useState<'traditional' | 'react'>('react');
  const [tradReloading, setTradReloading] = useState<boolean>(false);
  const [tradCounter, setTradCounter] = useState<number>(1);
  const [reactCounter, setReactCounter] = useState<number>(1);
  const [reactPulsing, setReactPulsing] = useState<boolean>(false);

  // --------------------------------------------------------------------------
  // SECTION C STATE (LEGO Component Tree Explorer)
  // --------------------------------------------------------------------------
  const [selectedComponent, setSelectedComponent] = useState<string>('ProfileCard');

  // --------------------------------------------------------------------------
  // SECTION D STATE (Mini Interactive Experiment)
  // --------------------------------------------------------------------------
  const [notifCount, setNotifCount] = useState<number>(3);
  const [userStatus, setUserStatus] = useState<string>('Online & Ready');
  const [lastActionTimestamp, setLastActionTimestamp] = useState<string | null>(null);
  const [expPulsing, setExpPulsing] = useState<boolean>(false);

  // --------------------------------------------------------------------------
  // SECTION E STATE (Knowledge Checkpoint - 5 Diverse Question Types)
  // --------------------------------------------------------------------------
  const [quizStep, setQuizStep] = useState<number>(1);
  const [qAnswers, setQAnswers] = useState<Record<number, string>>({});

  // Component details dictionary for Section C
  const componentInfo: Record<string, { title: string; type: string; responsibility: string; whyReusable: string; stateIsolation: string }> = {
    App: {
      title: '<App />',
      type: 'Root Orchestrator',
      responsibility: 'The top-level shell that boots the single-page application and holds global layout boundaries.',
      whyReusable: 'Mounted once in index.html into the #root DOM node. Serves as the master container.',
      stateIsolation: 'Provides global theme and user session down the tree without forcing whole-page reloads.'
    },
    Header: {
      title: '<Header />',
      type: 'Structural Component',
      responsibility: 'Renders the institution logo, top navigation links, and active session indicators.',
      whyReusable: 'Remains persistent across all dashboard views. Never re-downloads or flickers during client navigation.',
      stateIsolation: 'Stateless or isolated to user session. Does not re-render when main content data changes.'
    },
    Sidebar: {
      title: '<Sidebar />',
      type: 'Navigation Organism',
      responsibility: 'Houses feature links, module tabs, and system status shortcuts.',
      whyReusable: 'Can be configured with different menu lists across student, faculty, and administrator portals.',
      stateIsolation: 'Maintains active link indicator locally without disturbing data tables in the main pane.'
    },
    MainContent: {
      title: '<MainContent />',
      type: 'Dynamic Layout Container',
      responsibility: 'Acts as the central stage, rendering different child widgets and data dashboards.',
      whyReusable: 'Accepts children props, allowing any combination of cards, charts, or tables to be slotted inside.',
      stateIsolation: 'Wraps child components so layout updates do not leak into header or sidebar.'
    },
    ProfileCard: {
      title: '<ProfileCard />',
      type: 'Atomic Feature Card',
      responsibility: 'Displays student avatar, name, USN, semester, and active attendance status.',
      whyReusable: 'Used on the student dashboard, team directory, and project evaluation review panels.',
      stateIsolation: 'When the student updates their status message, only <ProfileCard /> re-renders! All other cards remain completely untouched.'
    },
    DashboardCard: {
      title: '<DashboardCard />',
      type: 'Telemetry Card',
      responsibility: 'Visualizes live metrics, course progress bars, and recent system notifications.',
      whyReusable: 'Configured with simple props: title, metric value, icon, and trend percentage.',
      stateIsolation: 'Pulls data from REST APIs independently without blocking neighboring components.'
    },
    Footer: {
      title: '<Footer />',
      type: 'Structural Component',
      responsibility: 'Displays college accreditation, copyright, and partner notices.',
      whyReusable: 'Static presentation component reused on every page of the web application.',
      stateIsolation: 'Zero state. Completely inert in browser memory.'
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>

      {/* ===================================================================== */}
      {/* SECTION A: HOOK THE STUDENT                                           */}
      {/* ===================================================================== */}
      <section style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '28px 32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <span style={{
            fontSize: '11px',
            fontWeight: 800,
            textTransform: 'uppercase',
            color: '#ea580c',
            backgroundColor: '#fff7ed',
            padding: '3px 9px',
            borderRadius: '6px',
            letterSpacing: '0.08em'
          }}>
            DAY 01 / MODULE 01
          </span>
          <span style={{ fontSize: '13px', color: '#64748b' }}>&bull; Interactive Concept Discovery</span>
        </div>

        <h1 style={{ fontSize: '26px', fontWeight: 800, color: '#0f172a', margin: '4px 0 10px 0' }}>
          How does the modern web actually work?
        </h1>
        <p style={{ fontSize: '15px', color: '#475569', margin: 0, lineHeight: '1.6', maxWidth: '840px' }}>
          Every time you click a button, something happens behind the screen. Let's discover how modern websites work.
        </p>

        {/* Visual Mockup + Hook Question Box */}
        <div style={{
          marginTop: '22px',
          backgroundColor: '#f8fafc',
          borderRadius: '14px',
          padding: '22px',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
            <span style={{ fontSize: '16px' }}>🤔</span>
            <span style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a' }}>
              Think for a moment: What happens when you click a button on a modern website?
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
            <button
              onClick={() => setHookAnswer('reload')}
              style={{
                padding: '14px 18px',
                borderRadius: '10px',
                border: hookAnswer === 'reload' ? '2px solid #ea580c' : '1px solid #cbd5e1',
                backgroundColor: hookAnswer === 'reload' ? '#fff7ed' : '#ffffff',
                color: '#0f172a',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ fontSize: '13.5px', fontWeight: 700, marginBottom: '2px' }}>
                Option A: The entire page reloads
              </div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>
                The screen blinks, resets, and fetches a brand-new HTML document.
              </div>
            </button>

            <button
              onClick={() => setHookAnswer('partial')}
              style={{
                padding: '14px 18px',
                borderRadius: '10px',
                border: hookAnswer === 'partial' ? '2px solid #16a34a' : '1px solid #cbd5e1',
                backgroundColor: hookAnswer === 'partial' ? '#f0fdf4' : '#ffffff',
                color: '#0f172a',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ fontSize: '13.5px', fontWeight: 700, color: hookAnswer === 'partial' ? '#166534' : '#0f172a', marginBottom: '2px' }}>
                Option B: Only the required part of the page updates
              </div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>
                The layout stays in memory; only the target element changes.
              </div>
            </button>
          </div>

          {/* Feedback Explanation */}
          {hookAnswer === 'partial' && (
            <div style={{
              marginTop: '14px',
              backgroundColor: '#dcfce7',
              border: '1px solid #86efac',
              borderRadius: '10px',
              padding: '12px 16px',
              color: '#166534',
              fontSize: '13.5px',
              lineHeight: '1.5'
            }}>
              <strong>✓ Exactly right!</strong> Modern web applications do not destroy and reload the whole document on every click. Instead, JavaScript selectively and surgically updates only the exact component that changed.
            </div>
          )}

          {hookAnswer === 'reload' && (
            <div style={{
              marginTop: '14px',
              backgroundColor: '#fff7ed',
              border: '1px solid #fed7aa',
              borderRadius: '10px',
              padding: '12px 16px',
              color: '#9a3412',
              fontSize: '13.5px',
              lineHeight: '1.5'
            }}>
              <strong>Notice:</strong> That's how websites worked 20 years ago! Every link or submit button forced a full white-screen browser reload. Today, modern React applications update in-place in milliseconds.
            </div>
          )}
        </div>
      </section>


      {/* ===================================================================== */}
      {/* SECTION B: INTERACTIVE ARCHITECTURE COMPARISON                        */}
      {/* ===================================================================== */}
      <section style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '28px 32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
          <div>
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              EVOLUTION OF THE WEB
            </span>
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '2px 0 0 0' }}>
              Two generations. Two different approaches.
            </h2>
          </div>

          {/* Interactive Toggle */}
          <div style={{ display: 'flex', backgroundColor: '#f1f5f9', padding: '4px', borderRadius: '10px', gap: '4px' }}>
            <button
              onClick={() => setArchTab('traditional')}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: archTab === 'traditional' ? '#ffffff' : 'transparent',
                color: archTab === 'traditional' ? '#dc2626' : '#64748b',
                fontWeight: 800,
                fontSize: '13px',
                cursor: 'pointer',
                boxShadow: archTab === 'traditional' ? '0 2px 4px rgba(0,0,0,0.05)' : 'none',
                transition: 'all 0.15s ease'
              }}
            >
              Traditional Multi-Page Web
            </button>
            <button
              onClick={() => setArchTab('react')}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: archTab === 'react' ? '#ffffff' : 'transparent',
                color: archTab === 'react' ? '#16a34a' : '#64748b',
                fontWeight: 800,
                fontSize: '13px',
                cursor: 'pointer',
                boxShadow: archTab === 'react' ? '0 2px 4px rgba(0,0,0,0.05)' : 'none',
                transition: 'all 0.15s ease'
              }}
            >
              Modern React SPA
            </button>
          </div>
        </div>

        {/* Comparison Content Arena */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', alignItems: 'start' }}>
          
          {/* Left Feature Summary */}
          <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0' }}>
            {archTab === 'traditional' ? (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                  <span style={{ fontSize: '18px' }}>🏛️</span>
                  <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#dc2626', margin: 0 }}>
                    Traditional Multi-Page Architecture (MPA)
                  </h3>
                </div>
                <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: '1.6', marginBottom: '14px' }}>
                  In legacy web applications (like PHP, JSP, ASP), every page navigation or form submission triggers a complete trip back to the server.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: '#334155' }}>
                  <div>&bull; <strong>Full document reload:</strong> Destroys the existing page in memory.</div>
                  <div>&bull; <strong>Server-side rendering:</strong> The server re-generates all HTML from scratch.</div>
                  <div>&bull; <strong>Lost state:</strong> Form drafts, scroll positions, and audio/video resets.</div>
                  <div>&bull; <strong>Heavy overhead:</strong> Re-downloads duplicate headers, footers, and CSS.</div>
                </div>
              </>
            ) : (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                  <span style={{ fontSize: '18px' }}>⚛️</span>
                  <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#16a34a', margin: 0 }}>
                    Modern React Single Page Architecture (SPA)
                  </h3>
                </div>
                <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: '1.6', marginBottom: '14px' }}>
                  React loads a single HTML shell once. After that, your browser holds the UI tree in RAM and only updates pieces that change.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: '#334155' }}>
                  <div>&bull; <strong>Single Page Shell:</strong> HTML and script bundles load once on boot.</div>
                  <div>&bull; <strong>Component isolation:</strong> Individual widgets re-render independently.</div>
                  <div>&bull; <strong>JSON data over the wire:</strong> Lightweight API calls fetch only pure data.</div>
                  <div>&bull; <strong>Smooth client navigation:</strong> Zero full document reloads or screen flashes.</div>
                </div>
              </>
            )}
          </div>

          {/* Right Simulated Interactive Browser */}
          <div style={{
            border: archTab === 'traditional' ? '2px solid #fecaca' : '2px solid #bbf7d0',
            borderRadius: '14px',
            overflow: 'hidden',
            backgroundColor: '#ffffff'
          }}>
            {/* Mock Browser Header Bar */}
            <div style={{
              backgroundColor: archTab === 'traditional' ? '#fee2e2' : '#dcfce7',
              padding: '10px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid #e2e8f0'
            }}>
              <div style={{ display: 'flex', gap: '6px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ef4444' }}></span>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#f59e0b' }}></span>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10b981' }}></span>
              </div>
              <span style={{ fontSize: '11px', fontFamily: 'monospace', color: archTab === 'traditional' ? '#991b1b' : '#166534', fontWeight: 700 }}>
                {archTab === 'traditional' ? 'https://traditional-portal.edu/submit' : 'https://react-spa.sjbit.edu/portal'}
              </span>
            </div>

            {/* Mock Browser Body */}
            <div style={{
              padding: '20px',
              backgroundColor: archTab === 'traditional' && tradReloading ? '#ffffff' : archTab === 'traditional' ? '#fff5f5' : '#f0fdf4',
              opacity: archTab === 'traditional' && tradReloading ? 0.2 : 1,
              transition: 'opacity 0.2s ease',
              minHeight: '220px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              {archTab === 'traditional' ? (
                <>
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: 800, color: '#dc2626', marginBottom: '6px' }}>
                      SIMULATOR: TRADITIONAL PAGE RELOAD
                    </div>
                    <div style={{ backgroundColor: '#ffffff', border: '1px solid #fecaca', borderRadius: '8px', padding: '12px' }}>
                      <div style={{ fontSize: '13px', color: '#64748b' }}>Campus Event Registrations</div>
                      <div style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: '4px 0' }}>
                        {tradCounter} Students Enrolled
                      </div>
                      <div style={{ fontSize: '11px', color: '#991b1b' }}>
                        {tradReloading ? '⚠️ BROWSER BLINK: Tearing down page & requesting new document...' : 'Click button below to register a student.'}
                      </div>
                    </div>
                  </div>

                  <div style={{ marginTop: '16px' }}>
                    <button
                      onClick={() => {
                        setTradReloading(true);
                        setTradCounter(c => c + 1);
                        setTimeout(() => setTradReloading(false), 500);
                      }}
                      style={{
                        width: '100%',
                        backgroundColor: '#dc2626',
                        color: '#ffffff',
                        border: 'none',
                        padding: '10px 16px',
                        borderRadius: '8px',
                        fontWeight: 800,
                        fontSize: '13px',
                        cursor: 'pointer'
                      }}
                    >
                      ⚡ Trigger Traditional Page Reload
                    </button>
                    <div style={{ marginTop: '6px', fontSize: '11px', color: '#7f1d1d', textAlign: 'center' }}>
                      Notice the simulated white-screen blink and 800ms latency.
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: 800, color: '#16a34a', marginBottom: '6px' }}>
                      SIMULATOR: REACT COMPONENT DELTA UPDATE
                    </div>
                    <div style={{
                      backgroundColor: '#ffffff',
                      border: reactPulsing ? '2px solid #16a34a' : '1px solid #bbf7d0',
                      borderRadius: '8px',
                      padding: '12px',
                      boxShadow: reactPulsing ? '0 0 10px rgba(22, 163, 74, 0.3)' : 'none',
                      transition: 'all 0.2s ease'
                    }}>
                      <div style={{ fontSize: '13px', color: '#64748b' }}>Campus Event Registrations</div>
                      <div style={{ fontSize: '24px', fontWeight: 800, color: '#16a34a', margin: '4px 0' }}>
                        {reactCounter} Students Enrolled
                      </div>
                      <div style={{ fontSize: '11px', color: '#15803d', fontWeight: 600 }}>
                        {reactPulsing ? '✨ Surgical delta patch: Only the number changed in 0.4ms!' : 'Shell remains intact in memory.'}
                      </div>
                    </div>
                  </div>

                  <div style={{ marginTop: '16px' }}>
                    <button
                      onClick={() => {
                        setReactPulsing(true);
                        setReactCounter(c => c + 1);
                        setTimeout(() => setReactPulsing(false), 300);
                      }}
                      style={{
                        width: '100%',
                        backgroundColor: '#16a34a',
                        color: '#ffffff',
                        border: 'none',
                        padding: '10px 16px',
                        borderRadius: '8px',
                        fontWeight: 800,
                        fontSize: '13px',
                        cursor: 'pointer'
                      }}
                    >
                      ⚡ Trigger React Component Update
                    </button>
                    <div style={{ marginTop: '6px', fontSize: '11px', color: '#14532d', textAlign: 'center' }}>
                      Instant in-memory update. Zero document reload.
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>


      {/* ===================================================================== */}
      {/* SECTION C: DISCOVER COMPONENT ARCHITECTURE (LEGO BLOCKS)              */}
      {/* ===================================================================== */}
      <section style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '28px 32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
      }}>
        <div style={{ marginBottom: '18px' }}>
          <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            COMPONENT-BASED ARCHITECTURE
          </span>
          <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '2px 0 6px 0' }}>
            Think of a website as LEGO blocks.
          </h2>
          <p style={{ fontSize: '14.5px', color: '#475569', margin: 0, lineHeight: '1.6' }}>
            Modern applications are built from small, reusable components. Click any block in the tree below to inspect its responsibility.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(320px, 1.25fr) minmax(280px, 0.75fr)', gap: '20px' }}>
          
          {/* Visual Component Tree Layout */}
          <div style={{
            backgroundColor: '#f8fafc',
            border: '2px solid #e2e8f0',
            borderRadius: '14px',
            padding: '18px'
          }}>
            {/* Root App */}
            <div
              onClick={() => setSelectedComponent('App')}
              style={{
                backgroundColor: selectedComponent === 'App' ? '#fff7ed' : '#ffffff',
                border: selectedComponent === 'App' ? '2px solid #f69322' : '1px solid #cbd5e1',
                padding: '10px 14px',
                borderRadius: '8px',
                fontWeight: 800,
                fontSize: '13px',
                color: '#0f172a',
                cursor: 'pointer',
                marginBottom: '10px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <span>📁 &lt;App /&gt; (Root Container)</span>
              <span style={{ fontSize: '10px', backgroundColor: '#e2e8f0', padding: '2px 6px', borderRadius: '4px' }}>Root Node</span>
            </div>

            {/* Tree Branch: Header */}
            <div style={{ paddingLeft: '16px', borderLeft: '2px dashed #cbd5e1', marginLeft: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div
                onClick={() => setSelectedComponent('Header')}
                style={{
                  backgroundColor: selectedComponent === 'Header' ? '#fff7ed' : '#ffffff',
                  border: selectedComponent === 'Header' ? '2px solid #f69322' : '1px solid #cbd5e1',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  fontWeight: 700,
                  fontSize: '12.5px',
                  cursor: 'pointer'
                }}
              >
                ├── 🧭 &lt;Header /&gt; (Logo, Nav &amp; Session)
              </div>

              {/* Main Content Area */}
              <div
                onClick={() => setSelectedComponent('MainContent')}
                style={{
                  backgroundColor: selectedComponent === 'MainContent' ? '#fff7ed' : '#ffffff',
                  border: selectedComponent === 'MainContent' ? '2px solid #f69322' : '1px solid #cbd5e1',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  fontWeight: 700,
                  fontSize: '12.5px',
                  cursor: 'pointer'
                }}
              >
                ├── 📊 &lt;MainContent /&gt; (Dynamic Viewport)
              </div>

              {/* Children of Main Content */}
              <div style={{ paddingLeft: '20px', borderLeft: '2px dashed #f69322', marginLeft: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div
                  onClick={() => setSelectedComponent('ProfileCard')}
                  style={{
                    backgroundColor: selectedComponent === 'ProfileCard' ? '#fff7ed' : '#ffffff',
                    border: selectedComponent === 'ProfileCard' ? '2px solid #ea580c' : '1px solid #fed7aa',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    fontWeight: 700,
                    fontSize: '12px',
                    color: '#c2410c',
                    cursor: 'pointer'
                  }}
                >
                  ├── 👤 &lt;ProfileCard /&gt; (Avatar &amp; Status)
                </div>
                <div
                  onClick={() => setSelectedComponent('DashboardCard')}
                  style={{
                    backgroundColor: selectedComponent === 'DashboardCard' ? '#fff7ed' : '#ffffff',
                    border: selectedComponent === 'DashboardCard' ? '2px solid #ea580c' : '1px solid #fed7aa',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    fontWeight: 700,
                    fontSize: '12px',
                    color: '#c2410c',
                    cursor: 'pointer'
                  }}
                >
                  └── 📈 &lt;DashboardCard /&gt; (Metrics &amp; Feeds)
                </div>
              </div>

              {/* Sidebar */}
              <div
                onClick={() => setSelectedComponent('Sidebar')}
                style={{
                  backgroundColor: selectedComponent === 'Sidebar' ? '#fff7ed' : '#ffffff',
                  border: selectedComponent === 'Sidebar' ? '2px solid #f69322' : '1px solid #cbd5e1',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  fontWeight: 700,
                  fontSize: '12.5px',
                  cursor: 'pointer'
                }}
              >
                ├── 📑 &lt;Sidebar /&gt; (Navigation Links)
              </div>

              {/* Footer */}
              <div
                onClick={() => setSelectedComponent('Footer')}
                style={{
                  backgroundColor: selectedComponent === 'Footer' ? '#fff7ed' : '#ffffff',
                  border: selectedComponent === 'Footer' ? '2px solid #f69322' : '1px solid #cbd5e1',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  fontWeight: 700,
                  fontSize: '12.5px',
                  cursor: 'pointer'
                }}
              >
                └── 📄 &lt;Footer /&gt; (Copyright &amp; Accreditation)
              </div>
            </div>
          </div>

          {/* Component Inspector Details Card */}
          <div style={{
            backgroundColor: '#ffffff',
            border: '2px solid #f69322',
            borderRadius: '14px',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: '0 4px 12px rgba(246, 147, 34, 0.1)'
          }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '10.5px', fontWeight: 800, color: '#ea580c', textTransform: 'uppercase', backgroundColor: '#fff7ed', padding: '2px 8px', borderRadius: '4px' }}>
                  {componentInfo[selectedComponent]?.type}
                </span>
                <span style={{ fontSize: '11px', color: '#64748b' }}>Click any node to inspect</span>
              </div>

              <h3 style={{ fontSize: '20px', fontWeight: 900, color: '#0f172a', margin: '4px 0 12px 0' }}>
                {componentInfo[selectedComponent]?.title}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', lineHeight: '1.5' }}>
                <div>
                  <strong style={{ color: '#0f172a' }}>Responsibility:</strong>
                  <p style={{ margin: '2px 0 0 0', color: '#475569' }}>
                    {componentInfo[selectedComponent]?.responsibility}
                  </p>
                </div>
                <div>
                  <strong style={{ color: '#0f172a' }}>Why It Is Reusable:</strong>
                  <p style={{ margin: '2px 0 0 0', color: '#475569' }}>
                    {componentInfo[selectedComponent]?.whyReusable}
                  </p>
                </div>
                <div>
                  <strong style={{ color: '#16a34a' }}>State Isolation:</strong>
                  <p style={{ margin: '2px 0 0 0', color: '#475569' }}>
                    {componentInfo[selectedComponent]?.stateIsolation}
                  </p>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid #f1f5f9', fontSize: '11px', color: '#64748b' }}>
              💡 React builds an in-memory Virtual DOM tree matching this exact hierarchy.
            </div>
          </div>
        </div>
      </section>


      {/* ===================================================================== */}
      {/* SECTION D: MINI INTERACTIVE EXPERIMENT                                */}
      {/* ===================================================================== */}
      <section style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '28px 32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
      }}>
        <div style={{ marginBottom: '18px' }}>
          <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            LIVE REACT REACTION
          </span>
          <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '2px 0 4px 0' }}>
            Let's see it in action.
          </h2>
          <p style={{ fontSize: '14.5px', color: '#475569', margin: 0 }}>
            Interact with the sample dashboard below. Notice how React updates the notification counter without reloading the page.
          </p>
        </div>

        {/* Live Mini Dashboard */}
        <div style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #cbd5e1',
          borderRadius: '14px',
          padding: '20px'
        }}>
          {/* Dashboard Header Bar */}
          <div style={{
            backgroundColor: '#0f172a',
            color: '#ffffff',
            padding: '12px 18px',
            borderRadius: '10px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px'
          }}>
            <div style={{ fontWeight: 800, fontSize: '14px' }}>
              SJBIT Engineering Portal &bull; &lt;Header /&gt;
            </div>

            {/* Notification Bell Badge */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: expPulsing ? '#ea580c' : '#334155',
              padding: '6px 12px',
              borderRadius: '20px',
              transition: 'background-color 0.2s ease'
            }}>
              <span style={{ fontSize: '14px' }}>🔔</span>
              <span style={{ fontSize: '12px', fontWeight: 800 }}>{notifCount} New Alerts</span>
            </div>
          </div>

          {/* Dashboard Body Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '16px' }}>
            {/* User Profile Card */}
            <div style={{ backgroundColor: '#ffffff', padding: '16px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, color: '#ea580c', textTransform: 'uppercase' }}>
                &lt;ProfileCard /&gt;
              </div>
              <h4 style={{ fontSize: '16px', fontWeight: 800, margin: '4px 0 2px 0', color: '#0f172a' }}>
                Rahul Sharma (3rd Sem CSE)
              </h4>
              <div style={{ fontSize: '12.5px', color: '#64748b' }}>
                USN: 1JB22CS045 &bull; Section A
              </div>
              <div style={{ marginTop: '8px', fontSize: '12px', color: '#16a34a', fontWeight: 600 }}>
                Status: {userStatus}
              </div>
            </div>

            {/* Interactive Action Controls */}
            <div style={{ backgroundColor: '#ffffff', padding: '16px', borderRadius: '10px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                  STATE DISPATCHER
                </div>
                <div style={{ fontSize: '13px', color: '#334155', marginTop: '4px' }}>
                  Click below to dispatch an event and increment the notification counter:
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
                <button
                  onClick={() => {
                    setExpPulsing(true);
                    setNotifCount(c => c + 1);
                    setLastActionTimestamp(new Date().toLocaleTimeString());
                    setTimeout(() => setExpPulsing(false), 300);
                  }}
                  style={{
                    backgroundColor: '#f69322',
                    color: '#ffffff',
                    border: 'none',
                    padding: '9px 16px',
                    borderRadius: '8px',
                    fontWeight: 800,
                    fontSize: '13px',
                    cursor: 'pointer'
                  }}
                >
                  + Add Notification
                </button>

                <button
                  onClick={() => {
                    setUserStatus(s => s === 'Online & Ready' ? 'In Hackathon Sprint' : 'Online & Ready');
                  }}
                  style={{
                    backgroundColor: '#ffffff',
                    color: '#334155',
                    border: '1px solid #cbd5e1',
                    padding: '9px 14px',
                    borderRadius: '8px',
                    fontWeight: 700,
                    fontSize: '13px',
                    cursor: 'pointer'
                  }}
                >
                  Toggle Status
                </button>
              </div>
            </div>
          </div>

          {/* Explanation Callout */}
          <div style={{
            backgroundColor: '#f0fdf4',
            border: '1px solid #bbf7d0',
            borderRadius: '10px',
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '8px'
          }}>
            <div style={{ fontSize: '13.5px', color: '#166534', fontWeight: 600 }}>
              💡 <strong>React Observation:</strong> React updates the interface when component state changes. Only the badge counter re-rendered; zero full-page reload!
            </div>
            {lastActionTimestamp && (
              <span style={{ fontSize: '11px', color: '#15803d', fontFamily: 'monospace' }}>
                Last dispatched at {lastActionTimestamp}
              </span>
            )}
          </div>
        </div>
      </section>


      {/* ===================================================================== */}
      {/* SECTION E: MULTI-TYPE KNOWLEDGE CHECKPOINT (5 DIVERSE QUESTIONS)       */}
      {/* ===================================================================== */}
      <section style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '28px 32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
          <div>
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              CONCEPT VERIFICATION
            </span>
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '2px 0 0 0' }}>
              Have you understood the concept?
            </h2>
          </div>

          {/* Interactive Question Selector Pills */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            {[1, 2, 3, 4, 5].map(qNum => {
              const isCurrent = quizStep === qNum;
              const hasAnswered = !!qAnswers[qNum];
              return (
                <button
                  key={qNum}
                  onClick={() => setQuizStep(qNum)}
                  style={{
                    padding: '5px 12px',
                    borderRadius: '20px',
                    fontSize: '11px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    border: isCurrent ? '2px solid #f69322' : '1px solid #cbd5e1',
                    backgroundColor: isCurrent ? '#fff7ed' : hasAnswered ? '#f0fdf4' : '#f8fafc',
                    color: isCurrent ? '#ea580c' : hasAnswered ? '#16a34a' : '#64748b',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  Q{qNum} {hasAnswered && '✓'}
                </button>
              );
            })}
          </div>
        </div>

        {/* QUESTION 1: CONCEPT MCQ */}
        {quizStep === 1 && (
          <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, backgroundColor: '#e0f2fe', color: '#0369a1', padding: '3px 8px', borderRadius: '4px' }}>
                TYPE: CONCEPT DEFINITION (MCQ)
              </span>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Question 1 of 5</span>
            </div>

            <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#0f172a', margin: '0 0 14px 0' }}>
              What is a Single Page Application (SPA)?
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { id: 'A', text: 'A. A simple website that only contains one single static paragraph with zero JavaScript.' },
                { id: 'B', text: 'B. An application that keeps the browser shell resident in memory and updates views without reloading the entire HTML document.' },
                { id: 'C', text: 'C. A website where every button click causes the server to rebuild and send the entire HTML document.' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setQAnswers(prev => ({ ...prev, 1: opt.id }))}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: qAnswers[1] === opt.id ? (opt.id === 'B' ? '2px solid #16a34a' : '2px solid #dc2626') : '1px solid #cbd5e1',
                    backgroundColor: qAnswers[1] === opt.id ? (opt.id === 'B' ? '#f0fdf4' : '#fef2f2') : '#ffffff',
                    color: '#0f172a',
                    fontWeight: qAnswers[1] === opt.id ? 700 : 500,
                    fontSize: '13.5px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {opt.text}
                </button>
              ))}
            </div>

            {qAnswers[1] === 'B' && (
              <div style={{ marginTop: '14px', backgroundColor: '#dcfce7', border: '1px solid #86efac', padding: '12px', borderRadius: '8px', color: '#166534', fontSize: '13px' }}>
                <strong>✓ Correct!</strong> SPAs load the HTML shell once and dynamically swap components using client-side routing and JSON APIs.
                <div style={{ marginTop: '10px' }}>
                  <button
                    onClick={() => setQuizStep(2)}
                    style={{ backgroundColor: '#16a34a', color: '#ffffff', border: 'none', padding: '8px 16px', borderRadius: '6px', fontWeight: 800, fontSize: '12.5px', cursor: 'pointer' }}
                  >
                    Proceed to Question 2 (True/False) &rarr;
                  </button>
                </div>
              </div>
            )}

            {qAnswers[1] && qAnswers[1] !== 'B' && (
              <div style={{ marginTop: '14px', backgroundColor: '#fee2e2', border: '1px solid #fca5a5', padding: '12px', borderRadius: '8px', color: '#991b1b', fontSize: '13px' }}>
                Incorrect. SPAs have multiple routes and dynamic views; their core characteristic is updating the view without a full document reload.
              </div>
            )}
          </div>
        )}

        {/* QUESTION 2: TRUE / FALSE */}
        {quizStep === 2 && (
          <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, backgroundColor: '#fef3c7', color: '#92400e', padding: '3px 8px', borderRadius: '4px' }}>
                TYPE: TRUE OR FALSE (ARCHITECTURAL CHECK)
              </span>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Question 2 of 5</span>
            </div>

            <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#0f172a', margin: '0 0 14px 0' }}>
              True or False: In a React application, modifying component state inside &lt;ProfileCard /&gt; forces the browser to re-download all HTML, CSS, and images from the web server.
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
              {[
                { id: 'TRUE', text: 'TRUE — Every state update requires a full server network reload.' },
                { id: 'FALSE', text: 'FALSE — React keeps the page in memory and surgically patches only the changed component node.' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setQAnswers(prev => ({ ...prev, 2: opt.id }))}
                  style={{
                    padding: '14px 18px',
                    borderRadius: '8px',
                    border: qAnswers[2] === opt.id ? (opt.id === 'FALSE' ? '2px solid #16a34a' : '2px solid #dc2626') : '1px solid #cbd5e1',
                    backgroundColor: qAnswers[2] === opt.id ? (opt.id === 'FALSE' ? '#f0fdf4' : '#fef2f2') : '#ffffff',
                    color: '#0f172a',
                    fontWeight: qAnswers[2] === opt.id ? 700 : 500,
                    fontSize: '13.5px',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  {opt.text}
                </button>
              ))}
            </div>

            {qAnswers[2] === 'FALSE' && (
              <div style={{ marginTop: '14px', backgroundColor: '#dcfce7', border: '1px solid #86efac', padding: '12px', borderRadius: '8px', color: '#166534', fontSize: '13px' }}>
                <strong>✓ Exactly right!</strong> React isolates component state. Updates happen entirely in browser memory in &lt;1ms without network document reloads.
                <div style={{ marginTop: '10px' }}>
                  <button
                    onClick={() => setQuizStep(3)}
                    style={{ backgroundColor: '#16a34a', color: '#ffffff', border: 'none', padding: '8px 16px', borderRadius: '6px', fontWeight: 800, fontSize: '12.5px', cursor: 'pointer' }}
                  >
                    Proceed to Question 3 (Engineering Scenario) &rarr;
                  </button>
                </div>
              </div>
            )}

            {qAnswers[2] === 'TRUE' && (
              <div style={{ marginTop: '14px', backgroundColor: '#fee2e2', border: '1px solid #fca5a5', padding: '12px', borderRadius: '8px', color: '#991b1b', fontSize: '13px' }}>
                Incorrect. That was how traditional 1990s web pages worked! Modern React updates the Virtual DOM locally without re-downloading HTML.
              </div>
            )}
          </div>
        )}

        {/* QUESTION 3: REAL-WORLD SCENARIO */}
        {quizStep === 3 && (
          <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, backgroundColor: '#f3e8ff', color: '#7e22ce', padding: '3px 8px', borderRadius: '4px' }}>
                TYPE: REAL-WORLD SCENARIO (SYSTEM DESIGN)
              </span>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Question 3 of 5</span>
            </div>

            <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#0f172a', margin: '0 0 14px 0' }}>
              Scenario: A student is typing a 400-word hackathon abstract on the SJBIT portal when an attendance alert arrives. Why is React's component state architecture superior here?
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { id: 'A', text: 'A. A traditional server-rendered page would reload the entire document to show the alert, wiping out their unsaved form text.' },
                { id: 'B', text: 'B. React renders the alert inside its own isolated component without disturbing the form component state.' },
                { id: 'C', text: 'C. Both A and B are true (React prevents state loss by isolating component boundaries).' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setQAnswers(prev => ({ ...prev, 3: opt.id }))}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: qAnswers[3] === opt.id ? (opt.id === 'C' ? '2px solid #16a34a' : '2px solid #dc2626') : '1px solid #cbd5e1',
                    backgroundColor: qAnswers[3] === opt.id ? (opt.id === 'C' ? '#f0fdf4' : '#fef2f2') : '#ffffff',
                    color: '#0f172a',
                    fontWeight: qAnswers[3] === opt.id ? 700 : 500,
                    fontSize: '13.5px',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  {opt.text}
                </button>
              ))}
            </div>

            {qAnswers[3] === 'C' && (
              <div style={{ marginTop: '14px', backgroundColor: '#dcfce7', border: '1px solid #86efac', padding: '12px', borderRadius: '8px', color: '#166534', fontSize: '13px' }}>
                <strong>✓ Spot on! Both A and B are true.</strong> Component-level state isolation protects the user experience and prevents disastrous data loss.
                <div style={{ marginTop: '10px' }}>
                  <button
                    onClick={() => setQuizStep(4)}
                    style={{ backgroundColor: '#16a34a', color: '#ffffff', border: 'none', padding: '8px 16px', borderRadius: '6px', fontWeight: 800, fontSize: '12.5px', cursor: 'pointer' }}
                  >
                    Proceed to Question 4 (LEGO Matching) &rarr;
                  </button>
                </div>
              </div>
            )}

            {qAnswers[3] && qAnswers[3] !== 'C' && (
              <div style={{ marginTop: '14px', backgroundColor: '#fee2e2', border: '1px solid #fca5a5', padding: '12px', borderRadius: '8px', color: '#991b1b', fontSize: '13px' }}>
                Check both options carefully! Both the traditional flaw (page wipe) and the React strength (isolated component state) explain why React is superior.
              </div>
            )}
          </div>
        )}

        {/* QUESTION 4: LEGO COMPONENT MATCHING */}
        {quizStep === 4 && (
          <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, backgroundColor: '#fed7aa', color: '#c2410c', padding: '3px 8px', borderRadius: '4px' }}>
                TYPE: LEGO COMPONENT MATCHING
              </span>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Question 4 of 5</span>
            </div>

            <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#0f172a', margin: '0 0 14px 0' }}>
              Component Role Identification: In our LEGO website architecture, which component is responsible for rendering the student avatar, USN, and attendance status?
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '10px' }}>
              {[
                { id: 'Footer', name: '<Footer />', desc: 'Renders static legal notices, university accreditation, and partner logos.' },
                { id: 'ProfileCard', name: '<ProfileCard />', desc: 'Reusable atomic card holding student identity, USN, and live attendance.' },
                { id: 'Sidebar', name: '<Sidebar />', desc: 'Global left drawer housing route links and feature switches.' },
                { id: 'App', name: '<App />', desc: 'Top-level root container mounted into index.html.' }
              ].map(comp => (
                <button
                  key={comp.id}
                  onClick={() => setQAnswers(prev => ({ ...prev, 4: comp.id }))}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: qAnswers[4] === comp.id ? (comp.id === 'ProfileCard' ? '2px solid #16a34a' : '2px solid #dc2626') : '1px solid #cbd5e1',
                    backgroundColor: qAnswers[4] === comp.id ? (comp.id === 'ProfileCard' ? '#f0fdf4' : '#fef2f2') : '#ffffff',
                    color: '#0f172a',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ fontWeight: 800, color: comp.id === 'ProfileCard' && qAnswers[4] === comp.id ? '#16a34a' : '#0f172a' }}>
                    {comp.name}
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748b', marginTop: '3px' }}>
                    {comp.desc}
                  </div>
                </button>
              ))}
            </div>

            {qAnswers[4] === 'ProfileCard' && (
              <div style={{ marginTop: '14px', backgroundColor: '#dcfce7', border: '1px solid #86efac', padding: '12px', borderRadius: '8px', color: '#166534', fontSize: '13px' }}>
                <strong>✓ Correct!</strong> &lt;ProfileCard /&gt; is an atomic component that encapsulates the student's profile state and can be reused anywhere in the app with simple props.
                <div style={{ marginTop: '10px' }}>
                  <button
                    onClick={() => setQuizStep(5)}
                    style={{ backgroundColor: '#16a34a', color: '#ffffff', border: 'none', padding: '8px 16px', borderRadius: '6px', fontWeight: 800, fontSize: '12.5px', cursor: 'pointer' }}
                  >
                    Proceed to Question 5 (Code Mechanics) &rarr;
                  </button>
                </div>
              </div>
            )}

            {qAnswers[4] && qAnswers[4] !== 'ProfileCard' && (
              <div style={{ marginTop: '14px', backgroundColor: '#fee2e2', border: '1px solid #fca5a5', padding: '12px', borderRadius: '8px', color: '#991b1b', fontSize: '13px' }}>
                Not quite. Review the responsibility of that component in the LEGO block tree above! Try selecting &lt;ProfileCard /&gt;.
              </div>
            )}
          </div>
        )}

        {/* QUESTION 5: CODE & VIRTUAL DOM PREDICTION */}
        {quizStep === 5 && (
          <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '20px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, backgroundColor: '#dcfce7', color: '#15803d', padding: '3px 8px', borderRadius: '4px' }}>
                TYPE: CODE & VIRTUAL DOM RECONCILIATION
              </span>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Question 5 of 5</span>
            </div>

            <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#0f172a', margin: '0 0 14px 0' }}>
              Code Mechanics: When a student clicks a button that executes <code>setAttendance(prev =&gt; prev + 1)</code>, what does React do under the hood?
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { id: 'A', text: 'A. React completely tears down the browser window, clears the cache, and reloads index.html.' },
                { id: 'B', text: 'B. React creates a new Virtual DOM tree snapshot, diffs it against the previous snapshot, and patches only the changed number in the real DOM.' },
                { id: 'C', text: 'C. React forces the computer operating system to restart the Node.js server.' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setQAnswers(prev => ({ ...prev, 5: opt.id }))}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: qAnswers[5] === opt.id ? (opt.id === 'B' ? '2px solid #16a34a' : '2px solid #dc2626') : '1px solid #cbd5e1',
                    backgroundColor: qAnswers[5] === opt.id ? (opt.id === 'B' ? '#f0fdf4' : '#fef2f2') : '#ffffff',
                    color: '#0f172a',
                    fontWeight: qAnswers[5] === opt.id ? 700 : 500,
                    fontSize: '13.5px',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  {opt.text}
                </button>
              ))}
            </div>

            {qAnswers[5] === 'B' && (
              <div style={{ marginTop: '14px', backgroundColor: '#dcfce7', border: '1px solid #86efac', padding: '12px', borderRadius: '8px', color: '#166534', fontSize: '13px' }}>
                <strong>✓ Mastered!</strong> This process is called Virtual DOM Reconciliation. It guarantees lightning-fast surgical updates without screen flashes.
              </div>
            )}

            {qAnswers[5] && qAnswers[5] !== 'B' && (
              <div style={{ marginTop: '14px', backgroundColor: '#fee2e2', border: '1px solid #fca5a5', padding: '12px', borderRadius: '8px', color: '#991b1b', fontSize: '13px' }}>
                Incorrect. Virtual DOM reconciliation never tears down the browser window or reloads index.html.
              </div>
            )}
          </div>
        )}

        {/* COMPLETION BANNER: ALL 5 QUESTIONS ANSWERED */}
        {qAnswers[1] === 'B' && qAnswers[2] === 'FALSE' && qAnswers[3] === 'C' && qAnswers[4] === 'ProfileCard' && qAnswers[5] === 'B' && (
          <div style={{
            marginTop: '20px',
            background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
            color: '#ffffff',
            borderRadius: '12px',
            padding: '16px 22px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            boxShadow: '0 4px 12px rgba(22, 163, 74, 0.25)'
          }}>
            <div>
              <div style={{ fontWeight: 800, fontSize: '15px' }}>
                🎉 Outstanding! All 5 Question Types Solved Correctly!
              </div>
              <div style={{ fontSize: '12px', color: '#dcfce7', marginTop: '2px' }}>
                You have proven mastery of Single Page Applications, LEGO component trees, isolated state, and Virtual DOM reconciliation.
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => {
                  setQuizStep(1);
                  setQAnswers({});
                }}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  color: '#ffffff',
                  border: '1px solid rgba(255,255,255,0.4)',
                  padding: '8px 14px',
                  borderRadius: '6px',
                  fontWeight: 700,
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                Reset Questions ↺
              </button>
              <button
                onClick={onNext}
                style={{
                  backgroundColor: '#ffffff',
                  color: '#15803d',
                  border: 'none',
                  padding: '8px 18px',
                  borderRadius: '6px',
                  fontWeight: 800,
                  fontSize: '12.5px',
                  cursor: 'pointer',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
                }}
              >
                Proceed to Code Lab &rarr;
              </button>
            </div>
          </div>
        )}
      </section>


      {/* ===================================================================== */}
      {/* SECTION F: KEY TAKEAWAYS & PROGRESSION                                */}
      {/* ===================================================================== */}
      <section style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '28px 32px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
      }}>
        <div style={{ marginBottom: '18px' }}>
          <span style={{ fontSize: '11px', fontWeight: 800, color: '#f69322', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            ENGINEERING SUMMARY
          </span>
          <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '2px 0 4px 0' }}>
            Key Takeaways
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          {/* Card 1: SPA */}
          <div style={{ backgroundColor: '#f8fafc', padding: '18px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '18px' }}>🌐</span>
              <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: 0 }}>1. SPA</h3>
            </div>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#ea580c', marginBottom: '6px' }}>
              Single Page Application
            </div>
            <p style={{ fontSize: '13px', color: '#475569', margin: 0, lineHeight: '1.5' }}>
              Loads the HTML document once. Content updates dynamically via client-side routing without full document reload flashes.
            </p>
          </div>

          {/* Card 2: Components */}
          <div style={{ backgroundColor: '#f8fafc', padding: '18px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '18px' }}>🧩</span>
              <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: 0 }}>2. Components</h3>
            </div>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#16a34a', marginBottom: '6px' }}>
              Reusable Building Blocks
            </div>
            <p style={{ fontSize: '13px', color: '#475569', margin: 0, lineHeight: '1.5' }}>
              Independent, self-contained UI Lego blocks that bundle their own structure, styling, and behavior for maximum reusability.
            </p>
          </div>

          {/* Card 3: State */}
          <div style={{ backgroundColor: '#f8fafc', padding: '18px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '18px' }}>⚡</span>
              <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: 0 }}>3. State</h3>
            </div>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#2563eb', marginBottom: '6px' }}>
              Reactive In-Memory Data
            </div>
            <p style={{ fontSize: '13px', color: '#475569', margin: 0, lineHeight: '1.5' }}>
              The memory of the component. When state changes, React recalculates the virtual DOM and updates only the affected pixels.
            </p>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '16px', borderTop: '1px solid #f1f5f9' }}>
          <button
            onClick={onNext}
            style={{
              background: 'linear-gradient(135deg, #ffb70f 0%, #f69322 100%)',
              color: '#ffffff',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '10px',
              fontSize: '15px',
              fontWeight: 800,
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(246, 147, 34, 0.35)'
            }}
          >
            Next: 3 Live Interactive Examples &rarr;
          </button>
        </div>
      </section>

    </div>
  );
};
