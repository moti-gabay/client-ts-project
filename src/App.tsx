import React from 'react';
import { Navigate, Route, Routes, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import LoginPage from './pages/LoginPage';
import AgentDashboard from './pages/AgentDashboard';
import NewReportPage from './pages/NewReportPage';
import CsvUploadPage from './pages/CsvUploadPage';
import MyReportsPage from './pages/MyReportsPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsersPage from './pages/AdminUsersPage';
import AdminReportsPage from './pages/AdminReportsPage';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  return (
    <div className="app-root">
      <header className="app-header">
        <div className="header-left">
          <h1>מערכת דיווח לסוכנים</h1>
        </div>
        <div className="header-right">
          {user ? (
            <>
              <span>
                {user.fullName} ({user.role})
              </span>
              <button onClick={logout} className="btn-secondary">
                יציאה
              </button>
            </>
          ) : (
            <span>לא מחובר</span>
          )}
        </div>
      </header>
      <nav className="app-nav">
        {user ? (
          <>
            {user.role === 'agent' && (
              <>
                <Link to="/agent">דשבורד סוכן</Link>
                <Link to="/agent/new-report">דיווח חדש</Link>
                <Link to="/agent/csv-upload">העלאת CSV</Link>
                <Link to="/agent/reports">הדיווחים שלי</Link>
              </>
            )}
            {user.role === 'admin' && (
              <>
                <Link to="/admin">דשבורד מנהל</Link>
                <Link to="/admin/users">ניהול משתמשים</Link>
                <Link to="/admin/reports">כל הדיווחים</Link>
              </>
            )}
          </>
        ) : (
          <Link to="/login">התחברות</Link>
        )}
      </nav>
      <main className="app-main">{children}</main>
    </div>
  );
};

const ProtectedRoute: React.FC<{ children: React.ReactNode; roles?: ('admin' | 'agent')[] }> = ({
  children,
  roles
}) => {
  const { user, loading } = useAuth();
  if (loading) return <div>טוען...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

const AppRoutes: React.FC = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route
      path="/agent"
      element={
        <ProtectedRoute roles={['agent']}>
          <AgentDashboard />
        </ProtectedRoute>
      }
    />
    <Route
      path="/agent/new-report"
      element={
        <ProtectedRoute roles={['agent']}>
          <NewReportPage />
        </ProtectedRoute>
      }
    />
    <Route
      path="/agent/csv-upload"
      element={
        <ProtectedRoute roles={['agent']}>
          <CsvUploadPage />
        </ProtectedRoute>
      }
    />
    <Route
      path="/agent/reports"
      element={
        <ProtectedRoute roles={['agent']}>
          <MyReportsPage />
        </ProtectedRoute>
      }
    />
    <Route
      path="/admin"
      element={
        <ProtectedRoute roles={['admin']}>
          <AdminDashboard />
        </ProtectedRoute>
      }
    />
    <Route
      path="/admin/users"
      element={
        <ProtectedRoute roles={['admin']}>
          <AdminUsersPage />
        </ProtectedRoute>
      }
    />
    <Route
      path="/admin/reports"
      element={
        <ProtectedRoute roles={['admin']}>
          <AdminReportsPage />
        </ProtectedRoute>
      }
    />
    <Route path="*" element={<Navigate to="/login" replace />} />
  </Routes>
);

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Layout>
        <AppRoutes />
      </Layout>
    </AuthProvider>
  );
};

export default App;

