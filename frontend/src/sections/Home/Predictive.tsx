import { motion } from 'framer-motion';
import predictiveInsights from '../../assets/predictive-insights.png';

export default function Predictive() {
  const features = [
    {
      num: '01',
      title: 'Attrition & Flight Risk Forecasting',
      desc: 'Predict high-value employee exits up to 6 months in advance with 94% validated precision, surfacing underlying disengagement triggers before resignations hit.',
    },
    {
      num: '02',
      title: 'Performance Trajectory Modeling',
      desc: 'Trace individual and team capacity curves. Detect performance plateaus, velocity spikes, or capability decay based on continuous assessment signals.',
    },
    {
      num: '03',
      title: 'Succession & Mobility Intelligence',
      desc: 'Dynamically evaluate candidate suitability scores for open internal positions. Forecast candidate readiness timelines and map robust leadership backup networks.',
    },
    {
      num: '04',
      title: 'ROI Financial Scoring',
      desc: 'Correlate skill enhancement and workforce development programs directly with financial productivity, proving the exact dollar value of talent development.',
    },
  ];

  return (
    <section className="section section--alt" id="insights">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="label">Predictive Analytics</span>
          <h2 className="headline-lg">
            See what's coming before it arrives.
          </h2>
          <p className="body-lg">
            Machine learning models trained on millions of workforce data points, converting hindsight into foresight.
          </p>
        </div>

        {/* Content Split */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.2fr',
            gap: '5rem',
            alignItems: 'center',
          }}
          className="predictive-split"
        >
          {/* Features list (Left) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                style={{ display: 'flex', gap: '1.5rem' }}
              >
                <span
                  style={{
                    fontSize: '1.25rem',
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 600,
                    color: 'var(--primary)',
                    opacity: 0.7,
                    marginTop: '0.2rem',
                  }}
                >
                  {feature.num}
                </span>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                    {feature.title}
                  </h3>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Visual Showcase (Right) */}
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
              src={predictiveInsights}
              alt="Cosmic IQ Predictive Insights Dashboard"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
              }}
            />
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 991px) {
          .predictive-split {
            grid-template-columns: 1fr !important;
            gap: 4rem !important;
          }
          .predictive-split > div:first-child {
            order: 2;
          }
          .predictive-split > div:last-child {
            order: 1;
          }
        }
      `}</style>
    </section>
  );
}
