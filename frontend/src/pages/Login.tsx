import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { BrainCircuit, Key, Mail, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickLogin = (roleEmail: string) => {
    setEmail(roleEmail);
    setPassword('Password123');
  };

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      backgroundColor: '#070C0D', // Cinematic dark background
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2.5rem',
      fontFamily: 'var(--font-sans)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background soft gradients */}
      <div style={{
        position: 'absolute',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(156, 122, 83, 0.08) 0%, rgba(30, 53, 56, 0.03) 60%, transparent 100%)',
        top: '-10%',
        left: '-10%',
        filter: 'blur(80px)',
        zIndex: 0
      }} />
      <div style={{
        position: 'absolute',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(30, 53, 56, 0.12) 0%, rgba(156, 122, 83, 0.02) 60%, transparent 100%)',
        bottom: '-10%',
        right: '-10%',
        filter: 'blur(80px)',
        zIndex: 0
      }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          width: '100%',
          maxWidth: '460px',
          background: 'rgba(15, 23, 25, 0.8)', // Glassmorphic card
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '16px',
          padding: '3rem 2.5rem',
          zIndex: 1,
          boxShadow: '0 30px 60px rgba(0, 0, 0, 0.4)'
        }}
      >
        {/* Logo and header */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{
            width: '54px',
            height: '54px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #9C7A53 0%, #1E3538 100%)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.25rem',
            border: '1px solid rgba(156, 122, 83, 0.4)'
          }}>
            <BrainCircuit size={28} color="#FFFFFF" />
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.75rem',
            fontWeight: 800,
            letterSpacing: '0.02em',
            color: '#FFFFFF',
            marginBottom: '0.5rem'
          }}>COSMIC IQ</h2>
          <p style={{ color: '#A0AEC0', fontSize: '0.9rem' }}>Workforce Intelligence Platform Login</p>
        </div>

        {/* Error Notification */}
        {error && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '1rem',
            backgroundColor: 'rgba(239, 68, 68, 0.08)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            borderRadius: '8px',
            color: '#F87171',
            fontSize: '0.85rem',
            marginBottom: '1.5rem'
          }}>
            <ShieldAlert size={18} />
            <span>{error}</span>
          </div>
        )}

        {/* Credentials Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#9C7A53', fontWeight: 600, marginBottom: '0.5rem' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} color="#4A5568" style={{ position: 'absolute', left: '16px', top: '16px' }} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                style={{
                  width: '100%',
                  padding: '0.95rem 1rem 0.95rem 2.75rem',
                  backgroundColor: 'rgba(10, 15, 16, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '8px',
                  color: '#FFFFFF',
                  fontSize: '0.9rem',
                  outline: 'none',
                  transition: 'all 0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#9C7A53'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)'}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#9C7A53', fontWeight: 600, marginBottom: '0.5rem' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <Key size={16} color="#4A5568" style={{ position: 'absolute', left: '16px', top: '16px' }} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  width: '100%',
                  padding: '0.95rem 1rem 0.95rem 2.75rem',
                  backgroundColor: 'rgba(10, 15, 16, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '8px',
                  color: '#FFFFFF',
                  fontSize: '0.9rem',
                  outline: 'none',
                  transition: 'all 0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#9C7A53'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)'}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              padding: '1rem',
              backgroundColor: '#9C7A53',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 650,
              fontSize: '0.95rem',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              transition: 'all 0.25s',
              marginTop: '0.5rem'
            }}
            onMouseOver={(e) => { if(!isSubmitting) e.currentTarget.style.backgroundColor = '#866743'; }}
            onMouseOut={(e) => { if(!isSubmitting) e.currentTarget.style.backgroundColor = '#9C7A53'; }}
          >
            {isSubmitting ? 'Verifying Identity...' : 'Sign In'}
          </button>
        </form>

        {/* Quick Testing Accounts */}
        <div style={{
          marginTop: '2.5rem',
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.05)'
        }}>
          <p style={{
            fontSize: '0.75rem',
            color: '#A0AEC0',
            fontWeight: 500,
            textAlign: 'center',
            marginBottom: '1rem',
            letterSpacing: '0.05em'
          }}>QUICK DEVELOPER LOGINS</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button
              onClick={() => handleQuickLogin('admin@cosmiciq.com')}
              style={{
                padding: '0.75rem',
                backgroundColor: 'rgba(30, 53, 56, 0.25)',
                border: '1px solid rgba(30, 53, 56, 0.5)',
                borderRadius: '6px',
                color: '#E2E8F0',
                fontSize: '0.8rem',
                fontWeight: 500,
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                justifyContent: 'space-between',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(30, 53, 56, 0.4)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(30, 53, 56, 0.25)'}
            >
              <span>CTO / Administrator</span>
              <span style={{ color: '#9C7A53' }}>admin@cosmiciq.com</span>
            </button>
            <button
              onClick={() => handleQuickLogin('manager@cosmiciq.com')}
              style={{
                padding: '0.75rem',
                backgroundColor: 'rgba(156, 122, 83, 0.08)',
                border: '1px solid rgba(156, 122, 83, 0.15)',
                borderRadius: '6px',
                color: '#E2E8F0',
                fontSize: '0.8rem',
                fontWeight: 500,
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                justifyContent: 'space-between',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(156, 122, 83, 0.15)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(156, 122, 83, 0.08)'}
            >
              <span>Engineering Manager</span>
              <span style={{ color: '#9C7A53' }}>manager@cosmiciq.com</span>
            </button>
            <button
              onClick={() => handleQuickLogin('john.doe@cosmiciq.com')}
              style={{
                padding: '0.75rem',
                backgroundColor: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.04)',
                borderRadius: '6px',
                color: '#E2E8F0',
                fontSize: '0.8rem',
                fontWeight: 500,
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                justifyContent: 'space-between',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.02)'}
            >
              <span>Software Engineer</span>
              <span style={{ color: '#9C7A53' }}>john.doe@cosmiciq.com</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
