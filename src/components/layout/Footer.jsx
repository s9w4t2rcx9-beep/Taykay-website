import React from 'react';
import { Link } from 'react-router-dom';
import { Crown, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-pink-100">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                <Crown className="w-4 h-4 text-white" />
              </div>
              <span className="font-display text-xl tracking-wider gradient-text">TAY KAY</span>
            </div>
            <p className="font-serif italic text-sm text-gray-500">The Notorious Diva</p>
            <p className="font-sans text-xs text-gray-400 mt-2">Model &bull; Creator &bull; Icon</p>
          </div>
          <div>
            <h4 className="font-display text-lg tracking-wider text-gray-800 mb-3">NAVIGATE</h4>
            <div className="flex flex-col gap-2">
              {[['/', 'Home'], ['/about', 'About'], ['/portfolio', 'Portfolio'], ['/booking', 'Book Me']].map(([to, label]) => (
                <Link key={to} to={to} className="font-sans text-sm text-gray-500 hover:text-pink-600 transition-colors">{label}</Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display text-lg tracking-wider text-gray-800 mb-3">EXPLORE</h4>
            <div className="flex flex-col gap-2">
              {[['/shop', 'Shop'], ['/podcast', 'Podcast'], ['/tayi', 'TAY-I'], ['/rewards', 'Rewards']].map(([to, label]) => (
                <Link key={to} to={to} className="font-sans text-sm text-gray-500 hover:text-pink-600 transition-colors">{label}</Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display text-lg tracking-wider text-gray-800 mb-3">CONNECT</h4>
            <div className="flex flex-col gap-2">
              <Link to="/contact" className="font-sans text-sm text-gray-500 hover:text-pink-600 transition-colors">Contact</Link>
              <Link to="/subscribe" className="font-sans text-sm text-gray-500 hover:text-pink-600 transition-colors">Subscribe</Link>
              <Link to="/wishlist" className="font-sans text-sm text-gray-500 hover:text-pink-600 transition-colors">Wishlist</Link>
              <Link to="/news" className="font-sans text-sm text-gray-500 hover:text-pink-600 transition-colors">News</Link>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-pink-100 text-center">
          <p className="font-sans text-xs text-gray-400">
            &copy; {new Date().getFullYear()} Tay Kay &mdash; The Notorious Diva. All rights reserved.
          </p>
          <p className="font-sans text-xs text-gray-300 mt-1 flex items-center justify-center gap-1">
            Made with <Heart className="w-3 h-3 text-pink-400 fill-pink-400" /> at taykay.xxx
          </p>
        </div>
      </div>
    </footer>
  );
}
