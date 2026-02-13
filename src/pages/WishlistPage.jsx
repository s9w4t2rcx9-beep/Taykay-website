import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Gift, ArrowUpRight, Award } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { wishlistItems } from '../data/rewardTiers';

export default function WishlistPage() {
  const { isLoggedIn, addPoints } = useAuth();
  const toast = useToast();

  const handleGift = (item) => {
    if (isLoggedIn) {
      const pts = addPoints(25, `Wishlist gift: ${item.name}`);
      toast.success(`Thank you! +${pts} points earned!`);
    } else {
      toast.info('Sign in to earn points for gifts!');
    }
  };

  return (
    <section className="min-h-screen pt-28 pb-20 px-4 md:px-6 page-enter">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <Heart className="w-8 h-8 text-pink-500 mx-auto mb-2 animate-pulse-pink" />
          <h2 className="font-display text-7xl md:text-8xl tracking-wider gradient-text glow-text">WISHLIST</h2>
          <p className="font-serif italic text-gray-500 mt-2">Spoil The Diva</p>
          <p className="font-sans text-sm text-gray-400 mt-2">Send me a gift and earn <strong className="text-pink-600">25 loyalty points</strong> toward exclusive rewards!</p>
        </div>

        <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl p-6 mb-8 text-center text-white">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Award className="w-6 h-6" />
            <span className="font-display text-3xl">EARN 25 POINTS</span>
          </div>
          <p className="font-sans text-sm text-white/80">Per gift sent — redeemable for exclusive experiences!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {wishlistItems.map((item, i) => (
            <div key={i} className="glass-card rounded-2xl p-6 hover-lift group">
              <div className="text-center mb-4">
                <span className="text-5xl group-hover:scale-110 transition-transform inline-block">{item.emoji}</span>
              </div>
              <h3 className="font-display text-xl tracking-wider text-gray-800 text-center">{item.name}</h3>
              <p className="font-sans text-sm text-gray-500 text-center mt-1">{item.price}</p>
              <div className="flex gap-2 mt-4">
                <button onClick={() => handleGift(item)}
                  className="flex-1 gradient-btn py-2 text-sm flex items-center justify-center gap-1">
                  <Gift className="w-4 h-4" /> Send Gift
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="font-sans text-gray-500 mb-4">Want something more personal?</p>
          <Link to="/booking" className="gradient-btn-outline px-6 py-3 inline-flex items-center gap-2">
            Book a Session <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
