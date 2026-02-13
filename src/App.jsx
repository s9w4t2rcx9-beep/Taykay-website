import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { ToastProvider } from './contexts/ToastContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import PortfolioPage from './pages/PortfolioPage';
import BookingPage from './pages/BookingPage';
import PodcastPage from './pages/PodcastPage';
import ShopPage from './pages/ShopPage';
import WishlistPage from './pages/WishlistPage';
import ContactPage from './pages/ContactPage';
import RewardsPage from './pages/RewardsPage';
import TayiPage from './pages/TayiPage';
import SubscriptionPage from './pages/SubscriptionPage';
import AdminPage from './pages/AdminPage';
import ProfilePage from './pages/ProfilePage';
import NewsPage from './pages/NewsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <ToastProvider>
          {/* Decorative background blobs */}
          <div className="decorative-blob w-96 h-96 bg-pink-300 top-[-10%] left-[-5%]" />
          <div className="decorative-blob w-80 h-80 bg-purple-300 top-[20%] right-[-5%]" />
          <div className="decorative-blob w-72 h-72 bg-rose-200 bottom-[10%] left-[10%]" />
          <div className="decorative-blob w-64 h-64 bg-fuchsia-200 bottom-[-5%] right-[15%]" />

          <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 relative">
            <Header />
            <ScrollToTop />
            <main>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/portfolio" element={<PortfolioPage />} />
                <Route path="/booking" element={<BookingPage />} />
                <Route path="/podcast" element={<PodcastPage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/rewards" element={<RewardsPage />} />
                <Route path="/tayi" element={<TayiPage />} />
                <Route path="/subscribe" element={<SubscriptionPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/news" element={<NewsPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </ToastProvider>
      </CartProvider>
    </AuthProvider>
  );
}
