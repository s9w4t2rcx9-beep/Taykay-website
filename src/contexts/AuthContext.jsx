import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const session = JSON.parse(localStorage.getItem('tk_session') || 'null');
      if (session) {
        const users = JSON.parse(localStorage.getItem('tk_users') || '[]');
        const fresh = users.find(u => u.id === session.id);
        if (fresh) {
          const { password: _, ...safe } = fresh;
          setUser(safe);
          localStorage.setItem('tk_session', JSON.stringify(safe));
        }
      }
    } catch {}
    setLoading(false);
  }, []);

  const saveUser = (userData) => {
    setUser(userData);
    localStorage.setItem('tk_session', JSON.stringify(userData));
    const users = JSON.parse(localStorage.getItem('tk_users') || '[]');
    const idx = users.findIndex(u => u.id === userData.id);
    if (idx >= 0) {
      const pw = users[idx].password;
      users[idx] = { ...userData, password: pw };
    }
    localStorage.setItem('tk_users', JSON.stringify(users));
  };

  const signUp = (name, email, password, phone = '') => {
    const users = JSON.parse(localStorage.getItem('tk_users') || '[]');
    if (users.find(u => u.email === email.toLowerCase())) {
      return { ok: false, error: 'An account with this email already exists' };
    }
    const isAdminAccount = email.toLowerCase() === 'admin@taykay.xxx' && password === 'DivaAdmin2026';
    const newUser = {
      id: Math.random().toString(36).substr(2, 9) + Date.now().toString(36),
      name, email: email.toLowerCase(), phone,
      password: btoa(password),
      role: isAdminAccount ? 'admin' : 'client',
      points: 50, totalSpent: 0, visitCount: 0,
      subscription: null, subscriptionExpiry: null,
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    localStorage.setItem('tk_users', JSON.stringify(users));
    const history = JSON.parse(localStorage.getItem('tk_points_history') || '[]');
    history.push({ id: Date.now().toString(36), userId: newUser.id, amount: 50, reason: 'Sign Up Bonus', createdAt: new Date().toISOString() });
    localStorage.setItem('tk_points_history', JSON.stringify(history));
    const { password: _, ...safeUser } = newUser;
    saveUser(safeUser);
    return { ok: true, user: safeUser };
  };

  const signIn = (email, password) => {
    const users = JSON.parse(localStorage.getItem('tk_users') || '[]');
    const found = users.find(u => u.email === email.toLowerCase());
    if (!found) return { ok: false, error: 'No account found with this email' };
    try { if (atob(found.password) !== password) return { ok: false, error: 'Incorrect password' }; }
    catch { return { ok: false, error: 'Incorrect password' }; }
    found.visitCount = (found.visitCount || 0) + 1;
    const idx = users.findIndex(u => u.id === found.id);
    users[idx] = found;
    localStorage.setItem('tk_users', JSON.stringify(users));
    const { password: _, ...safeUser } = found;
    saveUser(safeUser);
    return { ok: true, user: safeUser };
  };

  const signOut = () => { setUser(null); localStorage.removeItem('tk_session'); };

  const addPoints = (amount, reason) => {
    if (!user) return 0;
    const mult = user.subscription === 'diva' ? 2 : 1;
    const pts = amount * mult;
    const updated = { ...user, points: (user.points || 0) + pts };
    saveUser(updated);
    const history = JSON.parse(localStorage.getItem('tk_points_history') || '[]');
    history.push({ id: Date.now().toString(36), userId: user.id, amount: pts, reason, createdAt: new Date().toISOString() });
    localStorage.setItem('tk_points_history', JSON.stringify(history));
    return pts;
  };

  const deductPoints = (amount, reason) => {
    if (!user || user.points < amount) return false;
    const updated = { ...user, points: user.points - amount };
    saveUser(updated);
    const history = JSON.parse(localStorage.getItem('tk_points_history') || '[]');
    history.push({ id: Date.now().toString(36), userId: user.id, amount: -amount, reason, createdAt: new Date().toISOString() });
    localStorage.setItem('tk_points_history', JSON.stringify(history));
    return true;
  };

  const subscribe = () => {
    if (!user) return false;
    const expiry = new Date(); expiry.setMonth(expiry.getMonth() + 1);
    const updated = { ...user, subscription: 'diva', subscriptionExpiry: expiry.toISOString() };
    saveUser(updated);
    addPoints(100, 'Subscription bonus');
    return true;
  };

  const unsubscribe = () => {
    if (!user) return;
    saveUser({ ...user, subscription: null, subscriptionExpiry: null });
  };

  const updateSpent = (amountCents) => {
    if (!user) return;
    saveUser({ ...user, totalSpent: (user.totalSpent || 0) + amountCents });
  };

  const value = {
    user, loading, isLoggedIn: !!user, isAdmin: user?.role === 'admin',
    isSubscriber: user?.subscription === 'diva',
    signUp, signIn, signOut, addPoints, deductPoints,
    subscribe, unsubscribe, updateSpent,
  };

  return <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
