import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { GuestLimitProvider } from './context/GuestLimitContext';
import { WishlistProvider } from './context/WishlistContext';
import { ToastProvider } from './context/ToastContext';
import { ThemeProvider } from './context/ThemeContext';
import GuestLimitPopup from './components/GuestLimitPopup';
import Header from './components/Header';
import Footer from './components/Footer';
import VideoConsultation from './components/VideoConsultation';
import AmbientBackground from './components/AmbientBackground';

import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Wishlist from './pages/Wishlist';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Signup from './pages/Signup';
import OtpVerification from './pages/OtpVerification';
import AboutUs from './pages/AboutUs';

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <div className="flex-1 relative z-10">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/verify-otp" element={<OtpVerification />} />
          <Route path="/about" element={<AboutUs />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <GuestLimitProvider>
            <WishlistProvider>
              <Router>
                <GuestLimitPopup />
                <VideoConsultation />
                <AmbientBackground />
                <div className="flex flex-col min-h-screen">
                  <Header />
                  <AnimatedRoutes />
                  <Footer />
                </div>
              </Router>
            </WishlistProvider>
          </GuestLimitProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
