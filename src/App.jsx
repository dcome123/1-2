import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import PageTransition from './components/PageTransition';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import LogDetailPage from './pages/LogDetailPage';
import LogEditPage from './pages/LogEditPage';
import LogNewPage from './pages/LogNewPage';
import LogsPage from './pages/LogsPage';
import NotFoundPage from './pages/NotFoundPage';
import ProfilePage from './pages/ProfilePage';

export default function App() {
  return (
    <Layout>
      <PageTransition>
        {(location) => (
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/logs" element={<LogsPage />} />
            <Route
              path="/logs/new"
              element={
                <ProtectedRoute>
                  <LogNewPage />
                </ProtectedRoute>
              }
            />
            <Route path="/logs/:id" element={<LogDetailPage />} />
            <Route
              path="/logs/:id/edit"
              element={
                <ProtectedRoute>
                  <LogEditPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        )}
      </PageTransition>
    </Layout>
  );
}
