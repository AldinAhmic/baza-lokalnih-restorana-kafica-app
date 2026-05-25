import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';

import Home from './pages/Home';
import Restorani from './pages/Restorani';
import Kafici from './pages/Kafici';
import DetailPage from './pages/DetailPage';
import NotFound from './pages/NotFound';

export default function App() {
  const [authModalOpen, setAuthModalOpen] = useState(false);

  return (
    <>
      <Navbar onLoginClick={() => setAuthModalOpen(true)} />

      <main style={{ minHeight: '100vh' }}>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home onAuthClick={() => setAuthModalOpen(true)} />} />
          <Route path="/restorani" element={<Restorani />} />
          <Route path="/kafici" element={<Kafici />} />
          <Route path="/restorani/:id" element={<DetailPage type="restaurant" />} />
          <Route path="/kafici/:id" element={<DetailPage type="cafe" />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </>
  );
}