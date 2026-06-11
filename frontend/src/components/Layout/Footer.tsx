import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: '#ffffff',
        borderTop: '1px solid var(--border-light)',
        padding: '5rem 0 3rem 0',
        color: 'var(--text-main)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr repeat(3, 1fr)',
            gap: '4rem',
            marginBottom: '4rem',
          }}
          className="footer-grid"
        >
          {/* Brand Col */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '320px' }}>
            <Link
              to="/"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                fontFamily: 'var(--font-serif)',
                fontSize: '1.4rem',
                fontWeight: 600,
              }}
            >
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '32px',
                  height: '32px',
                  borderRadius: '6px',
                  backgroundColor: 'var(--primary)',
                  color: 'white',
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: '18px', height: '18px' }}>
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                </svg>
              </span>
              Cosmic IQ
            </Link>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.5' }}>
              The Operating System for Workforce Intelligence. Enabling organizations to measure, understand, predict, and optimize human potential.
            </p>
          </div>

          {/* Column 1 */}
          <div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.25rem', color: 'var(--text-main)' }}>Platform</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.875rem', fontSize: '0.9rem' }}>
              <li><Link to="/platform" style={{ color: 'var(--text-muted)' }} className="footer-link">Assessment Engine</Link></li>
              <li><Link to="/platform" style={{ color: 'var(--text-muted)' }} className="footer-link">Analytics Engine</Link></li>
              <li><Link to="/platform" style={{ color: 'var(--text-muted)' }} className="footer-link">Predictive Models</Link></li>
              <li><Link to="/platform" style={{ color: 'var(--text-muted)' }} className="footer-link">Control Center</Link></li>
              <li><Link to="/platform" style={{ color: 'var(--text-muted)' }} className="footer-link">Integrations</Link></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.25rem', color: 'var(--text-main)' }}>Solutions</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.875rem', fontSize: '0.9rem' }}>
              <li><Link to="/solutions" style={{ color: 'var(--text-muted)' }} className="footer-link">Enterprises</Link></li>
              <li><Link to="/solutions" style={{ color: 'var(--text-muted)' }} className="footer-link">Government</Link></li>
              <li><Link to="/solutions" style={{ color: 'var(--text-muted)' }} className="footer-link">Higher Education</Link></li>
              <li><Link to="/solutions" style={{ color: 'var(--text-muted)' }} className="footer-link">Teams & Managers</Link></li>
              <li><Link to="/solutions" style={{ color: 'var(--text-muted)' }} className="footer-link">Individuals</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.25rem', color: 'var(--text-main)' }}>Company</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.875rem', fontSize: '0.9rem' }}>
              <li><Link to="/about" style={{ color: 'var(--text-muted)' }} className="footer-link">Vision & Mission</Link></li>
              <li><Link to="/about" style={{ color: 'var(--text-muted)' }} className="footer-link">Research & Science</Link></li>
              <li><Link to="/about" style={{ color: 'var(--text-muted)' }} className="footer-link">Technology Stack</Link></li>
              <li><Link to="/about" style={{ color: 'var(--text-muted)' }} className="footer-link">Product Roadmap</Link></li>
              <li><Link to="/contact" style={{ color: 'var(--text-muted)' }} className="footer-link">Contact Sales</Link></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div
          style={{
            borderTop: '1px solid var(--border-light)',
            paddingTop: '2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.875rem',
            color: 'var(--text-muted)',
          }}
          className="footer-bottom"
        >
          <span>&copy; {currentYear} Cosmic IQ. All rights reserved.</span>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <a href="#" className="footer-link">Security Overview</a>
            <a href="#" className="footer-link">Privacy Policy</a>
            <a href="#" className="footer-link">Terms of Service</a>
          </div>
        </div>
      </div>

      <style>{`
        .footer-link:hover {
          color: var(--primary) !important;
        }
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 3rem !important;
          }
        }
        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .footer-bottom {
            flex-direction: column;
            gap: 1.5rem;
            align-items: flex-start !important;
          }
        }
      `}</style>
    </footer>
  );
}
