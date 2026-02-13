import React, { useState } from 'react';
import { Crown, Check, X, Sparkles, Zap, Star, Lock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import AuthModal from '../components/auth/AuthModal';

const benefits = [
  { text: '2X Reward Points on everything', icon: '⚡' },
  { text: 'TAY-I AI Girlfriend Access', icon: '💗' },
  { text: 'Early Access to new photos & content', icon: '📸' },
  { text: 'Exclusive Gallery section', icon: '🔐' },
  { text: 'Priority Booking — first pick of time slots', icon: '⏰' },
  { text: '10% Discount on all bookings', icon: '💰' },
  { text: 'Exclusive merch drops & early shop access', icon: '🛍️' },
  { text: '100 bonus points on signup', icon: '🎉' },
];

const comparison = [
  { feature: 'Book Sessions', free: true, diva: true },
  { feature: 'Earn Reward Points', free: true, diva: '2X' },
  { feature: 'Shop Access', free: true, diva: true },
  { feature: 'TAY-I AI Chatbot', free: false, diva: true },
  { feature: 'Exclusive Photos', free: false, diva: true },
  { feature: 'Priority Booking', free: false, diva: true },
  { feature: '10% Booking Discount', free: false, diva: true },
  { feature: 'Early Content Access', free: false, diva: true },
  { feature: 'Exclusive Merch Drops', free: false, diva: true },
];

export default function SubscriptionPage() {
  const { user, isLoggedIn, isSubscriber, subscribe, unsubscribe } = useAuth();
  const toast = useToast();
  const [showAuth, setShowAuth] = useState(false);

  const handleSubscribe = () => {
    if (!isLoggedIn) { setShowAuth(true); return; }
    subscribe();
    toast.success('Welcome to the Diva Inner Circle! +100 bonus points!');
  };

  const handleCancel = () => {
    unsubscribe();
    toast.info('Subscription cancelled. You can re-subscribe anytime!');
  };

  return (
    <section className="min-h-screen pt-28 pb-20 px-4 md:px-6 page-enter">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-pink">
            <Crown className="w-10 h-10 text-white" />
          </div>
          <h2 className="font-display text-7xl md:text-8xl tracking-wider gradient-text glow-text">DIVA INNER CIRCLE</h2>
          <p className="font-serif italic text-purple-600 mt-2">The Ultimate Experience</p>
          <p className="font-display text-5xl text-gray-800 mt-4">$100<span className="text-xl text-gray-400">/month</span></p>
        </div>

        {isSubscriber ? (
          <div className="glass-card-strong rounded-3xl p-8 mb-8 text-center border-2 border-amber-300">
            <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Crown className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-display text-3xl tracking-wider text-gray-800">YOU'RE A MEMBER!</h3>
            <p className="font-sans text-gray-500 mt-2">Welcome to the exclusive inner circle</p>
            <p className="font-sans text-xs text-gray-400 mt-1">Subscribed since {new Date(user?.createdAt).toLocaleDateString()}</p>
            <div className="mt-6">
              <button onClick={handleCancel} className="px-6 py-2 border-2 border-red-300 text-red-500 rounded-xl font-sans text-sm hover:bg-red-50 transition-all">
                Cancel Subscription
              </button>
            </div>
          </div>
        ) : (
          <div className="glass-card-strong rounded-3xl p-8 mb-8">
            <h3 className="font-display text-2xl tracking-wider gradient-text text-center mb-6">WHAT YOU GET</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
              {benefits.map((b, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-xl">
                  <span className="text-2xl">{b.icon}</span>
                  <span className="font-sans text-sm text-gray-700">{b.text}</span>
                </div>
              ))}
            </div>
            <button onClick={handleSubscribe} className="w-full gradient-btn py-4 text-lg font-display tracking-widest">
              SUBSCRIBE NOW — $100/MONTH
            </button>
          </div>
        )}

        <div className="glass-card rounded-3xl p-8">
          <h3 className="font-display text-2xl tracking-wider gradient-text text-center mb-6">FREE VS DIVA INNER CIRCLE</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-pink-100">
                  <th className="text-left py-3 px-4 font-sans text-sm text-gray-600">Feature</th>
                  <th className="text-center py-3 px-4 font-sans text-sm text-gray-600">Free</th>
                  <th className="text-center py-3 px-4 font-display text-sm gradient-text">Inner Circle</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr key={i} className="border-b border-gray-50 hover:bg-pink-50/50">
                    <td className="py-3 px-4 font-sans text-sm text-gray-700">{row.feature}</td>
                    <td className="py-3 px-4 text-center">
                      {row.free === true ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : row.free === false ? <X className="w-5 h-5 text-gray-300 mx-auto" /> : <span className="font-sans text-sm text-gray-600">{row.free}</span>}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {row.diva === true ? <Check className="w-5 h-5 text-pink-500 mx-auto" /> : <span className="font-display text-lg text-pink-600">{row.diva}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </section>
  );
}
