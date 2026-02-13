import React, { useState } from 'react';
import { ShoppingBag, Plus, Minus, X, Check, ShoppingCart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useToast } from '../contexts/ToastContext';
import { defaultProducts } from '../data/products';
import { notifyOrder } from '../lib/api';
import AuthModal from '../components/auth/AuthModal';

const tabs = [
  { id: 'products', label: 'Products', emoji: '🛍️' },
  { id: 'clothing', label: 'Clothing', emoji: '👕' },
  { id: 'services', label: 'Services', emoji: '✨' },
];

export default function ShopPage() {
  const [activeTab, setActiveTab] = useState('products');
  const [showCart, setShowCart] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const { user, isLoggedIn, addPoints, updateSpent } = useAuth();
  const { items: cartItems, addItem, removeItem, clearCart, isInCart, total, count } = useCart();
  const toast = useToast();

  const adminItems = (() => { try { return JSON.parse(localStorage.getItem('tk_shop_items') || '[]'); } catch { return []; } })();
  const allProducts = [...defaultProducts, ...adminItems];
  const filtered = allProducts.filter(p => p.category === activeTab);

  const handleCheckout = async () => {
    if (!isLoggedIn) { setShowAuth(true); return; }
    setIsCheckingOut(true);
    const reference = 'TKS' + Math.random().toString(36).substr(2, 7).toUpperCase();
    const order = {
      id: Date.now().toString(36), reference, clientId: user.id, clientName: user.name,
      clientEmail: user.email, orderType: 'shop', items: cartItems,
      totalCents: total * 100, status: 'pending', createdAt: new Date().toISOString(),
    };
    const orders = JSON.parse(localStorage.getItem('tk_orders') || '[]');
    orders.push(order); localStorage.setItem('tk_orders', JSON.stringify(orders));
    updateSpent(total * 100);
    const pts = addPoints(Math.floor(total / 20), `Shop order ${reference}`);
    await notifyOrder(order).catch(() => {});
    clearCart(); setShowCart(false); setIsCheckingOut(false);
    toast.success(`Order placed! Ref: ${reference} (+${pts} pts)`);
  };

  return (
    <section className="min-h-screen pt-28 pb-20 px-4 md:px-6 page-enter">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="font-sans text-xs tracking-[0.5em] text-pink-500 font-medium">005</span>
          <h2 className="font-display text-7xl md:text-8xl tracking-wider gradient-text mt-2 glow-text">SHOP</h2>
          <p className="font-serif italic text-gray-500 mt-2">Exclusive Merch & Services</p>
        </div>

        <div className="flex justify-center gap-2 mb-8">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-xl font-sans text-sm transition-all flex items-center gap-2 ${activeTab === tab.id ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg' : 'bg-white border border-pink-200 text-gray-600 hover:border-pink-400'}`}>
              <span>{tab.emoji}</span> {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(product => (
            <div key={product.id} className="glass-card rounded-2xl p-6 hover-lift">
              <div className="text-center mb-4">
                <span className="text-5xl">{product.emoji}</span>
              </div>
              <h3 className="font-display text-xl tracking-wider text-gray-800 text-center">{product.name}</h3>
              <p className="font-sans text-xs text-gray-500 text-center mt-1">{product.description}</p>
              <div className="flex items-center justify-between mt-4">
                <span className="font-display text-2xl gradient-text">${product.price}</span>
                <button onClick={() => isInCart(product.id) ? removeItem(product.id) : addItem(product)}
                  className={`px-4 py-2 rounded-xl font-sans text-sm transition-all flex items-center gap-1 ${isInCart(product.id) ? 'bg-green-100 text-green-700 border border-green-300' : 'gradient-btn'}`}>
                  {isInCart(product.id) ? <><Check className="w-4 h-4" /> In Cart</> : <><Plus className="w-4 h-4" /> Add</>}
                </button>
              </div>
            </div>
          ))}
        </div>

        {count > 0 && (
          <button onClick={() => setShowCart(true)}
            className="fixed bottom-6 right-6 z-50 gradient-btn w-14 h-14 rounded-full flex items-center justify-center shadow-xl animate-pulse-pink">
            <ShoppingCart className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-6 h-6 bg-white text-pink-600 text-xs font-bold rounded-full flex items-center justify-center shadow">{count}</span>
          </button>
        )}

        {showCart && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[150] flex justify-end" onClick={() => setShowCart(false)}>
            <div className="w-full max-w-md glass-card-strong h-full p-6 overflow-y-auto animate-slide-up" onClick={e => e.stopPropagation()}>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-display text-2xl tracking-wider gradient-text">YOUR CART</h3>
                <button onClick={() => setShowCart(false)} className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
                  <X className="w-4 h-4 text-pink-600" />
                </button>
              </div>
              {cartItems.length === 0 ? (
                <p className="font-sans text-gray-500 text-center py-8">Your cart is empty</p>
              ) : (
                <>
                  <div className="space-y-3 mb-6">
                    {cartItems.map(item => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-white rounded-xl">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{item.emoji}</span>
                          <div>
                            <p className="font-sans text-sm font-medium text-gray-800">{item.name}</p>
                            <p className="font-display text-lg text-pink-600">${item.price}</p>
                          </div>
                        </div>
                        <button onClick={() => removeItem(item.id)} className="p-1 hover:bg-red-50 rounded-lg">
                          <X className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-pink-100 pt-4 mb-4">
                    <div className="flex justify-between">
                      <span className="font-sans text-gray-600">Total</span>
                      <span className="font-display text-3xl gradient-text">${total}</span>
                    </div>
                  </div>
                  <button onClick={handleCheckout} disabled={isCheckingOut}
                    className="w-full gradient-btn py-3 text-sm font-semibold tracking-wider disabled:opacity-50">
                    {isCheckingOut ? 'Processing...' : 'CHECKOUT'}
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </section>
  );
}
