import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { SavedProvider } from './context/SavedContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import PackageDetail from './pages/PackageDetail';
import Booking from './pages/Booking';
import SavedTrips from './pages/SavedTrips';

// Animated route wrapper & scroll-to-top
function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div key={location.pathname} className="animate-pageEnter">
      <Routes location={location}>
        {/* Route 1: Home & Explore */}
        <Route path="/" element={<Home />} />
        {/* Route 2: Package Detail */}
        <Route path="/package/:id" element={<PackageDetail />} />
        {/* Route 3: Trip Booking & Confirmation */}
        <Route path="/book/:id" element={<Booking />} />
        {/* Route 4: Saved Trips Wishlist */}
        <Route path="/saved" element={<SavedTrips />} />
        {/* Catch-all fallback redirects to home */}
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <SavedProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-[#fbf9f6] text-slate-900 font-sans antialiased selection:bg-teal-500 selection:text-white">
          <Navbar />
          <main className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      </Router>
    </SavedProvider>
  );
}

export default App;
