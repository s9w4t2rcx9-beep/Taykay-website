import React, { useState } from 'react';
import { Headphones, Check, ShoppingBag } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { podcastServices, projects } from '../data/podcastServices';
import { notifyOrder } from '../lib/api';

export default function PodcastPage() {
  const [selected, setSelected] = useState([]);
  const [isOrdering, setIsOrdering] = useState(false);
  const { user, isLoggedIn, addPoints } = useAuth();
  const toast = useToast();

  const toggle = (id) => setSelected(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]);
  const selectedItems = podcastServices.filter(s => selected.includes(s.id));
  const total = selectedItems.reduce((sum, s) => sum + s.price, 0);

  const handleOrder = async () => {
    if (!isLoggedIn) { toast.error('Please sign in first'); return; }
    if (selected.length === 0) { toast.warning('Select at least one service'); return; }
    setIsOrdering(true);
    const reference = 'TKP' + Math.random().toString(36).substr(2, 7).toUpperCase();
    const order = {
      id: Date.now().toString(36), reference, clientId: user.id, clientName: user.name,
      clientEmail: user.email, orderType: 'podcast', items: selectedItems,
      totalCents: total * 100, status: 'pending', createdAt: new Date().toISOString(),
    };
    const orders = JSON.parse(localStorage.getItem('tk_orders') || '[]');
    orders.push(order); localStorage.setItem('tk_orders', JSON.stringify(orders));
    addPoints(Math.floor(total / 20), `Podcast order ${reference}`);
    await notifyOrder(order).catch(() => {});
    setSelected([]); setIsOrdering(false);
    toast.success(`Order placed! Ref: ${reference}`);
  };

  return (
    <section className="min-h-screen pt-28 pb-20 px-4 md:px-6 page-enter">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="font-sans text-xs tracking-[0.5em] text-pink-500 font-medium">006</span>
          <h2 className="font-display text-7xl md:text-8xl tracking-wider gradient-text mt-2 glow-text">PODCAST</h2>
          <p className="font-serif italic text-gray-500 mt-2">The Notorious Diva Show</p>
        </div>

        <div className="glass-card-strong rounded-3xl p-8 mb-8 text-center">
          <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Headphones className="w-10 h-10 text-white" />
          </div>
          <h3 className="font-display text-3xl tracking-wider text-gray-800">THE NOTORIOUS DIVA SHOW</h3>
          <p className="font-serif italic text-purple-600 mt-2">Coming Soon</p>
          <p className="font-sans text-gray-500 mt-2 max-w-md mx-auto">The hottest podcast in the game. Interviews, stories, and real talk with the one and only Tay Kay.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-display text-xl tracking-wider text-gray-800 mb-4">ADVERTISE WITH US</h3>
            <div className="space-y-3">
              {podcastServices.map(service => (
                <button key={service.id} onClick={() => toggle(service.id)}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left flex items-center justify-between ${selected.includes(service.id) ? 'border-pink-500 bg-pink-50' : 'border-gray-200 hover:border-pink-300'}`}>
                  <div>
                    <p className="font-sans text-sm font-medium text-gray-800">{service.name}</p>
                    <p className="font-sans text-xs text-gray-500">{service.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-lg text-pink-600">${service.price}</span>
                    {selected.includes(service.id) && <Check className="w-5 h-5 text-pink-600" />}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="glass-card-strong rounded-2xl p-6">
            <h3 className="font-display text-xl tracking-wider text-gray-800 mb-4">ORDER SUMMARY</h3>
            {selectedItems.length === 0 ? (
              <p className="font-sans text-gray-400 text-center py-8">Select services to get started</p>
            ) : (
              <>
                <div className="space-y-2 mb-4">
                  {selectedItems.map(s => (
                    <div key={s.id} className="flex justify-between font-sans text-sm">
                      <span className="text-gray-700">{s.name}</span>
                      <span className="text-pink-600 font-medium">${s.price}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-pink-100 pt-3 mb-4">
                  <div className="flex justify-between">
                    <span className="font-sans font-medium">Total</span>
                    <span className="font-display text-2xl gradient-text">${total}</span>
                  </div>
                </div>
                <button onClick={handleOrder} disabled={isOrdering}
                  className="w-full gradient-btn py-3 text-sm font-semibold tracking-wider disabled:opacity-50">
                  {isOrdering ? 'Processing...' : 'PLACE ORDER'}
                </button>
              </>
            )}
          </div>
        </div>

        <div>
          <h3 className="font-display text-2xl tracking-wider gradient-text text-center mb-6">OTHER PROJECTS</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {projects.map(p => (
              <div key={p.id} className={`bg-gradient-to-br ${p.color} rounded-2xl p-6 text-white hover-lift`}>
                <span className="text-4xl">{p.emoji}</span>
                <h4 className="font-display text-xl tracking-wider mt-3">{p.title}</h4>
                <p className="font-sans text-sm text-white/80">{p.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
