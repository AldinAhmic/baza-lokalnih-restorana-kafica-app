import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import ProtectedRoute from './routes/ProtectedRoute';

import Home from './pages/Home';
import Restorani from './pages/Restorani';
import Kafici from './pages/Kafici';
import DetailPage from './pages/DetailPage';
import Rezervacije from './pages/Rezervacije';
import AdminDashboard from './pages/AdminDashboard';
import {
  AdminRestaurants,
  AdminCafes,
  AdminUsers,
  AdminReservations,
  AdminMessages,
} from './pages/AdminPages';
import NotFound from './pages/NotFound';

export default function App() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const location = useLocation();

  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      <Navbar onLoginClick={() => setAuthModalOpen(true)} onRegisterClick={() => setAuthModalOpen(true)} />

      <main style={{ minHeight: '100vh' }}>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home onAuthClick={() => setAuthModalOpen(true)} />} />
          <Route path="/restorani" element={<Restorani />} />
          <Route path="/kafici" element={<Kafici />} />
          <Route path="/restorani/:id" element={<DetailPage type="restaurant" />} />
          <Route path="/kafici/:id" element={<DetailPage type="cafe" />} />

          {/* Protected: any logged-in user */}
          <Route
            path="/rezervacije"
            element={
              <ProtectedRoute>
                <Rezervacije />
              </ProtectedRoute>
            }
          />

          {/* Protected: admin only */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute requireAdmin>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/restorani"
            element={
              <ProtectedRoute requireAdmin>
                <AdminRestaurants />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/kafici"
            element={
              <ProtectedRoute requireAdmin>
                <AdminCafes />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/korisnici"
            element={
              <ProtectedRoute requireAdmin>
                <AdminUsers />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/rezervacije"
            element={
              <ProtectedRoute requireAdmin>
                <AdminReservations />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/poruke"
            element={
              <ProtectedRoute requireAdmin>
                <AdminMessages />
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {!isAdminRoute && <Footer />}

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </>
  );
}
