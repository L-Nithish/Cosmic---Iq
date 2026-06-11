import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HomeCTA() {
  return (
    <section className="section" style={{ background: 'var(--bg-canvas)', paddingBottom: '10rem' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            backgroundColor: 'var(--primary)',
            borderRadius: '16px',
            padding: '5rem 3rem',
            textAlign: 'center',
            color: '#ffffff',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          {/* Subtle background radial accent */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '100%',
              maxWidth: '800px',
              height: '800px',
              background: 'radial-gradient(50% 50% at 50% 50%, rgba(217, 164, 65, 0.15) 0%, rgba(79, 124, 130, 0) 100%)',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />

          <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
            <span
              style={{
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                fontWeight: 600,
                color: 'var(--accent)',
              }}
            >
              Get Started
            </span>

            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                fontWeight: 500,
                maxWidth: '680px',
                lineHeight: 1.2,
              }}
            >
              The future of workforce intelligence starts here.
            </h2>

            <p
              style={{
                fontSize: 'clamp(1rem, 1.1vw, 1.15rem)',
                color: 'rgba(255, 255, 255, 0.8)',
                maxWidth: '540px',
                lineHeight: 1.6,
                marginBottom: '1.5rem',
              }}
            >
              Join the enterprises already transforming how they measure capability, predict employee trajectories, and accelerate internal mobility.
            </p>

            <Link
              to="/contact"
              className="btn btn-accent"
              style={{
                padding: '1rem 2.5rem',
                fontSize: '0.95rem',
                borderRadius: '6px',
              }}
            >
              Request a Demo
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
