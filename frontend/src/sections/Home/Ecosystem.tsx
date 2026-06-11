import type { ReactNode } from 'react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Target, BarChart2, BookOpen, TrendingUp } from 'lucide-react';
import assessmentEcosystem from '../../assets/assessment-ecosystem.png';

interface EcosystemNode {
  id: string;
  name: string;
  icon: ReactNode;
  tagline: string;
  description: string;
  metric: string;
  metricLabel: string;
}

export default function Ecosystem() {
  const [activeNode, setActiveNode] = useState<string>('people');

  const nodes: EcosystemNode[] = [
    {
      id: 'people',
      name: 'People',
      icon: <Users size={20} />,
      tagline: 'Foundational human potential mapping',
      description: 'Assess cognitive adaptability, values resonance, and cultural alignment. Build deep talent baseline models that capture soft skills, leadership styles, and teamwork dynamics.',
      metric: '98%',
      metricLabel: 'Candidate satisfaction rate',
    },
    {
      id: 'skills',
      name: 'Skills',
      icon: <Target size={20} />,
      tagline: 'Granular competence tracking',
      description: 'Measure specialized technical execution, situational judgment, and problem-solving velocity. Ditch resumes for objective competency scores benchmarked against global standards.',
      metric: '450+',
      metricLabel: 'Validated skill modules',
    },
    {
      id: 'performance',
      name: 'Performance',
      icon: <BarChart2 size={20} />,
      tagline: 'Real-time capability correlation',
      description: 'Connect skills and assessment scores directly to actual role performance, KPIs, and revenue outcomes. Instantly isolate which metrics drive output quality.',
      metric: '4.2x',
      metricLabel: 'Higher correlation to quota',
    },
    {
      id: 'learning',
      name: 'Learning',
      icon: <BookOpen size={20} />,
      tagline: 'Hyper-personalized development',
      description: 'Trigger adaptive learning recommendation paths based on detected performance plateaus or skill deficiencies. Let candidates close critical gaps autonomously.',
      metric: '-30%',
      metricLabel: 'Time-to-competency reduction',
    },
    {
      id: 'growth',
      name: 'Growth',
      icon: <TrendingUp size={20} />,
      tagline: 'Predictive succession forecasting',
      description: 'Forecast internal mobility matches and rank succession readiness. Map long-term organizational health by cultivating high-potential talent years in advance.',
      metric: '84%',
      metricLabel: 'Internal mobility accuracy',
    },
  ];

  const activeData = nodes.find((n) => n.id === activeNode) || nodes[0];

  return (
    <section className="section" id="assessments">
      <div className="container">
        {/* Section Header */}
        <div className="section-header section-header--center">
          <span className="label">Ecosystem Mapping</span>
          <h2 className="headline-lg">
            Understand every dimension of talent.
          </h2>
          <p className="body-lg">
            A comprehensive, scientifically validated assessment platform that maps the entire workforce lifecycle.
          </p>
        </div>

        {/* Desktop Split Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 1fr',
            gap: '5rem',
            alignItems: 'center',
          }}
          className="ecosystem-split"
        >
          {/* Visual Showcase (Left) */}
          <div
            style={{
              position: 'relative',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-md)',
              border: '1px solid var(--border-light)',
              backgroundColor: '#ffffff',
            }}
          >
            <img
              src={assessmentEcosystem}
              alt="Cosmic IQ Assessment Ecosystem"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
              }}
            />
          </div>

          {/* Interactive Controller (Right) */}
          <div>
            {/* Interactive Nodes list */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.625rem',
                marginBottom: '2.5rem',
              }}
            >
              {nodes.map((node) => {
                const isActive = node.id === activeNode;
                return (
                  <button
                    key={node.id}
                    onClick={() => setActiveNode(node.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.625rem',
                      padding: '0.625rem 1.25rem',
                      borderRadius: '4px',
                      border: '1px solid',
                      borderColor: isActive ? 'var(--primary)' : 'var(--border-light)',
                      backgroundColor: isActive ? 'var(--primary)' : 'transparent',
                      color: isActive ? '#ffffff' : 'var(--text-muted)',
                      fontWeight: 600,
                      fontSize: '0.8rem',
                      letterSpacing: '0.03em',
                      cursor: 'pointer',
                      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    {node.icon}
                    {node.name}
                  </button>
                );
              })}
            </div>

            {/* Display Node Details with AnimatePresence */}
            <div
              style={{
                minHeight: '280px',
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: '8px',
                padding: '3rem',
                border: '1px solid var(--border-light)',
                position: 'relative',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <span
                    style={{
                      fontSize: '0.75rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: 'var(--primary)',
                      fontWeight: 600,
                      display: 'block',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {activeData.tagline}
                  </span>
                  
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.75rem',
                      fontWeight: 500,
                      color: 'var(--text-main)',
                      marginBottom: '1rem',
                    }}
                  >
                    {activeData.name} Lifecycle Integration
                  </h3>
                  
                  <p
                    style={{
                      fontSize: '0.95rem',
                      color: 'var(--text-muted)',
                      lineHeight: '1.6',
                      marginBottom: '2rem',
                    }}
                  >
                    {activeData.description}
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: '0.75rem',
                      borderTop: '1px solid var(--border-light)',
                      paddingTop: '1.5rem',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '2.25rem',
                        fontFamily: 'var(--font-serif)',
                        fontWeight: 600,
                        color: 'var(--primary)',
                      }}
                    >
                      {activeData.metric}
                    </span>
                    <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                      {activeData.metricLabel}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 991px) {
          .ecosystem-split {
            grid-template-columns: 1fr !important;
            gap: 4rem !important;
          }
        }
      `}</style>
    </section>
  );
}
