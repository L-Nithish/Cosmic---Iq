import type { ReactNode } from 'react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Users, Award, Landmark, GraduationCap, ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { Link } from 'react-router-dom';

interface SolutionTab {
  id: string;
  name: string;
  icon: ReactNode;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  features: string[];
}

export default function Solutions() {
  const [activeTab, setActiveTab] = useState('enterprise');

  const solutions: SolutionTab[] = [
    {
      id: 'enterprise',
      name: 'Enterprises',
      icon: <Award size={20} />,
      title: 'Workforce Intelligence at Scale',
      description: 'Align thousands of roles, unify fragmented people systems, and deploy scientifically validated skill metrics. Help executives plan workforce adjustments with predictive attrition modeling and global capability indexes.',
      metric: '30%+',
      metricLabel: 'Reduction in regrettable attrition',
      features: [
        'Custom enterprise-wide skill baseline frameworks',
        'SAML Single Sign-On & SCIM automation API',
        'Board-ready organizational intelligence dashboards',
        'Global support with 99.99% service level SLA',
      ],
    },
    {
      id: 'teams',
      name: 'Teams & Managers',
      icon: <Users size={20} />,
      title: 'Empower Managers with Context',
      description: 'Stop guessing about team performance. Track skill distribution in real-time, detect individual burnout plateaus early, and receive actionable manager recommendations inside your current chat tools.',
      metric: '88%',
      metricLabel: 'Manager placement satisfaction score',
      features: [
        'Team skill mapping and correlation charts',
        'Early burnout warning alerts & flight signals',
        'Custom micro-coaching modules for managers',
        'Internal candidate mobility suitability scoring',
      ],
    },
    {
      id: 'individuals',
      name: 'Individuals',
      icon: <ShieldAlert size={20} />, // representing individual assessment
      title: 'Discover Your Skill Trajectory',
      description: 'Take objective cognitive and values alignment assessments. Access clear personal development paths that trace skill enhancements and map suitability for internal promotions.',
      metric: '94%',
      metricLabel: 'Individual positive feedback score',
      features: [
        'Personal capability scorecards and cognitive benchmarks',
        'Autonomously tailored learning recommendations',
        'Clear internal mobility match matching',
        'Secure dashboard to track personal credentials',
      ],
    },
    {
      id: 'government',
      name: 'Government',
      icon: <Landmark size={20} />,
      title: 'Equity-Validated Workforce Vetting',
      description: 'Secure critical mission roles in highly secure environments. cosmic IQ provides zero-bias candidate evaluations, FedRAMP-ready database support, and strict data residency compliance.',
      metric: '100%',
      metricLabel: 'CJIS-aligned zero-bias score',
      features: [
        'Audited zero-bias psychological assessment methods',
        'Strict FedRAMP-aligned data storage configuration',
        'SCIM provisioning with government IAM security',
        'Automated federal compliance mapping sheets',
      ],
    },
    {
      id: 'education',
      name: 'Higher Education',
      icon: <GraduationCap size={20} />,
      title: 'Map Student Capability Matrix',
      description: 'Evaluate student technical competency and soft skill baselines to optimize curriculum design, track classroom employment readiness, and match students directly with hiring corporate sponsors.',
      metric: '67%',
      metricLabel: 'Increase in graduate corporate placement',
      features: [
        'Classroom-wide skills mapping and competency charts',
        'Direct recruiter-matching pipeline connections',
        'Scientific career direction suitability metrics',
        'Institutional analytics reporting sheets',
      ],
    },
  ];

  const currentData = solutions.find((s) => s.id === activeTab) || solutions[0];

  return (
    <PageTransition>
      {/* Hero */}
      <section style={{ backgroundColor: 'var(--bg-canvas)', paddingTop: '6rem', paddingBottom: '3rem' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="label">Custom Configurations</span>
          <h1 className="headline-lg" style={{ maxWidth: '800px', margin: '0 auto 1.5rem auto' }}>
            Workforce Intelligence, <em>tailored to your scale</em>
          </h1>
          <p className="body-lg" style={{ maxWidth: '640px', margin: '0 auto' }}>
            Cosmic IQ aligns with different institutional models to provide custom data pipelines, analytics, and compliance.
          </p>
        </div>
      </section>

      {/* Solutions Console */}
      <section className="section" style={{ background: 'var(--bg-canvas)' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 2fr',
              gap: '4rem',
              alignItems: 'flex-start',
            }}
            className="solutions-layout"
          >
            {/* Left Nav */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem', display: 'block' }}>
                Select Configuration
              </span>
              {solutions.map((sol) => (
                <button
                  key={sol.id}
                  onClick={() => setActiveTab(sol.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '1.25rem',
                    borderRadius: '8px',
                    border: '1px solid',
                    borderColor: activeTab === sol.id ? 'var(--primary)' : 'transparent',
                    backgroundColor: activeTab === sol.id ? '#ffffff' : 'transparent',
                    color: activeTab === sol.id ? 'var(--primary)' : 'var(--text-muted)',
                    textAlign: 'left',
                    fontSize: '1rem',
                    fontWeight: 550,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  className="solutions-nav-btn"
                >
                  <span style={{ opacity: activeTab === sol.id ? 1 : 0.6 }}>{sol.icon}</span>
                  {sol.name}
                </button>
              ))}
            </div>

            {/* Right Display Card */}
            <div
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                padding: '4rem',
                boxShadow: 'var(--shadow-md)',
                minHeight: '480px',
              }}
              className="solutions-card-wrapper"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '4rem', marginBottom: '3rem' }} className="solution-card-split">
                    <div>
                      <h3 style={{ fontSize: '2.25rem', fontFamily: 'var(--font-serif)', fontWeight: 550, color: 'var(--text-main)', marginBottom: '1.25rem' }}>
                        {currentData.title}
                      </h3>
                      <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: '1.6', margin: 0 }}>
                        {currentData.description}
                      </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', borderLeft: '1px solid var(--border-light)', paddingLeft: '2.5rem' }} className="solution-card-metric">
                      <span style={{ fontSize: '3rem', fontFamily: 'var(--font-serif)', fontWeight: 600, color: 'var(--primary)', lineHeight: 1 }}>
                        {currentData.metric}
                      </span>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem', lineHeight: '1.4' }}>
                        {currentData.metricLabel}
                      </span>
                    </div>
                  </div>

                  {/* Features List */}
                  <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '2.5rem' }}>
                    <h4 style={{ fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                      Key Capabilities Included
                    </h4>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="solutions-bullets-grid">
                      {currentData.features.map((feat, idx) => (
                        <div key={idx} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                          <span
                            style={{
                              width: '6px',
                              height: '6px',
                              backgroundColor: 'var(--accent)',
                              borderRadius: '50%',
                              marginTop: '0.5rem',
                              flexShrink: 0,
                            }}
                          />
                          <span style={{ fontSize: '0.925rem', fontWeight: 500, color: 'var(--text-main)' }}>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="section" style={{ background: 'var(--bg-canvas)', paddingBottom: '8rem' }}>
        <div className="container">
          <div
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-light)',
              borderRadius: '12px',
              padding: '4rem',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.5rem',
            }}
          >
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 500, color: 'var(--text-main)' }}>
              Looking for a custom integration schema?
            </h2>
            <p className="body-md" style={{ maxWidth: '540px' }}>
              Speak with a workforce intelligence architect. We can construct custom rest endpoints and role mappings matching your organization blueprint.
            </p>
            <Link to="/contact" className="btn btn-primary">
              Contact Sales Architect
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <style>{`
        @media (max-width: 900px) {
          .solutions-layout {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .solution-card-split {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .solution-card-metric {
            border-left: none !important;
            padding-left: 0 !important;
          }
        }
        @media (max-width: 600px) {
          .solutions-bullets-grid {
            grid-template-columns: 1fr !important;
          }
          .solutions-card-wrapper {
            padding: 2.5rem !important;
          }
        }
      `}</style>
    </PageTransition>
  );
}
