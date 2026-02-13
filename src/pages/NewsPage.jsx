import React from 'react';
import { Sparkles, Calendar } from 'lucide-react';

export default function NewsPage() {
  const news = (() => {
    try { return JSON.parse(localStorage.getItem('tk_news') || '[]').sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); }
    catch { return []; }
  })();

  return (
    <section className="min-h-screen pt-28 pb-20 px-4 md:px-6 page-enter">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-7xl md:text-8xl tracking-wider gradient-text glow-text">NEWS</h2>
          <p className="font-serif italic text-gray-500 mt-2">Latest Updates</p>
        </div>

        {news.length === 0 ? (
          <div className="glass-card-strong rounded-3xl p-12 text-center">
            <Sparkles className="w-12 h-12 text-pink-400 mx-auto mb-4 animate-sparkle" />
            <h3 className="font-display text-2xl tracking-wider text-gray-800 mb-2">STAY TUNED</h3>
            <p className="font-sans text-gray-500">No news yet — check back soon for the latest updates!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {news.map(post => (
              <article key={post.id} className="glass-card rounded-2xl p-6 hover-lift">
                <h3 className="font-display text-2xl tracking-wider text-gray-800 mb-2">{post.title}</h3>
                <p className="font-sans text-gray-600 leading-relaxed">{post.content}</p>
                <div className="flex items-center gap-2 mt-4 text-gray-400">
                  <Calendar className="w-4 h-4" />
                  <span className="font-sans text-xs">{new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
