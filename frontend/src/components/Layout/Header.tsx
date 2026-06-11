import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile nav on path change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Platform', path: '/platform' },
    { name: 'Solutions', path: '/solutions' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F7F6F2]/80 backdrop-blur-md border-b border-[#4F7C82]/10 py-4 shadow-sm'
            : 'bg-transparent py-6'
        }`}
        style={{
          height: 'var(--nav-height)',
          display: 'flex',
          alignItems: 'center',
          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* Logo */}
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              fontFamily: 'var(--font-serif)',
              fontSize: '1.4rem',
              fontWeight: 600,
              color: 'var(--text-main)',
            }}
          >
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                backgroundColor: 'var(--primary)',
                color: 'white',
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: '20px', height: '20px' }}>
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
            </span>
            Cosmic IQ
          </Link>

          {/* Desktop Nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
            <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none', alignItems: 'center' }} className="desktop-nav">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    style={({ isActive }) => ({
                      position: 'relative',
                      fontSize: '0.925rem',
                      fontWeight: 500,
                      color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                      transition: 'color 0.2s ease',
                      padding: '0.5rem 0',
                    })}
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>

            <Link
              to="/login"
              style={{
                fontSize: '0.925rem',
                fontWeight: 500,
                color: 'var(--text-muted)',
                textDecoration: 'none',
                transition: 'color 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary)'}
              onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
            >
              Sign In
            </Link>

            <Link
              to="/contact"
              className="btn btn-primary"
              style={{
                padding: '0.625rem 1.25rem',
                fontSize: '0.875rem',
                borderRadius: '6px',
              }}
            >
              Request Demo
              <ArrowRight size={14} />
            </Link>

            {/* Hamburger button for mobile */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              style={{
                display: 'none',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-main)',
                padding: '0.25rem',
              }}
              className="mobile-menu-btn"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              top: 'var(--nav-height)',
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'var(--bg-canvas)',
              zIndex: 49,
              padding: '2rem 1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '2rem',
              borderTop: '1px solid var(--border-light)',
            }}
          >
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', listStyle: 'none' }}>
              {navLinks.map((link, idx) => (
                <motion.li
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={link.path}
                >
                  <NavLink
                    to={link.path}
                    style={({ isActive }) => ({
                      fontSize: '1.5rem',
                      fontWeight: 500,
                      color: isActive ? 'var(--primary)' : 'var(--text-main)',
                      display: 'block',
                      padding: '0.5rem 0',
                    })}
                  >
                    {link.name}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
            >
              <Link
                to="/login"
                className="btn"
                style={{ width: '100%', padding: '1rem', justifyContent: 'center', border: '1px solid var(--border-light)', backgroundColor: 'transparent', color: 'var(--text-main)', textAlign: 'center', display: 'flex', alignItems: 'center', borderRadius: '6px' }}
              >
                Sign In
              </Link>
              <Link
                to="/contact"
                className="btn btn-primary"
                style={{ width: '100%', padding: '1rem', justifyContent: 'center' }}
              >
                Request a Demo
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
          header .btn-primary {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
