import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  BrainCircuit, 
  LogOut, 
  User as UserIcon,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = React.useState(false);

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['ROLE_ADMIN', 'ROLE_MANAGER', 'ROLE_EMPLOYEE'] },
    { name: 'Employees', path: '/employees', icon: Users, roles: ['ROLE_ADMIN', 'ROLE_MANAGER'] },
    { name: 'Assessments', path: '/assessments', icon: BookOpen, roles: ['ROLE_ADMIN', 'ROLE_MANAGER', 'ROLE_EMPLOYEE'] },
    { name: 'AI Insights', path: '/insights', icon: BrainCircuit, roles: ['ROLE_ADMIN', 'ROLE_MANAGER'] },
  ];

  const filteredMenuItems = menuItems.filter(item => user && item.roles.includes(user.role));

  const roleBadge = (role?: string) => {
    switch (role) {
      case 'ROLE_ADMIN': return 'CTO / Admin';
      case 'ROLE_MANAGER': return 'Director / Manager';
      default: return 'Associate';
    }
  };

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      backgroundColor: '#0A0F11', // Cosmic Dark canvas
      color: '#E2E8F0',
      fontFamily: 'var(--font-sans)',
      overflowX: 'hidden'
    }}>
      {/* Desktop Sidebar */}
      <aside style={{
        width: '280px',
        backgroundColor: '#0F1719', // Glassy charcoal
        borderRight: '1px solid rgba(255, 255, 255, 0.05)',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        height: '100vh',
        zIndex: 10,
        transition: 'all 0.3s ease'
      }} className="hidden md:flex">
        {/* Branding header */}
        <div style={{
          padding: '2rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.03)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem'
        }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: 'linear-gradient(135deg, #9C7A53 0%, #1E3538 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <BrainCircuit size={18} color="#FFFFFF" />
          </div>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.25rem',
            fontWeight: 800,
            letterSpacing: '0.05em',
            background: 'linear-gradient(to right, #FFFFFF, #9C7A53)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>COSMIC IQ</span>
        </div>

        {/* Menu Navigation */}
        <nav style={{ flex: 1, padding: '2rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {filteredMenuItems.map((item) => {
            const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
            const Icon = item.icon;
            return (
              <Link key={item.name} to={item.path} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '0.85rem 1.25rem',
                borderRadius: '8px',
                color: isActive ? '#FFFFFF' : '#A0AEC0',
                backgroundColor: isActive ? 'rgba(156, 122, 83, 0.15)' : 'transparent',
                border: isActive ? '1px solid rgba(156, 122, 83, 0.3)' : '1px solid transparent',
                fontWeight: isActive ? 600 : 450,
                transition: 'all 0.2s ease'
              }}>
                <Icon size={18} color={isActive ? '#9C7A53' : '#A0AEC0'} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* User context footer */}
        <div style={{
          padding: '1.5rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.03)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          backgroundColor: '#090E0F'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: 'rgba(30, 53, 56, 0.5)',
              border: '1px solid rgba(156, 122, 83, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <UserIcon size={18} color="#9C7A53" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#FFFFFF', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                {user?.firstName} {user?.lastName}
              </span>
              <span style={{ fontSize: '0.75rem', color: '#9C7A53', fontWeight: 500 }}>
                {roleBadge(user?.role)}
              </span>
            </div>
          </div>

          <button onClick={logout} style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            padding: '0.75rem',
            backgroundColor: 'rgba(239, 68, 68, 0.08)',
            border: '1px solid rgba(239, 68, 68, 0.15)',
            borderRadius: '6px',
            color: '#F87171',
            cursor: 'pointer',
            fontSize: '0.85rem',
            fontWeight: 500,
            transition: 'all 0.2s'
          }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.15)'}
             onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.08)'}>
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <div style={{
        flex: 1,
        marginLeft: '280px',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        width: 'calc(100% - 280px)'
      }} className="main-content-area">
        
        {/* Mobile Header */}
        <header style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1.25rem 2rem',
          backgroundColor: '#0F1719',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
          position: 'sticky',
          top: 0,
          zIndex: 5
        }} className="flex md:hidden">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BrainCircuit size={20} color="#9C7A53" />
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', letterSpacing: '0.05em' }}>COSMIC IQ</span>
          </div>
          <button onClick={() => setIsMobileOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#E2E8F0' }}>
            <Menu size={24} />
          </button>
        </header>

        {/* Dynamic Route Render Page */}
        <main style={{ flex: 1, padding: '3rem 2.5rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        </main>
      </div>

      {/* Mobile Sidebar Navigation Drawer Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: '#000000',
                zIndex: 20
              }}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                bottom: 0,
                width: '300px',
                backgroundColor: '#0F1719',
                zIndex: 30,
                padding: '2rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '2rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.2rem', letterSpacing: '0.05em' }}>COSMIC IQ</span>
                <button onClick={() => setIsMobileOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#E2E8F0' }}>
                  <X size={24} />
                </button>
              </div>

              <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1 }}>
                {filteredMenuItems.map((item) => {
                  const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
                  const Icon = item.icon;
                  return (
                    <Link key={item.name} to={item.path} onClick={() => setIsMobileOpen(false)} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '0.85rem 1.25rem',
                      borderRadius: '8px',
                      color: isActive ? '#FFFFFF' : '#A0AEC0',
                      backgroundColor: isActive ? 'rgba(156, 122, 83, 0.15)' : 'transparent',
                      border: isActive ? '1px solid rgba(156, 122, 83, 0.3)' : '1px solid transparent',
                      fontWeight: isActive ? 600 : 450,
                    }}>
                      <Icon size={18} color={isActive ? '#9C7A53' : '#A0AEC0'} />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'rgba(30, 53, 56, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <UserIcon size={18} color="#9C7A53" />
                  </div>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{user?.firstName} {user?.lastName}</p>
                    <p style={{ fontSize: '0.75rem', color: '#9C7A53' }}>{roleBadge(user?.role)}</p>
                  </div>
                </div>
                <button onClick={() => { setIsMobileOpen(false); logout(); }} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem',
                  backgroundColor: 'rgba(239, 68, 68, 0.08)',
                  border: '1px solid rgba(239, 68, 68, 0.15)',
                  borderRadius: '6px',
                  color: '#F87171',
                  cursor: 'pointer'
                }}>
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* CSS Utility for Responsive Sidebar layout */}
      <style>{`
        @media (max-width: 767px) {
          aside.hidden { display: none !important; }
          .main-content-area { margin-left: 0 !important; width: 100% !important; }
        }
        @media (min-width: 768px) {
          .flex.md\\:flex { display: flex !important; }
          .flex.md\\:hidden { display: none !important; }
        }
      `}</style>
    </div>
  );
};

export default DashboardLayout;
