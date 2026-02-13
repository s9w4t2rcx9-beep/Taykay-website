import React, { useState } from 'react';
import { X, Mail, Phone, User, Lock, Sparkles } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

export default function AuthModal({ onClose }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const { signUp, signIn } = useAuth();
  const toast = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (mode === 'signup') {
      if (!form.name || !form.email || !form.password) { setError('Please fill in all fields'); return; }
      const result = signUp(form.name, form.email, form.password, form.phone);
      if (!result.ok) { setError(result.error); return; }
      toast.success(`Welcome, ${form.name}! +50 bonus points!`);
    } else {
      if (!form.email || !form.password) { setError('Please enter email and password'); return; }
      const result = signIn(form.email, form.password);
      if (!result.ok) { setError(result.error); return; }
      toast.success(`Welcome back, ${result.user.name}!`);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[150] flex items-center justify-center p-4" onClick={onClose}>
      <div className="glass-card-strong rounded-3xl p-8 max-w-md w-full relative animate-bounce-in shadow-2xl" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center hover:bg-pink-200 transition-colors">
          <X className="w-5 h-5 text-pink-600" />
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-pink">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h2 className="font-display text-3xl tracking-wider gradient-text">
            {mode === 'login' ? 'WELCOME BACK' : 'JOIN THE DIVA'}
          </h2>
          <p className="font-sans text-sm text-gray-500 mt-1">
            {mode === 'login' ? 'Sign in to your account' : 'Create an account & get 50 bonus points!'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-pink-400" />
              <input type="text" placeholder="Your Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-pink-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none font-sans text-sm transition-all" />
            </div>
          )}
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-pink-400" />
            <input type="email" placeholder="Email Address" value={form.email} onChange={e => setForm({...form, email: e.target.value})}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-pink-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none font-sans text-sm transition-all" />
          </div>
          {mode === 'signup' && (
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-pink-400" />
              <input type="tel" placeholder="Phone (optional)" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-pink-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none font-sans text-sm transition-all" />
            </div>
          )}
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-pink-400" />
            <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({...form, password: e.target.value})}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-pink-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none font-sans text-sm transition-all" />
          </div>

          {error && <p className="font-sans text-sm text-red-500 text-center">{error}</p>}

          <button type="submit" className="w-full gradient-btn py-3 text-sm font-semibold tracking-wider">
            {mode === 'login' ? 'SIGN IN' : 'CREATE ACCOUNT'}
          </button>
        </form>

        <p className="text-center mt-4 font-sans text-sm text-gray-500">
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); }}
            className="text-pink-600 font-medium hover:underline">
            {mode === 'login' ? 'Sign Up' : 'Sign In'}
          </button>
        </p>
      </div>
    </div>
  );
}
