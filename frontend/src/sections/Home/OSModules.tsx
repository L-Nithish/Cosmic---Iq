import { motion } from 'framer-motion';

export default function OSModules() {
  const pillars = [
    {
      icon: '📊',
      name: 'Assess',
      tagline: 'Precision capability indexing',
      desc: 'Deploy adaptive testing batteries. Capture cognitive, role-specific, and behavioral profiles without candidate friction. Establish objective talent blueprints.',
    },
    {
      icon: '🔍',
      name: 'Analyze',
      tagline: 'Multi-system signal synthesis',
      desc: 'Unify assessments with performance appraisals and KPI metrics. Discover which specific skill proficiencies drive real organizational quota completion.',
    },
    {
      icon: '🔮',
      name: 'Predict',
      tagline: 'Foresight workforce mapping',
      desc: 'Utilize ML classification trees to trace retirement timelines, identify emerging team performance plateaus, and forecast regrettable attrition.',
    },
    {
      icon: '🚀',
      name: 'Improve',
      tagline: 'Automated talent development',
      desc: 'Trigger development paths directly in Slack or Teams. Assist managers with actionable, custom-tailored employee coaching recommendations.',
    },
  ];

  return (
    <section className="section section--alt">
      <div className="container">
        {/* Section Header */}
        <div className="section-header section-header--center">
          <span className="label">System Modules</span>
          <h2 className="headline-lg">
            One intelligence layer. Every workforce decision.
          </h2>
          <p className="body-lg">
            Cosmic IQ is the central nervous system for your enterprise talent strategy.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid-4">
          {pillars.map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid var(--border-light)',
                borderRadius: '10px',
                padding: '2.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                transition: 'all 0.3s ease',
              }}
              className="module-card"
            >
              <div
                style={{
                  fontSize: '2rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '52px',
                  height: '52px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border-light)',
                }}
              >
                {p.icon}
              </div>

              <div>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.25rem' }}>
                  {p.tagline}
                </span>
                <h3 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-serif)', fontWeight: 500, color: 'var(--text-main)' }}>
                  {p.name}
                </h3>
              </div>

              <p style={{ fontSize: '0.925rem', color: 'var(--text-muted)', lineHeight: '1.5', margin: 0 }}>
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        .module-card:hover {
          transform: translateY(-4px);
          border-color: var(--primary) !important;
          box-shadow: var(--shadow-md);
        }
      `}</style>
    </section>
  );
}
