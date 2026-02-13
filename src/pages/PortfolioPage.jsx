import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Lock, Crown } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const portfolioItems = [
  { id: 1, emoji: '👑', category: 'glamour', label: 'Crown Shoot' },
  { id: 2, emoji: '🔥', category: 'boudoir', label: 'Red Series' },
  { id: 3, emoji: '✨', category: 'editorial', label: 'Sparkle Edit' },
  { id: 4, emoji: '💋', category: 'boudoir', label: 'Lips' },
  { id: 5, emoji: '🌸', category: 'glamour', label: 'Spring Set' },
  { id: 6, emoji: '💜', category: 'editorial', label: 'Purple Haze' },
  { id: 7, emoji: '🖤', category: 'boudoir', label: 'Dark Mood' },
  { id: 8, emoji: '🌹', category: 'glamour', label: 'Rose Garden' },
  { id: 9, emoji: '💫', category: 'editorial', label: 'Cosmic' },
  { id: 10, emoji: '🎀', category: 'playful', label: 'Pink Vibes' },
  { id: 11, emoji: '🦋', category: 'playful', label: 'Butterfly' },
  { id: 12, emoji: '💎', category: 'glamour', label: 'Diamond' },
];

const exclusiveItems = [
  { id: 'e1', emoji: '🔐', category: 'exclusive', label: 'VIP Set 1' },
  { id: 'e2', emoji: '💗', category: 'exclusive', label: 'VIP Set 2' },
  { id: 'e3', emoji: '🌙', category: 'exclusive', label: 'VIP Set 3' },
];

const albums = ['all', 'boudoir', 'glamour', 'editorial', 'playful'];

export default function PortfolioPage() {
  const [selectedAlbum, setSelectedAlbum] = useState('all');
  const { isSubscriber } = useAuth();

  const dbPhotos = (() => { try { return JSON.parse(localStorage.getItem('tk_portfolio') || '[]'); } catch { return []; } })();
  const filtered = selectedAlbum === 'all' ? portfolioItems : portfolioItems.filter(p => p.category === selectedAlbum);

  return (
    <section className="min-h-screen pt-28 pb-20 px-4 md:px-6 page-enter">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="font-sans text-xs tracking-[0.5em] text-pink-500 font-medium">002</span>
          <h2 className="font-display text-7xl md:text-8xl tracking-wider gradient-text mt-2 glow-text">PORTFOLIO</h2>
          <p className="font-serif italic text-gray-500 mt-2">My Work</p>
        </div>

        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {albums.map(album => (
            <button key={album} onClick={() => setSelectedAlbum(album)}
              className={`px-4 py-2 rounded-full font-sans text-sm capitalize transition-all ${selectedAlbum === album ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg' : 'bg-white border border-pink-200 text-gray-600 hover:border-pink-400'}`}>
              {album}
            </button>
          ))}
          {isSubscriber && (
            <button onClick={() => setSelectedAlbum('exclusive')}
              className={`px-4 py-2 rounded-full font-sans text-sm transition-all flex items-center gap-1 ${selectedAlbum === 'exclusive' ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg' : 'bg-amber-50 border border-amber-300 text-amber-700 hover:border-amber-500'}`}>
              <Crown className="w-3 h-3" /> Exclusive
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {selectedAlbum !== 'exclusive' && filtered.map(item => (
            <div key={item.id} className="group relative aspect-square glass-card rounded-2xl overflow-hidden hover-lift cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-200 via-purple-200 to-rose-200 flex items-center justify-center">
                <span className="text-6xl group-hover:scale-125 transition-transform duration-300">{item.emoji}</span>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-end">
                <div className="w-full p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-white text-sm font-sans font-medium bg-black/50 px-3 py-1 rounded-full">{item.label}</span>
                </div>
              </div>
            </div>
          ))}

          {selectedAlbum === 'exclusive' && isSubscriber && exclusiveItems.map(item => (
            <div key={item.id} className="group relative aspect-square glass-card rounded-2xl overflow-hidden hover-lift cursor-pointer border-2 border-amber-300">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-100 via-orange-100 to-rose-100 flex items-center justify-center">
                <span className="text-6xl">{item.emoji}</span>
              </div>
              <div className="absolute top-2 right-2">
                <span className="bg-amber-500 text-white text-[10px] px-2 py-0.5 rounded-full font-sans">EXCLUSIVE</span>
              </div>
            </div>
          ))}

          {dbPhotos.filter(p => selectedAlbum === 'all' || p.album === selectedAlbum).map(photo => (
            <div key={photo.id} className="group relative aspect-square glass-card rounded-2xl overflow-hidden hover-lift">
              <img src={photo.url} alt="" className="w-full h-full object-cover" onError={(e) => { e.target.style.display='none'; }} />
              <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center -z-10">
                <Camera className="w-8 h-8 text-pink-400" />
              </div>
            </div>
          ))}
        </div>

        {!isSubscriber && (
          <div className="mt-12 glass-card-strong rounded-3xl p-8 text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-display text-2xl tracking-wider text-gray-800 mb-2">EXCLUSIVE CONTENT</h3>
            <p className="font-sans text-gray-500 mb-4">Subscribe to the Diva Inner Circle to unlock exclusive portfolio photos</p>
            <Link to="/subscribe" className="gradient-btn px-6 py-3 inline-flex items-center gap-2">
              <Crown className="w-4 h-4" /> SUBSCRIBE TO UNLOCK
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
