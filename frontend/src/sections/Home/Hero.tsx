import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import MetricCounter from '../../components/MetricCounter';
import heroDashboard from '../../assets/hero-dashboard.png';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any } },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.96, y: 40 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as any } },
  };

  return (
    <section style={{ overflow: 'hidden', position: 'relative', background: 'var(--bg-canvas)' }}>
      {/* Background radial soft gradient */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: '1400px',
          height: '600px',
          background: 'radial-gradient(50% 50% at 50% 50%, rgba(79, 124, 130, 0.05) 0%, rgba(247, 246, 242, 0) 100%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: '5rem', paddingBottom: '3rem' }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '2rem' }}
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-light)',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: 500,
              color: 'var(--primary)',
            }}
          >
            <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--accent)', borderRadius: '50%', display: 'inline-block' }} />
            The Operating System for Workforce Intelligence
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="headline-xl"
            style={{ maxWidth: '1000px', marginTop: '0.5rem' }}
          >
            Workforce intelligence, <br />
            <em>redefined</em> for the enterprise
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="body-lg"
            style={{ maxWidth: '680px', color: 'var(--text-muted)' }}
          >
            Measure capabilities. Understand team trajectories. Predict attrition.
            An executive intelligence layer powered by organizational science.
          </motion.p>

          {/* Actions */}
          <motion.div
            variants={itemVariants}
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}
          >
            <Link to="/contact" className="btn btn-primary">
              Request Executive Demo
              <ArrowRight size={16} />
            </Link>
            <Link to="/platform" className="btn btn-secondary">
              Explore Platform
            </Link>
          </motion.div>
        </motion.div>

        {/* Product Visual Showcase */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          style={{
            marginTop: '6rem',
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'relative',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--border)',
              backgroundColor: '#ffffff',
              maxWidth: '1080px',
              width: '100%',
            }}
            className="hero-dashboard-wrapper"
          >
            {/* Header decoration of a premium desktop app */}
            <div
              style={{
                height: '40px',
                backgroundColor: 'var(--bg-secondary)',
                borderBottom: '1px solid var(--border-light)',
                display: 'flex',
                alignItems: 'center',
                padding: '0 1rem',
                gap: '0.375rem',
              }}
            >
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'rgba(30, 41, 59, 0.15)' }} />
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'rgba(30, 41, 59, 0.15)' }} />
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'rgba(30, 41, 59, 0.15)' }} />
              <div
                style={{
                  margin: '0 auto',
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 500,
                  opacity: 0.8,
                }}
              >
                cosmic-iq.com/dashboard/workforce-summary
              </div>
            </div>
            <img
              src={heroDashboard}
              alt="Cosmic IQ Workforce Intelligence Dashboard"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
              }}
            />
          </div>
        </motion.div>

        {/* Metric counters */}
        <div
          style={{
            marginTop: '7rem',
            paddingTop: '5rem',
            borderTop: '1px solid var(--border-light)',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2rem',
            textAlign: 'center',
          }}
          className="hero-metrics-grid"
        >
          <div>
            <div style={{ fontSize: 'clamp(2.5rem, 4.5vw, 3.5rem)', fontFamily: 'var(--font-serif)', color: 'var(--accent)', fontWeight: 400, marginBottom: '0.5rem' }}>
              <MetricCounter value={94} suffix="%" />
            </div>
            <div style={{ fontSize: '0.875rem', fontWeight: 550, color: 'var(--text-muted)', letterSpacing: '0.02em' }}>
              Prediction Accuracy
            </div>
          </div>
          <div>
            <div style={{ fontSize: 'clamp(2.5rem, 4.5vw, 3.5rem)', fontFamily: 'var(--font-serif)', color: 'var(--accent)', fontWeight: 400, marginBottom: '0.5rem' }}>
              <MetricCounter value={2.4} suffix="M+" decimals={1} />
            </div>
            <div style={{ fontSize: '0.875rem', fontWeight: 550, color: 'var(--text-muted)', letterSpacing: '0.02em' }}>
              Assessments Delivered
            </div>
          </div>
          <div>
            <div style={{ fontSize: 'clamp(2.5rem, 4.5vw, 3.5rem)', fontFamily: 'var(--font-serif)', color: 'var(--accent)', fontWeight: 400, marginBottom: '0.5rem' }}>
              <MetricCounter value={67} suffix="%" />
            </div>
            <div style={{ fontSize: '0.875rem', fontWeight: 550, color: 'var(--text-muted)', letterSpacing: '0.02em' }}>
              Faster Hiring Decisions
            </div>
          </div>
          <div>
            <div style={{ fontSize: 'clamp(2.5rem, 4.5vw, 3.5rem)', fontFamily: 'var(--font-serif)', color: 'var(--accent)', fontWeight: 400, marginBottom: '0.5rem' }}>
              <MetricCounter value={500} suffix="+" />
            </div>
            <div style={{ fontSize: '0.875rem', fontWeight: 550, color: 'var(--text-muted)', letterSpacing: '0.02em' }}>
              Enterprise Clients
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-metrics-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 2.5rem 1rem !important;
            margin-top: 4rem !important;
            padding-top: 3rem !important;
          }
        }
      `}</style>
    </section>
  );
}
