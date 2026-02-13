import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Settings, Image, ShoppingBag, User, Calendar, Plus, X, Trash2, Crown, Award, Mail, Phone, FolderOpen, FileText, Search, Check, AlertCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { defaultProducts } from '../data/products';

const adminTabs = [
  { id: 'portfolio', label: 'Portfolio', icon: Image },
  { id: 'shop', label: 'Shop', icon: ShoppingBag },
  { id: 'users', label: 'Users', icon: User },
  { id: 'bookings', label: 'Bookings', icon: Calendar },
  { id: 'news', label: 'News', icon: FileText },
];

export default function AdminPage() {
  const { user, isLoggedIn, isAdmin } = useAuth();
  const toast = useToast();
  const [tab, setTab] = useState('portfolio');
  const [showAddPhoto, setShowAddPhoto] = useState(false);
  const [showAddItem, setShowAddItem] = useState(false);
  const [showAddNews, setShowAddNews] = useState(false);
  const [photoForm, setPhotoForm] = useState({ url: '', album: 'all' });
  const [itemForm, setItemForm] = useState({ name: '', price: '', category: 'products', emoji: '🎁', description: '' });
  const [newsForm, setNewsForm] = useState({ title: '', content: '' });
  const [searchQuery, setSearchQuery] = useState('');
  const [refresh, setRefresh] = useState(0);

  const load = (key) => { try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; } };

  const portfolio = load('tk_portfolio');
  const shopItems = load('tk_shop_items');
  const allUsers = load('tk_users');
  const bookings = load('tk_bookings').sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const news = load('tk_news').sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const filteredUsers = searchQuery
    ? allUsers.filter(u => u.name?.toLowerCase().includes(searchQuery.toLowerCase()) || u.email?.toLowerCase().includes(searchQuery.toLowerCase()))
    : allUsers;

  if (!isLoggedIn || !isAdmin) {
    return (
      <section className="min-h-screen pt-28 pb-20 px-4 flex items-center justify-center">
        <div className="glass-card-strong rounded-3xl p-8 text-center max-w-md">
          <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <h2 className="font-display text-2xl tracking-wider text-gray-800 mb-2">ACCESS DENIED</h2>
          <p className="font-sans text-gray-500 mb-4">Admin credentials required</p>
          <Link to="/" className="gradient-btn px-6 py-2 text-sm inline-block">Back to Home</Link>
        </div>
      </section>
    );
  }

  const addPhoto = () => {
    if (!photoForm.url) { toast.error('Enter a photo URL'); return; }
    const photos = load('tk_portfolio');
    photos.push({ id: Date.now().toString(36), url: photoForm.url, album: photoForm.album, createdAt: new Date().toISOString() });
    localStorage.setItem('tk_portfolio', JSON.stringify(photos));
    setPhotoForm({ url: '', album: 'all' }); setShowAddPhoto(false); setRefresh(r => r + 1);
    toast.success('Photo added to portfolio');
  };

  const deletePhoto = (id) => {
    const photos = load('tk_portfolio').filter(p => p.id !== id);
    localStorage.setItem('tk_portfolio', JSON.stringify(photos)); setRefresh(r => r + 1);
    toast.success('Photo removed');
  };

  const addShopItem = () => {
    if (!itemForm.name || !itemForm.price) { toast.error('Name and price required'); return; }
    const items = load('tk_shop_items');
    items.push({ ...itemForm, id: Date.now().toString(36), price: Number(itemForm.price), available: true, createdAt: new Date().toISOString() });
    localStorage.setItem('tk_shop_items', JSON.stringify(items));
    setItemForm({ name: '', price: '', category: 'products', emoji: '🎁', description: '' }); setShowAddItem(false); setRefresh(r => r + 1);
    toast.success('Shop item added');
  };

  const deleteShopItem = (id) => {
    const items = load('tk_shop_items').filter(i => i.id !== id);
    localStorage.setItem('tk_shop_items', JSON.stringify(items)); setRefresh(r => r + 1);
    toast.success('Item removed');
  };

  const addNewsPost = () => {
    if (!newsForm.title || !newsForm.content) { toast.error('Title and content required'); return; }
    const posts = load('tk_news');
    posts.push({ id: Date.now().toString(36), ...newsForm, published: true, createdAt: new Date().toISOString() });
    localStorage.setItem('tk_news', JSON.stringify(posts));
    setNewsForm({ title: '', content: '' }); setShowAddNews(false); setRefresh(r => r + 1);
    toast.success('News post published');
  };

  const deleteNews = (id) => {
    const posts = load('tk_news').filter(n => n.id !== id);
    localStorage.setItem('tk_news', JSON.stringify(posts)); setRefresh(r => r + 1);
    toast.success('Post deleted');
  };

  const updateBookingStatus = (id, status) => {
    const all = load('tk_bookings');
    const idx = all.findIndex(b => b.id === id);
    if (idx >= 0) { all[idx].status = status; localStorage.setItem('tk_bookings', JSON.stringify(all)); setRefresh(r => r + 1); toast.success(`Booking ${status}`); }
  };

  return (
    <section className="min-h-screen pt-28 pb-20 px-4 md:px-6 page-enter">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <span className="font-sans text-xs tracking-[0.5em] text-purple-500 font-medium">ADMIN</span>
          <h2 className="font-display text-6xl md:text-7xl tracking-wider text-purple-600 mt-2">DASHBOARD</h2>
        </div>

        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {adminTabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`px-5 py-3 rounded-xl font-sans text-sm transition-all flex items-center gap-2 ${tab === t.id ? 'bg-purple-600 text-white shadow-lg' : 'bg-white border border-purple-200 text-gray-600 hover:border-purple-400'}`}>
              <t.icon className="w-4 h-4" /> {t.label}
            </button>
          ))}
        </div>

        {/* Portfolio Tab */}
        {tab === 'portfolio' && (
          <div className="glass-card-strong rounded-3xl p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display text-2xl text-purple-600">Manage Portfolio</h3>
              <button onClick={() => setShowAddPhoto(!showAddPhoto)} className="px-4 py-2 bg-purple-600 text-white rounded-xl font-sans text-sm flex items-center gap-2 hover:bg-purple-700">
                <Plus className="w-4 h-4" /> Add Photo
              </button>
            </div>
            {showAddPhoto && (
              <div className="mb-6 p-4 bg-purple-50 rounded-xl space-y-3 animate-slide-up">
                <input type="url" placeholder="Photo URL (https://...)" value={photoForm.url} onChange={e => setPhotoForm({...photoForm, url: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-purple-200 focus:border-purple-500 outline-none font-sans text-sm" />
                <div className="flex gap-2">
                  <select value={photoForm.album} onChange={e => setPhotoForm({...photoForm, album: e.target.value})} className="px-4 py-2 rounded-xl border border-purple-200 font-sans text-sm">
                    {['all', 'boudoir', 'glamour', 'editorial', 'playful'].map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                  <button onClick={addPhoto} className="px-6 py-2 bg-purple-600 text-white rounded-xl font-sans text-sm">Save</button>
                </div>
              </div>
            )}
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {portfolio.map(photo => (
                <div key={photo.id} className="aspect-square relative group rounded-xl overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100">
                  <img src={photo.url} alt="" className="w-full h-full object-cover" onError={e => { e.target.style.display = 'none'; }} />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button onClick={() => deletePhoto(photo.id)} className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-red-100">
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                  <div className="absolute bottom-1 left-1"><span className="text-[9px] bg-black/50 text-white px-2 py-0.5 rounded-full">{photo.album}</span></div>
                </div>
              ))}
              {portfolio.length === 0 && <p className="col-span-full text-center font-sans text-gray-400 py-8">No photos yet — add your first photo above!</p>}
            </div>
          </div>
        )}

        {/* Shop Tab */}
        {tab === 'shop' && (
          <div className="glass-card-strong rounded-3xl p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display text-2xl text-purple-600">Manage Shop</h3>
              <button onClick={() => setShowAddItem(!showAddItem)} className="px-4 py-2 bg-purple-600 text-white rounded-xl font-sans text-sm flex items-center gap-2 hover:bg-purple-700">
                <Plus className="w-4 h-4" /> Add Item
              </button>
            </div>
            {showAddItem && (
              <div className="mb-6 p-4 bg-purple-50 rounded-xl space-y-3 animate-slide-up">
                <div className="grid grid-cols-2 gap-3">
                  <input placeholder="Item Name" value={itemForm.name} onChange={e => setItemForm({...itemForm, name: e.target.value})} className="px-4 py-2 rounded-xl border border-purple-200 outline-none font-sans text-sm" />
                  <input placeholder="Price ($)" type="number" value={itemForm.price} onChange={e => setItemForm({...itemForm, price: e.target.value})} className="px-4 py-2 rounded-xl border border-purple-200 outline-none font-sans text-sm" />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <select value={itemForm.category} onChange={e => setItemForm({...itemForm, category: e.target.value})} className="px-4 py-2 rounded-xl border border-purple-200 font-sans text-sm">
                    <option value="products">Products</option><option value="clothing">Clothing</option><option value="services">Services</option>
                  </select>
                  <input placeholder="Emoji" value={itemForm.emoji} onChange={e => setItemForm({...itemForm, emoji: e.target.value})} className="px-4 py-2 rounded-xl border border-purple-200 outline-none font-sans text-sm" />
                  <button onClick={addShopItem} className="px-6 py-2 bg-purple-600 text-white rounded-xl font-sans text-sm">Save</button>
                </div>
                <input placeholder="Description" value={itemForm.description} onChange={e => setItemForm({...itemForm, description: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-purple-200 outline-none font-sans text-sm" />
              </div>
            )}
            <div className="space-y-2">
              {[...shopItems].reverse().map(item => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-white rounded-xl">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{item.emoji}</span>
                    <div>
                      <p className="font-sans text-sm font-medium text-gray-800">{item.name}</p>
                      <span className="text-xs bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full">{item.category}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-lg text-purple-600">${item.price}</span>
                    <button onClick={() => deleteShopItem(item.id)} className="p-1 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4 text-red-500" /></button>
                  </div>
                </div>
              ))}
              {shopItems.length === 0 && <p className="text-center font-sans text-gray-400 py-4">No custom items yet. Default items are shown in shop.</p>}
            </div>
            <p className="font-sans text-xs text-gray-400 mt-4">+ {defaultProducts.length} default items always shown in shop</p>
          </div>
        )}

        {/* Users Tab */}
        {tab === 'users' && (
          <div className="glass-card-strong rounded-3xl p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display text-2xl text-purple-600">Client Database</h3>
              <span className="font-sans text-sm text-gray-500">{allUsers.length} clients</span>
            </div>
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Search by name or email..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border border-purple-200 focus:border-purple-500 outline-none font-sans text-sm" />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-purple-100">
                    <th className="text-left py-3 px-3 font-sans text-xs font-medium text-gray-500">Client</th>
                    <th className="text-left py-3 px-3 font-sans text-xs font-medium text-gray-500">Contact</th>
                    <th className="text-left py-3 px-3 font-sans text-xs font-medium text-gray-500">Visits</th>
                    <th className="text-left py-3 px-3 font-sans text-xs font-medium text-gray-500">Points</th>
                    <th className="text-left py-3 px-3 font-sans text-xs font-medium text-gray-500">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(u => (
                    <tr key={u.id} className="border-b border-gray-50 hover:bg-purple-50/50">
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">{u.name?.charAt(0)}</span>
                          </div>
                          <div>
                            <p className="font-sans text-sm font-medium text-gray-800">{u.name}</p>
                            <p className="font-sans text-[10px] text-gray-400">Since {new Date(u.createdAt).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <p className="font-sans text-xs text-gray-700">{u.email}</p>
                        <p className="font-sans text-[10px] text-gray-400">{u.phone || '-'}</p>
                      </td>
                      <td className="py-3 px-3"><span className="font-display text-lg text-gray-800">{u.visitCount || 0}</span></td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-1">
                          <Award className="w-3 h-3 text-pink-500" />
                          <span className="font-display text-lg text-pink-600">{u.points || 0}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        {u.subscription === 'diva' ? (
                          <span className="px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full text-[10px] font-sans flex items-center gap-1 w-fit"><Crown className="w-3 h-3" /> VIP</span>
                        ) : u.role === 'admin' ? (
                          <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-[10px] font-sans">Admin</span>
                        ) : (
                          <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-[10px] font-sans">Free</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="grid grid-cols-4 gap-4 mt-6 pt-4 border-t border-purple-100">
              <div className="text-center"><span className="font-display text-2xl text-purple-600">{allUsers.length}</span><p className="font-sans text-[10px] text-gray-500">Total</p></div>
              <div className="text-center"><span className="font-display text-2xl text-purple-600">{allUsers.filter(u => u.subscription === 'diva').length}</span><p className="font-sans text-[10px] text-gray-500">Subscribers</p></div>
              <div className="text-center"><span className="font-display text-2xl text-green-600">${allUsers.reduce((s, u) => s + (u.totalSpent || 0), 0) / 100}</span><p className="font-sans text-[10px] text-gray-500">Revenue</p></div>
              <div className="text-center"><span className="font-display text-2xl text-purple-600">{allUsers.reduce((s, u) => s + (u.visitCount || 0), 0)}</span><p className="font-sans text-[10px] text-gray-500">Visits</p></div>
            </div>
          </div>
        )}

        {/* Bookings Tab */}
        {tab === 'bookings' && (
          <div className="glass-card-strong rounded-3xl p-6 md:p-8">
            <h3 className="font-display text-2xl text-purple-600 mb-6">Booking Management</h3>
            {bookings.length === 0 ? (
              <p className="font-sans text-gray-400 text-center py-8">No bookings yet</p>
            ) : (
              <div className="space-y-3">
                {bookings.map(b => (
                  <div key={b.id} className="p-4 bg-white rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-sans text-sm font-medium text-gray-800">{b.clientName}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-sans ${b.status === 'completed' ? 'bg-emerald-100 text-emerald-600' : b.status === 'confirmed' ? 'bg-blue-100 text-blue-600' : b.status === 'cancelled' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'}`}>{b.status}</span>
                      </div>
                      <p className="font-sans text-xs text-gray-500">{b.duration} &bull; {b.location} &bull; {b.bookingDate} at {b.bookingTime}</p>
                      <p className="font-sans text-xs text-purple-600">Ref: {b.reference} &bull; ${b.totalCents / 100}</p>
                    </div>
                    <div className="flex gap-2">
                      {b.status === 'pending' && <>
                        <button onClick={() => updateBookingStatus(b.id, 'confirmed')} className="px-3 py-1 bg-blue-100 text-blue-600 rounded-lg font-sans text-xs hover:bg-blue-200">Confirm</button>
                        <button onClick={() => updateBookingStatus(b.id, 'cancelled')} className="px-3 py-1 bg-red-100 text-red-600 rounded-lg font-sans text-xs hover:bg-red-200">Cancel</button>
                      </>}
                      {b.status === 'confirmed' && <button onClick={() => updateBookingStatus(b.id, 'completed')} className="px-3 py-1 bg-emerald-100 text-emerald-600 rounded-lg font-sans text-xs hover:bg-emerald-200">Complete</button>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* News Tab */}
        {tab === 'news' && (
          <div className="glass-card-strong rounded-3xl p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display text-2xl text-purple-600">Manage News</h3>
              <button onClick={() => setShowAddNews(!showAddNews)} className="px-4 py-2 bg-purple-600 text-white rounded-xl font-sans text-sm flex items-center gap-2 hover:bg-purple-700">
                <Plus className="w-4 h-4" /> New Post
              </button>
            </div>
            {showAddNews && (
              <div className="mb-6 p-4 bg-purple-50 rounded-xl space-y-3 animate-slide-up">
                <input placeholder="Post Title" value={newsForm.title} onChange={e => setNewsForm({...newsForm, title: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-purple-200 outline-none font-sans text-sm" />
                <textarea placeholder="Post Content" value={newsForm.content} onChange={e => setNewsForm({...newsForm, content: e.target.value})} rows={4} className="w-full px-4 py-2 rounded-xl border border-purple-200 outline-none font-sans text-sm resize-none" />
                <button onClick={addNewsPost} className="px-6 py-2 bg-purple-600 text-white rounded-xl font-sans text-sm">Publish</button>
              </div>
            )}
            <div className="space-y-3">
              {news.map(post => (
                <div key={post.id} className="p-4 bg-white rounded-xl flex justify-between items-start">
                  <div>
                    <h4 className="font-display text-lg tracking-wider text-gray-800">{post.title}</h4>
                    <p className="font-sans text-sm text-gray-500 mt-1">{post.content.substring(0, 120)}{post.content.length > 120 ? '...' : ''}</p>
                    <p className="font-sans text-[10px] text-gray-400 mt-2">{new Date(post.createdAt).toLocaleDateString()}</p>
                  </div>
                  <button onClick={() => deleteNews(post.id)} className="p-1 hover:bg-red-50 rounded-lg flex-shrink-0">
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              ))}
              {news.length === 0 && <p className="font-sans text-gray-400 text-center py-4">No news posts yet</p>}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
