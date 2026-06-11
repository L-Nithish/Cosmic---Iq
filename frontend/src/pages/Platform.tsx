import { Settings, Shield, Cpu, FileText, GitBranch, Terminal } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { Link } from 'react-router-dom';

export default function Platform() {
  const engines = [
    {
      icon: <Settings size={28} />,
      title: 'Assessment Engine',
      subtitle: 'Objective Capability Mapping',
      desc: 'Ditch standard resume-screening for scientific capacity mapping. Our adaptive assessment engine dynamically adjusts difficulty to evaluate true problem-solving agility, cognitive adaptability, and role competencies.',
      bullets: [
        'Over 450 validated skill modules built by organizational psychologists',
        'Anti-cheating security models using randomized question generation',
        'Candidate feedback loops offering career path guidance',
      ],
    },
    {
      icon: <Cpu size={28} />,
      title: 'Analytics Engine',
      subtitle: 'Correlation & Synthesis Layer',
      desc: 'Merge siloed systems to create a clean, queryable workforce database. Unify pre-hire capability mapping, performance evaluations, and business KPIs to see exactly which skills drive high quota completion.',
      bullets: [
        'Multi-platform database ingestion matching SCIM metadata',
        'Automated department-wide skill matrices updated in real time',
        'Custom report builders with dynamic filters',
      ],
    },
    {
      icon: <GitBranch size={28} />,
      title: 'Predictive Intelligence',
      subtitle: 'Foresight Optimization Models',
      desc: 'Move past backward-looking performance metrics. Cosmic IQ leverages classification ML algorithms to identify flight risk indicators, map succession pipelines, and evaluate internal mobility matches.',
      bullets: [
        'Early-stage attrition warning system (up to 6 months in advance)',
        'Individual career progression speed forecasting',
        'Succession suitability score calculations for crucial leadership roles',
      ],
    },
    {
      icon: <FileText size={28} />,
      title: 'Reporting & Governance',
      subtitle: 'Board-Ready Documentation',
      desc: 'Instantly download complete organizational intelligence sheets. Translate complex talent analytics into executive summaries, department comparisons, and compliance metrics.',
      bullets: [
        'Automated board deck builders generated in one click',
        'Diversity and wage-gap analysis dashboards',
        'Encrypted PDF distribution channels',
      ],
    },
  ];

  const integrations = [
    { name: 'Workday', cat: 'HRIS' },
    { name: 'BambooHR', cat: 'HRIS' },
    { name: 'SAP SuccessFactors', cat: 'HRIS' },
    { name: 'Greenhouse', cat: 'ATS' },
    { name: 'Lever', cat: 'ATS' },
    { name: 'Okta', cat: 'SSO' },
    { name: 'Slack', cat: 'Communication' },
    { name: 'Microsoft Teams', cat: 'Communication' },
  ];

  return (
    <PageTransition>
      {/* Hero Banner */}
      <section style={{ backgroundColor: 'var(--bg-canvas)', paddingTop: '6rem', paddingBottom: '4rem' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="label">System Deep Dive</span>
          <h1 className="headline-lg" style={{ maxWidth: '800px', margin: '0 auto 1.5rem auto' }}>
            The Architecture of <em>Workforce Intelligence</em>
          </h1>
          <p className="body-lg" style={{ maxWidth: '640px', margin: '0 auto' }}>
            A modular enterprise operating system built to measure competency, correlation performance, and forecast attrition.
          </p>
        </div>
      </section>

      {/* Core Engines Grid */}
      <section className="section" style={{ background: 'var(--bg-canvas)' }}>
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6rem' }}>
            {engines.map((engine, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '5rem',
                    alignItems: 'center',
                  }}
                  className="engine-row"
                >
                  {/* Text (Ordered based on even/odd in desktop) */}
                  <div style={{ order: isEven ? 1 : 2 }} className="engine-text-col">
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '56px',
                        height: '56px',
                        borderRadius: '10px',
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'var(--primary)',
                        marginBottom: '1.5rem',
                        border: '1px solid var(--border-light)',
                      }}
                    >
                      {engine.icon}
                    </div>

                    <span style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 650, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.25rem' }}>
                      {engine.subtitle}
                    </span>

                    <h2 style={{ fontSize: '2.25rem', fontFamily: 'var(--font-serif)', fontWeight: 500, color: 'var(--text-main)', marginBottom: '1.25rem' }}>
                      {engine.title}
                    </h2>

                    <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '2rem' }}>
                      {engine.desc}
                    </p>

                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {engine.bullets.map((b, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 500 }}>
                          <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--primary)', borderRadius: '50%', flexShrink: 0 }} />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Decorative Blueprint Visual */}
                  <div
                    style={{
                      order: isEven ? 2 : 1,
                      backgroundColor: 'var(--bg-secondary)',
                      borderRadius: '12px',
                      padding: '3rem',
                      border: '1px solid var(--border-light)',
                      minHeight: '320px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                    className="engine-visual-col"
                  >
                    {/* Simulated code schematic */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', opacity: 0.6, fontSize: '0.8rem', marginBottom: '1.5rem', fontFamily: 'monospace' }}>
                      <Terminal size={14} />
                      <span>cosmic-iq // blueprint_{engine.title.toLowerCase().replace(' ', '_')}</span>
                    </div>

                    <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-serif)', fontWeight: 500, color: 'var(--text-main)', marginBottom: '1rem' }}>
                      System Schema
                    </h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      <div>[INITIALIZE] &rarr; Load role_profile_mapping ({idx + 1}00% compliance)</div>
                      <div>[STREAM] &rarr; Fetch candidate signals from REST hooks</div>
                      <div>[COMPILE] &rarr; Run logic_correlation_matrix</div>
                      <div style={{ color: 'var(--primary)', fontWeight: 'bold' }}>[STATUS] &rarr; Active, operational</div>
                    </div>

                    {/* Subtle grid background */}
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundImage: 'radial-gradient(var(--border) 1px, transparent 1px)',
                        backgroundSize: '16px 16px',
                        opacity: 0.2,
                        pointerEvents: 'none',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Integration Ecosystem Section */}
      <section className="section section--alt">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1.2fr',
              gap: '5rem',
              alignItems: 'center',
            }}
            className="platform-integrations-split"
          >
            <div>
              <span className="label">Seamless Integration</span>
              <h2 className="headline-lg" style={{ marginBottom: '1.5rem' }}>
                Unify your existing HR stack.
              </h2>
              <p className="body-lg" style={{ marginBottom: '2rem' }}>
                Cosmic IQ functions as an intelligence layer on top of your existing HRIS, ATS, and chat applications. No complex migration required.
              </p>
              <Link to="/contact" className="btn btn-primary">
                View Integration API
              </Link>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1.25rem',
              }}
              className="integrations-grid"
            >
              {integrations.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid var(--border-light)',
                    borderRadius: '8px',
                    padding: '1.5rem',
                    textAlign: 'center',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--bg-secondary)',
                      color: 'var(--primary)',
                      marginBottom: '1rem',
                      fontWeight: 'bold',
                    }}
                  >
                    {item.name.charAt(0)}
                  </span>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.25rem' }}>{item.name}</h4>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.cat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Security Banner */}
      <section className="section">
        <div className="container">
          <div
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              padding: '4rem',
              display: 'grid',
              gridTemplateColumns: '1.2fr 1fr',
              gap: '4rem',
              alignItems: 'center',
            }}
            className="security-banner-grid"
          >
            <div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', color: 'var(--primary)', marginBottom: '1.25rem' }}>
                <Shield size={24} />
                <span style={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.8rem' }}>Enterprise Security</span>
              </div>
              <h3 style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', fontWeight: 500, color: 'var(--text-main)', marginBottom: '1.25rem' }}>
                Your data is protected. By design.
              </h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                Workforce data is highly sensitive. Cosmic IQ complies with SOC 2 Type II controls, CJIS, and GDPR standards, maintaining continuous encryption at rest and in transit.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', borderLeft: '1px solid var(--border-light)', paddingLeft: '3rem' }} className="security-banner-bullets">
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.25rem' }}>AES-256 Encryption</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>All personal data, metrics, and report materials are heavily encrypted.</p>
              </div>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.25rem' }}>Role-Based Access Control</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Granular access scopes to partition viewing authorization by role and level.</p>
              </div>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.25rem' }}>Zero-Bias Validations</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Annual third-party audit validation to ensure all cognitive models remain unbiased.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <style>{`
        @media (max-width: 900px) {
          .engine-row {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .engine-text-col {
            order: 1 !important;
          }
          .engine-visual-col {
            order: 2 !important;
            min-height: 260px !important;
          }
          .platform-integrations-split {
            grid-template-columns: 1fr !important;
            gap: 4rem !important;
          }
          .security-banner-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .security-banner-bullets {
            border-left: none !important;
            padding-left: 0 !important;
          }
        }
        @media (max-width: 600px) {
          .integrations-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </PageTransition>
  );
}
