import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './components/Layout/DashboardLayout';

// Landing Pages
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Platform from './pages/Platform';
import Solutions from './pages/Solutions';
import About from './pages/About';
import Contact from './pages/Contact';

// Dashboard Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Assessments from './pages/Assessments';
import Insights from './pages/Insights';

// Landing Page Layout Wrapper
const LandingLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundColor: 'var(--bg-canvas)',
      }}
    >
      <Header />
      <main style={{ flex: '1 0 auto' }}>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Landing pages */}
          <Route path="/" element={<LandingLayout><Home /></LandingLayout>} />
          <Route path="/platform" element={<LandingLayout><Platform /></LandingLayout>} />
          <Route path="/solutions" element={<LandingLayout><Solutions /></LandingLayout>} />
          <Route path="/about" element={<LandingLayout><About /></LandingLayout>} />
          <Route path="/contact" element={<LandingLayout><Contact /></LandingLayout>} />

          {/* Authentication */}
          <Route path="/login" element={<Login />} />

          {/* Dashboard (Protected) */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardLayout>
                <Dashboard />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/employees" element={
            <ProtectedRoute allowedRoles={['ROLE_ADMIN', 'ROLE_MANAGER']}>
              <DashboardLayout>
                <Employees />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/assessments" element={
            <ProtectedRoute>
              <DashboardLayout>
                <Assessments />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/insights" element={
            <ProtectedRoute allowedRoles={['ROLE_ADMIN', 'ROLE_MANAGER']}>
              <DashboardLayout>
                <Insights />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
