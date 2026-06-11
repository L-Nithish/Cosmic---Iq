import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Lock, Cloud, Key } from 'lucide-react';

interface Industry {
  name: string;
  desc: string;
  metrics: string;
  metricLabel: string;
}

export default function Trust() {
  const [activeInd, setActiveInd] = useState<number>(0);

  const industries: Industry[] = [
    {
      name: 'Healthcare',
      desc: 'Optimize clinical staff retention and credential mapping. Balance patient-to-nurse ratios, predict burn-out, and maintain compliance standards across networks.',
      metrics: '34%',
      metricLabel: 'Nurse retention increase',
    },
    {
      name: 'Finance',
      desc: 'Assess risk tolerance, compliance adherence, and analytical capability. Build resilient investment teams and accelerate high-fidelity candidate sourcing.',
      metrics: '55%',
      metricLabel: 'Faster regulatory clearance',
    },
    {
      name: 'Information Technology',
      desc: 'Verify software engineering, cloud systems architecture, and engineering management capability. Map cross-functional dependencies and speed talent onboarding.',
      metrics: '-45%',
      metricLabel: 'Developer onboarding time',
    },
    {
      name: 'Education',
      desc: 'Assess teacher performance, manage academic leadership pipelines, and customize district-wide development strategies to support student outcomes.',
      metrics: '89%',
      metricLabel: 'Leadership pipeline confidence',
    },
    {
      name: 'Government',
      desc: 'Secure mission-critical capabilities with SOC 2, CJIS-aligned, and FedRAMP-ready environments. Build high-agency administrative and technical teams.',
      metrics: '100%',
      metricLabel: 'Fairness and equity audit score',
    },
  ];

  const securityCerts = [
    {
      icon: <ShieldCheck size={24} />,
      title: 'SOC 2 Type II Certified',
      desc: 'Regular third-party audits of security, confidentiality, and data availability pipelines.',
    },
    {
      icon: <Lock size={24} />,
      title: 'GDPR & CCPA Compliant',
      desc: 'Comprehensive data residency, anonymization, and right-to-be-forgotten controls built-in.',
    },
    {
      icon: <Cloud size={24} />,
      title: '99.99% Uptime Guarantee',
      desc: 'Redundant multiregional server arrays backed by formal Service Level Agreements (SLA).',
    },
    {
      icon: <Key size={24} />,
      title: 'SSO & SCIM Provisioning',
      desc: 'Integrate instantly with Okta, Azure AD, and standard identity providers.',
    },
  ];

  const clientLogos = ['Fortune 500', 'Deloitte', 'McKinsey', 'Accenture', 'PwC', 'KPMG'];

  return (
    <section className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header section-header--center">
          <span className="label">Adaptability & Security</span>
          <h2 className="headline-lg">
            Built for the world's most demanding enterprises.
          </h2>
          <p className="body-lg">
            Cosmic IQ aligns with complex compliance, global scaling, and industry regulations.
          </p>
        </div>

        {/* Part 1: Industry Adaptation Tabs */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: '4rem',
            marginBottom: '7rem',
            alignItems: 'center',
          }}
          className="trust-industries-split"
        >
          {/* Vertical Menu */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Target Sectors
            </h3>
            {industries.map((ind, idx) => (
              <button
                key={idx}
                onClick={() => setActiveInd(idx)}
                style={{
                  padding: '1rem 1.5rem',
                  borderRadius: '8px',
                  border: '1px solid',
                  borderColor: activeInd === idx ? 'var(--primary)' : 'transparent',
                  backgroundColor: activeInd === idx ? '#ffffff' : 'transparent',
                  color: activeInd === idx ? 'var(--primary)' : 'var(--text-muted)',
                  textAlign: 'left',
                  fontSize: '0.95rem',
                  fontWeight: 550,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {ind.name}
              </button>
            ))}
          </div>

          {/* Tab Description Container */}
          <div
            style={{
              padding: '3rem',
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: '12px',
              border: '1px solid var(--border-light)',
              minHeight: '220px',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeInd}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem', alignItems: 'center' }}
                className="industry-tab-content"
              >
                <div>
                  <h4 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-serif)', fontWeight: 500, color: 'var(--text-main)', marginBottom: '1rem' }}>
                    {industries[activeInd].name}
                  </h4>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                    {industries[activeInd].desc}
                  </p>
                </div>
                <div style={{ textAlign: 'center', borderLeft: '1px solid var(--border-light)', paddingLeft: '2rem' }} className="industry-tab-metric">
                  <span style={{ fontSize: '3rem', fontFamily: 'var(--font-serif)', fontWeight: 600, color: 'var(--primary)', display: 'block' }}>
                    {industries[activeInd].metrics}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>
                    {industries[activeInd].metricLabel}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Part 2: Security Checklist */}
        <div className="grid-4" style={{ marginBottom: '6rem' }}>
          {securityCerts.map((cert, idx) => (
            <div
              key={idx}
              style={{
                border: '1px solid var(--border-light)',
                borderRadius: '8px',
                padding: '2rem',
                backgroundColor: '#ffffff',
              }}
            >
              <div
                style={{
                  color: 'var(--primary)',
                  marginBottom: '1rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '44px',
                  height: '44px',
                  borderRadius: '6px',
                  backgroundColor: 'var(--bg-secondary)',
                }}
              >
                {cert.icon}
              </div>
              <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                {cert.title}
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                {cert.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Part 3: Client Logos */}
        <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '4rem', textAlign: 'center' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-muted)', display: 'block', marginBottom: '2.5rem' }}>
            Adopted by global consultancies and fortune 500 leaders
          </span>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '2.5rem',
              opacity: 0.6,
            }}
            className="client-logos-flex"
          >
            {clientLogos.map((logo, idx) => (
              <span
                key={idx}
                style={{
                  fontSize: '1.25rem',
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 600,
                  color: 'var(--text-main)',
                  letterSpacing: '0.02em',
                }}
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .trust-industries-split {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .industry-tab-content {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .industry-tab-metric {
            border-left: none !important;
            padding-left: 0 !important;
            text-align: left !important;
          }
        }
        @media (max-width: 600px) {
          .client-logos-flex {
            justify-content: center !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
}
