import { Target, Eye } from 'lucide-react';
import PageTransition from '../components/PageTransition';

interface RoadmapItem {
  quarter: string;
  title: string;
  desc: string;
  status: 'released' | 'upcoming' | 'planned';
}

export default function About() {
  const roadmap: RoadmapItem[] = [
    {
      quarter: 'Q3 2026',
      title: 'Cosmic Copilot AI v1.0',
      desc: 'Deploy natural language querying for department skill gaps and manager recommendations directly via Slack and Microsoft Teams integrations.',
      status: 'released',
    },
    {
      quarter: 'Q4 2026',
      title: 'Multi-lingual Adaptive Engine',
      desc: 'Release localized, culturally validated cognitive assessments in 14 languages, expanding testing capability across global distributed teams.',
      status: 'upcoming',
    },
    {
      quarter: 'Q1 2027',
      title: 'VR Cognitive Vetting',
      desc: 'Introduce virtual-reality situational judgment modules simulating high-stress executive and tactical emergency operations.',
      status: 'planned',
    },
    {
      quarter: 'Q2 2027',
      title: 'Neural Network Attrition Forecasting',
      desc: 'Incorporate deep-learning neural network modeling, processing multi-platform indicators to push prediction intervals from 6 months out to 12 months.',
      status: 'planned',
    },
  ];

  return (
    <PageTransition>
      {/* Editorial Hero Banner */}
      <section style={{ backgroundColor: 'var(--bg-canvas)', paddingTop: '6rem', paddingBottom: '4rem' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="label">Our Foundation</span>
          <h1 className="headline-lg" style={{ maxWidth: '800px', margin: '0 auto 1.5rem auto' }}>
            We engineer the science of <em>human potential</em>
          </h1>
          <p className="body-lg" style={{ maxWidth: '640px', margin: '0 auto' }}>
            Cosmic IQ is built by organizational psychologists, data scientists, and security engineers dedicated to unlocking human capability.
          </p>
        </div>
      </section>

      {/* Vision & Mission Split */}
      <section className="section" style={{ background: 'var(--bg-canvas)' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '5rem', alignItems: 'center' }}>
            {/* Mission */}
            <div
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid var(--border-light)',
                borderRadius: '12px',
                padding: '4rem 3rem',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div
                style={{
                  color: 'var(--primary)',
                  marginBottom: '1.5rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '48px',
                  height: '48px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-secondary)',
                }}
              >
                <Target size={22} />
              </div>
              <h3 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-serif)', fontWeight: 500, color: 'var(--text-main)', marginBottom: '1rem' }}>
                Our Mission
              </h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                To transform how humanity measures, structures, and deploys potential. We replace intuition-based talent placement with objective, scientifically-backed, and unbiased workforce intelligence, ensuring every individual matches their optimal career path.
              </p>
            </div>

            {/* Vision */}
            <div
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid var(--border-light)',
                borderRadius: '12px',
                padding: '4rem 3rem',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div
                style={{
                  color: 'var(--primary)',
                  marginBottom: '1.5rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '48px',
                  height: '48px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-secondary)',
                }}
              >
                <Eye size={22} />
              </div>
              <h3 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-serif)', fontWeight: 500, color: 'var(--text-main)', marginBottom: '1rem' }}>
                Our Vision
              </h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                To construct the central nervous system for organizational growth, mapping global workforce capabilities to accelerate human development. We believe when people work in alignment with their cognitive agility and core values, retention and productivity follow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Science & Research Section */}
      <section className="section section--alt">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.2fr 1fr',
              gap: '5rem',
              alignItems: 'center',
            }}
            className="about-science-split"
          >
            <div>
              <span className="label">Scientific Validation</span>
              <h2 className="headline-lg" style={{ marginBottom: '1.5rem' }}>
                Grounded in industrial-organizational psychology.
              </h2>
              <p className="body-lg" style={{ marginBottom: '2rem' }}>
                Our assessment modules are not standard questionnaires. They are developed alongside senior academic researchers and validation councils to test multi-dimensional cognitive flexibility, role problem-solving speeds, and team dynamics.
              </p>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.5rem' }}>Psychological Baseline</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>Grounded in validated Situational Judgment Test (SJT) methodologies.</p>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.5rem' }}>Continuous Alignment</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>All metrics undergo recurring audit pipelines to detect and eliminate systemic bias.</p>
                </div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid var(--border-light)',
                borderRadius: '12px',
                padding: '3rem',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-sans)', fontWeight: 600, color: 'var(--text-main)', marginBottom: '1.5rem' }}>
                Methodology Parameters
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem', color: 'var(--text-muted)' }}>
                    <span>Cognitive Adaptability Index</span>
                    <span>99.2% Reliability</span>
                  </div>
                  <div style={{ height: '6px', backgroundColor: 'var(--bg-secondary)', borderRadius: '3px' }}>
                    <div style={{ width: '99%', height: '100%', backgroundColor: 'var(--primary)', borderRadius: '3px' }} />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem', color: 'var(--text-muted)' }}>
                    <span>Situational Accuracy Correlation</span>
                    <span>84% Validity</span>
                  </div>
                  <div style={{ height: '6px', backgroundColor: 'var(--bg-secondary)', borderRadius: '3px' }}>
                    <div style={{ width: '84%', height: '100%', backgroundColor: 'var(--primary)', borderRadius: '3px' }} />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem', color: 'var(--text-muted)' }}>
                    <span>Zero-Bias Demographic Neutrality</span>
                    <span>100% Score</span>
                  </div>
                  <div style={{ height: '6px', backgroundColor: 'var(--bg-secondary)', borderRadius: '3px' }}>
                    <div style={{ width: '100%', height: '100%', backgroundColor: 'var(--accent)', borderRadius: '3px' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section className="section" id="roadmap">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="label">Product Direction</span>
            <h2 className="headline-lg">
              Roadmap to workforce automation.
            </h2>
            <p className="body-lg">
              Trace our release trajectory as we introduce next-generation neural networking metrics.
            </p>
          </div>

          {/* Chronological Timeline */}
          <div
            style={{
              position: 'relative',
              maxWidth: '800px',
              margin: '0 auto',
              padding: '2rem 0',
            }}
            className="about-roadmap-timeline"
          >
            {/* Central Line */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '2px',
                backgroundColor: 'var(--border)',
              }}
              className="timeline-bar"
            />

            {roadmap.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    justifyContent: isLeft ? 'flex-end' : 'flex-start',
                    paddingLeft: isLeft ? 0 : '3rem',
                    paddingRight: isLeft ? '3rem' : 0,
                    marginBottom: '4rem',
                    position: 'relative',
                    width: '50%',
                    marginLeft: isLeft ? 0 : '50%',
                  }}
                  className="timeline-item"
                >
                  {/* Circle dot in middle line */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '1.25rem',
                      left: isLeft ? 'auto' : '-7px',
                      right: isLeft ? '-7px' : 'auto',
                      width: '14px',
                      height: '14px',
                      borderRadius: '50%',
                      backgroundColor: item.status === 'released' ? 'var(--primary)' : item.status === 'upcoming' ? 'var(--accent)' : '#ffffff',
                      border: '2px solid var(--primary)',
                      zIndex: 2,
                    }}
                    className="timeline-dot"
                  />

                  {/* Card content */}
                  <div
                    style={{
                      backgroundColor: '#ffffff',
                      border: '1px solid var(--border-light)',
                      borderRadius: '10px',
                      padding: '2rem',
                      boxShadow: 'var(--shadow-sm)',
                      width: '100%',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: 650, color: 'var(--primary)' }}>{item.quarter}</span>
                      <span
                        style={{
                          fontSize: '0.7rem',
                          textTransform: 'uppercase',
                          fontWeight: 'bold',
                          padding: '0.2rem 0.5rem',
                          borderRadius: '20px',
                          backgroundColor: item.status === 'released' ? 'rgba(79,124,130,0.1)' : item.status === 'upcoming' ? 'rgba(217,164,65,0.1)' : 'var(--bg-secondary)',
                          color: item.status === 'released' ? 'var(--primary)' : item.status === 'upcoming' ? 'var(--accent)' : 'var(--text-muted)',
                        }}
                      >
                        {item.status}
                      </span>
                    </div>

                    <h4 style={{ fontSize: '1.15rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.5rem' }}>{item.title}</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <style>{`
        @media (max-width: 900px) {
          .about-science-split {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
        @media (max-width: 768px) {
          .timeline-bar {
            left: 20px !important;
            transform: none !important;
          }
          .timeline-item {
            width: 100% !important;
            margin-left: 0 !important;
            padding-left: 45px !important;
            padding-right: 0 !important;
            justify-content: flex-start !important;
          }
          .timeline-dot {
            left: 13px !important;
            right: auto !important;
          }
        }
      `}</style>
    </PageTransition>
  );
}
