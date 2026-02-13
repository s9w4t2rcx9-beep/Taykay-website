import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Award, Calendar, ShoppingBag, Crown, Clock, LogOut, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { rewardTiers } from '../data/rewardTiers';

export default function ProfilePage() {
  const { user, isLoggedIn, isSubscriber, signOut } = useAuth();
  const navigate = useNavigate();

  if (!isLoggedIn) {
    return (
      <section className="min-h-screen pt-28 pb-20 px-4 flex items-center justify-center">
        <div className="glass-card-strong rounded-3xl p-8 text-center max-w-md">
          <User className="w-12 h-12 text-pink-400 mx-auto mb-4" />
          <h2 className="font-display text-2xl tracking-wider text-gray-800 mb-2">SIGN IN REQUIRED</h2>
          <p className="font-sans text-gray-500 mb-4">Please sign in to view your profile</p>
        </div>
      </section>
    );
  }

  const bookings = (() => { try { return JSON.parse(localStorage.getItem('tk_bookings') || '[]').filter(b => b.clientId === user.id); } catch { return []; } })();
  const orders = (() => { try { return JSON.parse(localStorage.getItem('tk_orders') || '[]').filter(o => o.clientId === user.id); } catch { return []; } })();
  const pointsHistory = (() => { try { return JSON.parse(localStorage.getItem('tk_points_history') || '[]').filter(h => h.userId === user.id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); } catch { return []; } })();
  const currentTier = rewardTiers.slice().reverse().find(t => (user?.points || 0) >= t.minPoints);

  return (
    <section className="min-h-screen pt-28 pb-20 px-4 md:px-6 page-enter">
      <div className="max-w-4xl mx-auto">
        <div className="glass-card-strong rounded-3xl p-8 mb-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white text-3xl font-bold">{user.name?.charAt(0)}</span>
            </div>
            <div className="text-center md:text-left flex-1">
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <h2 className="font-display text-3xl tracking-wider text-gray-800">{user.name}</h2>
                {isSubscriber && <Crown className="w-5 h-5 text-amber-500" />}
              </div>
              <p className="font-sans text-sm text-gray-500">{user.email}</p>
              {isSubscriber && <span className="inline-block mt-1 px-3 py-0.5 bg-amber-100 text-amber-700 rounded-full text-xs font-sans">Diva Inner Circle</span>}
              <p className="font-sans text-xs text-gray-400 mt-1">Member since {new Date(user.createdAt).toLocaleDateString()}</p>
            </div>
            <div className="text-center">
              <p className="font-display text-4xl gradient-text">{user.points || 0}</p>
              <p className="font-sans text-xs text-gray-500">Points</p>
              {currentTier && <span className={`inline-block mt-1 px-3 py-0.5 rounded-full bg-gradient-to-r ${currentTier.color} text-white text-xs font-display`}>{currentTier.tier}</span>}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[
            { label: 'Points', value: user.points || 0, icon: Award, color: 'text-pink-600' },
            { label: 'Total Spent', value: `$${((user.totalSpent || 0) / 100).toLocaleString()}`, icon: ShoppingBag, color: 'text-green-600' },
            { label: 'Visits', value: user.visitCount || 0, icon: User, color: 'text-purple-600' },
            { label: 'Bookings', value: bookings.length, icon: Calendar, color: 'text-blue-600' },
          ].map((stat, i) => (
            <div key={i} className="glass-card rounded-xl p-4 text-center">
              <stat.icon className={`w-5 h-5 ${stat.color} mx-auto mb-1`} />
              <p className={`font-display text-2xl ${stat.color}`}>{stat.value}</p>
              <p className="font-sans text-xs text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-2xl p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-display text-xl tracking-wider text-gray-800">BOOKING HISTORY</h3>
            <Link to="/booking" className="font-sans text-xs text-pink-600 hover:underline flex items-center gap-1">Book Now <ArrowRight className="w-3 h-3" /></Link>
          </div>
          {bookings.length === 0 ? (
            <p className="font-sans text-gray-400 text-center py-4">No bookings yet</p>
          ) : (
            <div className="space-y-3">
              {bookings.slice().reverse().slice(0, 5).map(b => (
                <div key={b.id} className="flex items-center justify-between p-3 bg-white rounded-xl">
                  <div>
                    <p className="font-sans text-sm font-medium text-gray-800">{b.duration} — {b.location}</p>
                    <p className="font-sans text-xs text-gray-500">{b.bookingDate} at {b.bookingTime}</p>
                    <p className="font-sans text-xs text-purple-600">Ref: {b.reference}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-sans ${b.status === 'completed' ? 'bg-green-100 text-green-600' : b.status === 'confirmed' ? 'bg-blue-100 text-blue-600' : b.status === 'cancelled' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'}`}>
                    {b.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="glass-card rounded-2xl p-6 mb-6">
          <h3 className="font-display text-xl tracking-wider text-gray-800 mb-4">POINTS HISTORY</h3>
          {pointsHistory.length === 0 ? (
            <p className="font-sans text-gray-400 text-center py-4">No points activity yet</p>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {pointsHistory.slice(0, 20).map(h => (
                <div key={h.id} className="flex items-center justify-between p-2 hover:bg-pink-50 rounded-lg">
                  <div>
                    <p className="font-sans text-sm text-gray-700">{h.reason}</p>
                    <p className="font-sans text-xs text-gray-400">{new Date(h.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className={`font-display text-lg ${h.amount > 0 ? 'text-green-600' : 'text-red-500'}`}>
                    {h.amount > 0 ? '+' : ''}{h.amount}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-3">
          {!isSubscriber && <Link to="/subscribe" className="flex-1 gradient-btn py-3 text-sm text-center font-semibold tracking-wider">SUBSCRIBE TO INNER CIRCLE</Link>}
          <button onClick={() => { signOut(); navigate('/'); }} className="flex-1 gradient-btn-outline py-3 text-sm flex items-center justify-center gap-2">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </div>
    </section>
  );
}
