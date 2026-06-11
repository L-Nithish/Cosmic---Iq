import { motion } from 'framer-motion';
import { AlertCircle, TrendingDown, HelpCircle, RefreshCw } from 'lucide-react';

export default function Problem() {
  const problems = [
    {
      title: 'Fragmented People Data',
      desc: 'Assessment results, performance reviews, engagement surveys, and operational metrics live in disconnected silos across dozens of legacy HR systems.',
      icon: <AlertCircle size={22} className="text-primary" />,
    },
    {
      title: 'Reactive, Not Predictive',
      desc: 'Organizations discover performance gaps and flight risks months after the damage is done. The cost of hindsight is measured in billions.',
      icon: <TrendingDown size={22} className="text-primary" />,
    },
    {
      title: 'No Single Source of Truth',
      desc: 'Executives make critical workforce adjustments without a unified intelligence layer — leading to unconscious bias and missed organizational growth.',
      icon: <HelpCircle size={22} className="text-primary" />,
    },
    {
      title: 'Outdated Assessment Models',
      desc: 'Legacy screening tests measure standard memory instead of potential. Modern teams need adaptive, role-specific cognitive mapping that scales.',
      icon: <RefreshCw size={22} className="text-primary" />,
    },
  ];  const chartData = [
    { label: 'Workforce decisions backed by concrete data', value: 23, color: 'var(--primary)' },
    { label: 'Enterprises utilizing predictive attrition modeling', value: 11, color: 'var(--accent)' },
    { label: 'HR leaders confident in talent placement quality', value: 34, color: 'var(--accent)' },
    { label: 'Employee attrition that is completely unforeseen', value: 78, color: '#A64B2A' },
  ];

  return (
    <section className="section section--alt">
      <div className="container">
        {/* Section Header */}
        <div className="section-header" style={{ maxWidth: '820px' }}>
          <span className="label">The Core Dilemma</span>
          <h2 className="headline-lg">
            Workforce decisions are still made on <em>intuition</em>.
          </h2>
          <p className="body-lg">
            Enterprises spend billions on acquisition and retention, yet lack the workforce intelligence infrastructure to truly map their talent capabilities.
          </p>
        </div>

        {/* Content Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 1fr',
            gap: '5rem',
            alignItems: 'center',
          }}
          className="problem-split"
        >
          {/* Data Visualizer Card */}
          <div
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid var(--border-light)',
              borderRadius: '8px',
              padding: '3rem',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-main)', marginBottom: '2rem' }}>
              The Cost of Talent Guesswork
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {chartData.map((data, idx) => (
                <div key={idx}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-main)' }}>
                    <span>{data.label}</span>
                    <span style={{ color: data.value > 50 ? '#A64B2A' : 'inherit' }}>{data.value}%</span>
                  </div>
                  
                  {/* Progress bar track */}
                  <div
                    style={{
                      height: '4px',
                      backgroundColor: 'var(--bg-canvas)',
                      borderRadius: '2px',
                      overflow: 'hidden',
                    }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${data.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
                      style={{
                        height: '100%',
                        backgroundColor: data.color,
                        borderRadius: '2px',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: '3rem',
                paddingTop: '2.5rem',
                borderTop: '1px solid var(--border-light)',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '2rem',
              }}
            >
              <div>
                <span style={{ fontSize: '2rem', fontWeight: 400, color: 'var(--accent)', display: 'block', fontFamily: 'var(--font-serif)', lineHeight: 1, marginBottom: '0.5rem' }}>$4.1T</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500, lineHeight: 1.4 }}>Global cost of employee disengagement annually</span>
              </div>
              <div>
                <span style={{ fontSize: '2rem', fontWeight: 400, color: 'var(--accent)', display: 'block', fontFamily: 'var(--font-serif)', lineHeight: 1, marginBottom: '0.5rem' }}>52%</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500, lineHeight: 1.4 }}>Average rate of regrettable annual employee turnover</span>
              </div>
            </div>
          </div>

          {/* Bullet Descriptions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {problems.map((prob, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                style={{ display: 'flex', gap: '1.25rem' }}
              >
                <div
                  style={{
                    flexShrink: 0,
                    width: '44px',
                    height: '44px',
                    borderRadius: '4px',
                    backgroundColor: 'var(--primary-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary)',
                  }}
                >
                  {prob.icon}
                </div>
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                    {prob.title}
                  </h4>
                  <p style={{ fontSize: '0.925rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                    {prob.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 991px) {
          .problem-split {
            grid-template-columns: 1fr !important;
            gap: 4rem !important;
          }
        }
      `}</style>
    </section>
  );
}
