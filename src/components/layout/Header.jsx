import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Crown, User, LogIn, Menu, X, ShoppingBag, Award, Settings, Heart } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import AuthModal from '../auth/AuthModal';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/booking', label: 'Booking' },
  { path: '/shop', label: 'Shop' },
  { path: '/tayi', label: 'TAY-I' },
  { path: '/rewards', label: 'Rewards' },
  { path: '/contact', label: 'Contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const { user, isLoggedIn, isAdmin, isSubscriber, signOut } = useAuth();
  const { count } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setShowProfile(false); }, [location]);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${isScrolled ? 'glass-card-strong py-2 shadow-lg' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center animate-pulse-pink">
              <Crown className="w-4 h-4 text-white" />
            </div>
            <span className="font-display text-2xl tracking-wider gradient-text">TAY KAY</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-lg font-sans text-sm transition-all duration-300 ${
                  location.pathname === item.path
                    ? 'text-pink-600 bg-pink-50 font-medium'
                    : 'text-gray-600 hover:text-pink-600 hover:bg-pink-50/50'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {count > 0 && (
              <Link to="/shop" className="relative p-2 hover:bg-pink-50 rounded-full transition-colors">
                <ShoppingBag className="w-5 h-5 text-gray-600" />
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-pink-500 text-white text-[10px] flex items-center justify-center rounded-full font-bold">{count}</span>
              </Link>
            )}

            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setShowProfile(!showProfile)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 hover:border-pink-400 transition-all"
                >
                  <div className="w-6 h-6 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">{user?.name?.charAt(0)}</span>
                  </div>
                  <span className="font-sans text-xs text-gray-700 hidden sm:block">{user?.name?.split(' ')[0]}</span>
                  {isSubscriber && <Crown className="w-3 h-3 text-amber-500" />}
                  <span className="font-sans text-[10px] text-pink-600 font-medium">{user?.points || 0} pts</span>
                </button>

                {showProfile && (
                  <div className="absolute right-0 top-full mt-2 w-56 glass-card-strong rounded-2xl p-3 shadow-xl animate-slide-up">
                    <div className="text-center py-2 border-b border-pink-100 mb-2">
                      <p className="font-sans text-sm font-medium text-gray-800">{user?.name}</p>
                      <p className="font-display text-lg text-pink-600">{user?.points || 0} Points</p>
                      {isSubscriber && <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Diva Inner Circle</span>}
                    </div>
                    <button onClick={() => navigate('/profile')} className="w-full text-left px-3 py-2 rounded-lg hover:bg-pink-50 font-sans text-sm text-gray-700 flex items-center gap-2">
                      <User className="w-4 h-4" /> My Profile
                    </button>
                    <button onClick={() => navigate('/rewards')} className="w-full text-left px-3 py-2 rounded-lg hover:bg-pink-50 font-sans text-sm text-gray-700 flex items-center gap-2">
                      <Award className="w-4 h-4" /> Rewards
                    </button>
                    {!isSubscriber && (
                      <button onClick={() => navigate('/subscribe')} className="w-full text-left px-3 py-2 rounded-lg hover:bg-pink-50 font-sans text-sm text-purple-600 flex items-center gap-2">
                        <Crown className="w-4 h-4" /> Subscribe
                      </button>
                    )}
                    {isAdmin && (
                      <button onClick={() => navigate('/admin')} className="w-full text-left px-3 py-2 rounded-lg hover:bg-purple-50 font-sans text-sm text-purple-700 flex items-center gap-2">
                        <Settings className="w-4 h-4" /> Admin Dashboard
                      </button>
                    )}
                    <hr className="my-1 border-pink-100" />
                    <button onClick={() => { signOut(); setShowProfile(false); }} className="w-full text-left px-3 py-2 rounded-lg hover:bg-red-50 font-sans text-sm text-red-500 flex items-center gap-2">
                      <X className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button onClick={() => setShowAuth(true)} className="gradient-btn px-4 py-2 text-sm flex items-center gap-2">
                <LogIn className="w-4 h-4" /> Sign In
              </button>
            )}

            {/* Mobile menu button */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 hover:bg-pink-50 rounded-lg">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="lg:hidden glass-card-strong border-t border-pink-100 mt-2 animate-slide-up">
            <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navItems.map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-3 rounded-xl font-sans text-sm transition-all ${
                    location.pathname === item.path
                      ? 'text-pink-600 bg-pink-50 font-medium'
                      : 'text-gray-600 hover:text-pink-600 hover:bg-pink-50/50'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link to="/subscribe" className="px-4 py-3 rounded-xl font-sans text-sm text-purple-600 hover:bg-purple-50 flex items-center gap-2">
                <Crown className="w-4 h-4" /> Diva Inner Circle
              </Link>
              <Link to="/news" className="px-4 py-3 rounded-xl font-sans text-sm text-gray-600 hover:bg-pink-50">
                News
              </Link>
            </nav>
          </div>
        )}
      </header>

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </>
  );
}
