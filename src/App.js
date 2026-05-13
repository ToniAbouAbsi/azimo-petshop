import React, { useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';
import { AzimoProvider, useAzimo } from './context/AzimoContext';
import Navbar from './layout/Navbar';
import SidebarCart from './layout/SidebarCart';
import Footer from './layout/Footer';
import LandingPage from './pages/LandingPage';
import Account from './pages/Account';
import Shop from './pages/Shop';
import GallerySection from './components/GallerySection'; // New Component
import ScrollToTop from './components/ScrollToTop';
import './index.css';

const RootContent = () => {
  useAzimo();
  const location = useLocation(); // Used to hide gallery on specific pages if needed

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className='App'>
      <ScrollToTop />
      <Navbar />
      <SidebarCart />

      <main style={{ minHeight: '80vh' }}>
        <Routes>
          <Route path='/' element={<LandingPage />} />
          <Route path='/shop' element={<Shop />} />
          <Route path='/account' element={<Account />} />
        </Routes>
      </main>

      {/*
        DISPLAY STRATEGY:
        We show the Gallery right above the footer on the home page
        to create that sleek, unaligned transition.
      */}
      {location.pathname === '/' && <GallerySection />}

      <Footer />
    </div>
  );
};

function App() {
  return (
    <AzimoProvider>
      <Router>
        <RootContent />
      </Router>
    </AzimoProvider>
  );
}

export default App;
