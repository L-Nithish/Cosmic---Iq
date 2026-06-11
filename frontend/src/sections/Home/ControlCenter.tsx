import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Command, Send, Layers } from 'lucide-react';
import controlCenter from '../../assets/control-center.png';

type TabType = 'overview' | 'skills' | 'retention' | 'copilot';

export default function ControlCenter() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [queryInput, setQueryInput] = useState('');
  const [copilotResponse, setCopilotResponse] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const sampleQueries = [
    { text: 'Identify flight risk triggers for Engineering', query: 'risk' },
    { text: 'Compare sales team skill gaps vs target pipeline', query: 'sales' },
    { text: 'Suggest training modules for product management', query: 'product' },
  ];

  const handleQuerySelect = (queryType: string) => {
    setIsTyping(true);
    setCopilotResponse('');

    let text = '';
    if (queryType === 'risk') {
      text = 'Analyzing 342 signals in Engineering... Attrition drivers: 1. Competency plateaus at Level 4 (42%), 2. Manager tenure change in Team Alpha (28%). Recommendation: Trigger structural review of Engineering Level 4 roles and propose internal mobility pathways.';
    } else if (queryType === 'sales') {
      text = 'Sales Division gaps: Negotiating (+12% required) and Enterprise Architecture (-15% vs industry benchmarks). Hiring pipeline matches: 4 internal candidates identified with >85% alignment. SCIM trigger set for review.';
    } else if (queryType === 'product') {
      text = 'Product Management Gaps: Data-driven Roadmapping, Technical API Management. 3 targeted learning tracks proposed: Agile Analytics, Tech Product Management, Client API Architecture. Estimated time-to-value: 24 days.';
    }

    setQueryInput(text.slice(0, 30) + '...');
    
    let index = 0;
    const interval = setInterval(() => {
      if (index < text.length) {
        setCopilotResponse((prev) => prev + text.charAt(index));
        index++;
      } else {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 15);
  };

  return (
    <section className="section" id="enterprise" style={{ background: 'var(--bg-canvas)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header section-header--center">
          <span className="label">Control Center</span>
          <h2 className="headline-lg">
            Your workforce, at a glance.
          </h2>
          <p className="body-lg">
            An executive intelligence command center that transforms fragmented employee signals into unified, clear insights.
          </p>
        </div>

        {/* Centerpiece Interactive Console */}
        <div
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            boxShadow: 'var(--shadow-lg)',
            overflow: 'hidden',
            marginBottom: '4rem',
            maxWidth: '1080px',
            margin: '0 auto 4rem auto',
          }}
        >
          {/* Header of Simulated Platform */}
          <div
            style={{
              padding: '1.25rem 2rem',
              backgroundColor: '#FAF9F6',
              borderBottom: '1px solid var(--border-light)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '4px',
                  backgroundColor: 'var(--accent)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Command size={14} />
              </div>
              <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-main)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                Cosmic OS Console
              </span>
            </div>

            {/* Menu Tabs */}
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              {(['overview', 'skills', 'retention', 'copilot'] as TabType[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    padding: '0.45rem 1.15rem',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    border: '1px solid',
                    borderColor: activeTab === tab ? 'var(--primary)' : 'transparent',
                    backgroundColor: activeTab === tab ? 'var(--primary)' : 'transparent',
                    color: activeTab === tab ? '#ffffff' : 'var(--text-muted)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Console Content */}
          <div style={{ padding: '3rem', minHeight: '380px' }}>
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '1.5rem',
                  }}
                  className="console-grid"
                >
                  <div style={{ padding: '1.5rem', border: '1px solid var(--border-light)', borderRadius: '8px', backgroundColor: 'var(--bg-canvas)' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>Headcount Health</span>
                    <span style={{ fontSize: '1.75rem', fontWeight: 600, display: 'block', color: 'var(--text-main)' }}>12,480</span>
                    <span style={{ fontSize: '0.75rem', color: '#5cb85c', fontWeight: 500 }}>+4.2% vs last quarter</span>
                  </div>

                  <div style={{ padding: '1.5rem', border: '1px solid var(--border-light)', borderRadius: '8px', backgroundColor: 'var(--bg-canvas)' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>Role Capability Baseline</span>
                    <span style={{ fontSize: '1.75rem', fontWeight: 600, display: 'block', color: 'var(--text-main)' }}>86.4%</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 500 }}>Global competency: B+</span>
                  </div>

                  <div style={{ padding: '1.5rem', border: '1px solid var(--border-light)', borderRadius: '8px', backgroundColor: 'var(--bg-canvas)' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>Critical Flight Alert</span>
                    <span style={{ fontSize: '1.75rem', fontWeight: 600, display: 'block', color: '#D9534F' }}>4 Nodes</span>
                    <span style={{ fontSize: '0.75rem', color: '#D9534F', fontWeight: 500 }}>Urgent retention review</span>
                  </div>

                  <div style={{ padding: '1.5rem', border: '1px solid var(--border-light)', borderRadius: '8px', backgroundColor: 'var(--bg-canvas)' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>Development Paths Active</span>
                    <span style={{ fontSize: '1.75rem', fontWeight: 600, display: 'block', color: 'var(--text-main)' }}>1,842</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 500 }}>88% compliance rate</span>
                  </div>

                  {/* Visual Chart Placeholder */}
                  <div style={{ gridColumn: 'span 4', marginTop: '1rem', border: '1px solid var(--border-light)', borderRadius: '8px', padding: '1.5rem' }} className="console-span-full">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                      <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Workforce Performance vs Engagement Index</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Updated 3m ago</span>
                    </div>

                    <div style={{ height: '120px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '0 1rem' }}>
                      {[40, 55, 45, 60, 75, 85, 80, 95, 90, 87, 92, 98].map((val, idx) => (
                        <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '6%', gap: '0.5rem' }}>
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${val}px` }}
                            transition={{ duration: 0.8, delay: idx * 0.05 }}
                            style={{
                              width: '100%',
                              backgroundColor: idx === 11 ? 'var(--accent)' : 'var(--primary)',
                              borderRadius: '3px 3px 0 0',
                            }}
                          />
                          <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Q{Math.floor(idx / 3) + 1}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'skills' && (
                <motion.div
                  key="skills"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }} className="console-skills-grid">
                    <div>
                      <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-main)' }}>Engineering Group</h4>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <span style={{ backgroundColor: 'var(--bg-secondary)', fontSize: '0.75rem', padding: '0.35rem 0.6rem', borderRadius: '4px', border: '1px solid var(--border-light)' }}>React (92%)</span>
                        <span style={{ backgroundColor: 'var(--bg-secondary)', fontSize: '0.75rem', padding: '0.35rem 0.6rem', borderRadius: '4px', border: '1px solid var(--border-light)' }}>TypeScript (88%)</span>
                        <span style={{ backgroundColor: 'var(--bg-secondary)', fontSize: '0.75rem', padding: '0.35rem 0.6rem', borderRadius: '4px', border: '1px solid var(--border-light)' }}>Architecture (85%)</span>
                        <span style={{ backgroundColor: 'var(--bg-secondary)', fontSize: '0.75rem', padding: '0.35rem 0.6rem', borderRadius: '4px', border: '1px solid var(--border-light)' }}>DevOps (74%)</span>
                      </div>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-main)' }}>Sales Division</h4>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <span style={{ backgroundColor: 'var(--bg-secondary)', fontSize: '0.75rem', padding: '0.35rem 0.6rem', borderRadius: '4px', border: '1px solid var(--border-light)' }}>Enterprise Pitch (90%)</span>
                        <span style={{ backgroundColor: 'var(--bg-secondary)', fontSize: '0.75rem', padding: '0.35rem 0.6rem', borderRadius: '4px', border: '1px solid var(--border-light)' }}>CRM Ops (94%)</span>
                        <span style={{ backgroundColor: 'var(--bg-secondary)', fontSize: '0.75rem', padding: '0.35rem 0.6rem', borderRadius: '4px', border: '1px solid var(--border-light)' }}>Negotiation (80%)</span>
                        <span style={{ backgroundColor: 'var(--bg-secondary)', fontSize: '0.75rem', padding: '0.35rem 0.6rem', borderRadius: '4px', border: '1px solid var(--border-light)' }}>Product Fit (79%)</span>
                      </div>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-main)' }}>Product & Design</h4>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <span style={{ backgroundColor: 'var(--bg-secondary)', fontSize: '0.75rem', padding: '0.35rem 0.6rem', borderRadius: '4px', border: '1px solid var(--border-light)' }}>UX Design (94%)</span>
                        <span style={{ backgroundColor: 'var(--bg-secondary)', fontSize: '0.75rem', padding: '0.35rem 0.6rem', borderRadius: '4px', border: '1px solid var(--border-light)' }}>Agile Roadmaps (87%)</span>
                        <span style={{ backgroundColor: 'var(--bg-secondary)', fontSize: '0.75rem', padding: '0.35rem 0.6rem', borderRadius: '4px', border: '1px solid var(--border-light)' }}>Analytics (81%)</span>
                        <span style={{ backgroundColor: 'var(--bg-secondary)', fontSize: '0.75rem', padding: '0.35rem 0.6rem', borderRadius: '4px', border: '1px solid var(--border-light)' }}>User Res. (89%)</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ border: '1px solid var(--border-light)', borderRadius: '8px', padding: '1.25rem', marginTop: '0.5rem', backgroundColor: 'var(--bg-secondary)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 550 }}>
                      <Layers size={16} />
                      Capability Insight: Engineering skill indices rose 12.4% following custom competency-directed learning assignments.
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'retention' && (
                <motion.div
                  key="retention"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
                >
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                    Attrition Models (6 Months Out)
                  </h4>
                  
                  <div style={{ border: '1px solid var(--border-light)', borderRadius: '8px', overflow: 'hidden' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '1rem', backgroundColor: 'var(--bg-secondary)', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                      <span>Department</span>
                      <span>Signal Risk</span>
                      <span>Primary Driver</span>
                      <span>Action Target</span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '1rem', fontSize: '0.85rem', borderBottom: '1px solid var(--border-light)' }}>
                      <span style={{ fontWeight: 550 }}>Engineering (Team Delta)</span>
                      <span style={{ color: '#D9534F', fontWeight: 600 }}>High (18.4%)</span>
                      <span>Title Plateauing</span>
                      <span style={{ textDecoration: 'underline', cursor: 'pointer', color: 'var(--primary)' }}>Plan Mobility</span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '1rem', fontSize: '0.85rem', borderBottom: '1px solid var(--border-light)' }}>
                      <span style={{ fontWeight: 550 }}>Operations (Global Support)</span>
                      <span style={{ color: 'var(--accent)', fontWeight: 600 }}>Medium (9.2%)</span>
                      <span>Tenure Length</span>
                      <span style={{ textDecoration: 'underline', cursor: 'pointer', color: 'var(--primary)' }}>Review Package</span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '1rem', fontSize: '0.85rem' }}>
                      <span style={{ fontWeight: 550 }}>Product Marketing</span>
                      <span style={{ color: 'green', fontWeight: 600 }}>Low (3.1%)</span>
                      <span>N/A</span>
                      <span style={{ color: 'var(--text-muted)' }}>No Action</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'copilot' && (
                <motion.div
                  key="copilot"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>Suggested Executive Queries</span>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {sampleQueries.map((q, idx) => (
                        <button
                          key={idx}
                          disabled={isTyping}
                          onClick={() => handleQuerySelect(q.query)}
                          style={{
                            padding: '0.4rem 0.8rem',
                            borderRadius: '30px',
                            border: '1px solid var(--border)',
                            backgroundColor: 'transparent',
                            fontSize: '0.75rem',
                            color: 'var(--primary)',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                          }}
                          className="copilot-query-btn"
                        >
                          {q.text}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Typing / Query Console */}
                  <div
                    style={{
                      border: '1px solid var(--border-light)',
                      borderRadius: '8px',
                      backgroundColor: 'var(--bg-canvas)',
                      padding: '1.25rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
                      <Cpu size={18} style={{ color: 'var(--primary)' }} />
                      <input
                        type="text"
                        placeholder="Ask Cosmic Copilot..."
                        value={queryInput}
                        readOnly
                        style={{
                          background: 'none',
                          border: 'none',
                          width: '100%',
                          fontSize: '0.9rem',
                          outline: 'none',
                        }}
                      />
                      <Send size={16} style={{ color: 'var(--text-muted)' }} />
                    </div>

                    <div style={{ minHeight: '80px', fontSize: '0.875rem', lineHeight: '1.6', color: 'var(--text-main)', fontFamily: 'var(--font-sans)' }}>
                      {copilotResponse ? (
                        copilotResponse
                      ) : (
                        <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
                          Select an executive query above to run predictive analysis...
                        </span>
                      )}
                      {isTyping && (
                        <motion.span
                          animate={{ opacity: [1, 0, 1] }}
                          transition={{ repeat: Infinity, duration: 0.8 }}
                          style={{ fontWeight: 'bold', marginLeft: '2px' }}
                        >
                          |
                        </motion.span>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Static Central Image Presentation (Stripe/Apple style) */}
        <div
          style={{
            position: 'relative',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-md)',
            border: '1px solid var(--border-light)',
            backgroundColor: '#ffffff',
            maxWidth: '1080px',
            margin: '0 auto',
          }}
          className="control-img-frame"
        >
          <img
            src={controlCenter}
            alt="Cosmic IQ Enterprise Control Center Dashboard"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              transition: 'transform 0.5s ease',
            }}
            className="control-img"
          />
        </div>
      </div>

      <style>{`
        .control-img-frame:hover .control-img {
          transform: scale(1.015);
        }
        @media (max-width: 768px) {
          .console-grid {
            grid-template-columns: 1fr !important;
          }
          .console-span-full {
            grid-column: span 1 !important;
          }
          .console-skills-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
}
