import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Crown, Sparkles, Camera, ShoppingBag, MessageCircle, Mic, Gift, ArrowRight, Star, Heart, Zap } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';

const quickLinks = [
  { to: '/booking', emoji: '📸', icon: Camera, title: 'Booking', subtitle: 'Book a session', color: 'from-pink-500 to-rose-500' },
  { to: '/portfolio', emoji: '🖼️', icon: Star, title: 'Portfolio', subtitle: 'View my work', color: 'from-purple-500 to-violet-500' },
  { to: '/shop', emoji: '🛍️', icon: ShoppingBag, title: 'Shop', subtitle: 'Exclusive merch', color: 'from-fuchsia-500 to-pink-500' },
  { to: '/tayi', emoji: '🤖', icon: MessageCircle, title: 'TAY-I', subtitle: 'AI assistant', color: 'from-violet-500 to-purple-500' },
  { to: '/podcast', emoji: '🎙️', icon: Mic, title: 'Podcast', subtitle: 'Listen now', color: 'from-rose-500 to-pink-500' },
  { to: '/rewards', emoji: '💎', icon: Gift, title: 'Rewards', subtitle: 'Earn points', color: 'from-pink-500 to-fuchsia-500' },
];

const marqueeText = 'THE NOTORIOUS DIVA \u2726 BOOK NOW \u2726 EXCLUSIVE CONTENT \u2726 TAY KAY \u2726 ';

export default function HomePage() {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const toast = useToast();

  return (
    <section className="min-h-screen pt-24 px-4 md:px-6">

      {/* ===================== HERO ===================== */}
      <div className="max-w-5xl mx-auto text-center py-16 md:py-24 relative">
        {/* Decorative glow blobs */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-fuchsia-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Crown icon */}
        <div className="relative inline-block mb-6">
          <Crown className="w-16 h-16 md:w-20 md:h-20 text-pink-400 mx-auto animate-sparkle drop-shadow-[0_0_24px_rgba(236,72,153,0.5)]" />
          <Sparkles className="absolute -top-2 -right-3 w-6 h-6 text-yellow-300 animate-pulse-pink" />
          <Sparkles className="absolute -bottom-1 -left-3 w-5 h-5 text-pink-300 animate-pulse-pink" style={{ animationDelay: '0.5s' }} />
        </div>

        {/* Main heading */}
        <h1 className="font-display text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] leading-none tracking-tight gradient-text glow-text mb-4 animate-slide-up">
          TAY KAY
        </h1>

        {/* Tagline */}
        <p className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-pink-200/90 mb-3 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          The Notorious Diva
        </p>

        {/* Subtitle */}
        <p className="font-sans text-base sm:text-lg text-white/50 tracking-[0.3em] uppercase mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          Model &middot; Creator &middot; Icon
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <Link
            to="/booking"
            className="gradient-btn px-10 py-4 text-lg font-display tracking-widest rounded-full inline-flex items-center gap-2 hover-lift"
          >
            BOOK ME
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            to="/portfolio"
            className="gradient-btn-outline px-10 py-4 text-lg font-display tracking-widest rounded-full inline-flex items-center gap-2 hover-lift"
          >
            EXPLORE
            <Star className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* ===================== QUICK LINKS GRID ===================== */}
      <div className="max-w-5xl mx-auto py-12">
        <p className="text-center text-white/40 font-sans text-sm uppercase tracking-[0.25em] mb-8">
          Quick Links
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {quickLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="glass-card hover-lift group p-6 rounded-2xl transition-all duration-300 relative overflow-hidden"
            >
              {/* Gradient accent on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${link.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

              <div className="relative z-10">
                <span className="text-3xl mb-3 block">{link.emoji}</span>
                <h3 className="font-display text-xl tracking-wide text-white mb-1">
                  {link.title}
                </h3>
                <p className="font-sans text-sm text-white/50">
                  {link.subtitle}
                </p>
              </div>

              <ArrowRight className="absolute bottom-4 right-4 w-4 h-4 text-white/20 group-hover:text-pink-400 group-hover:translate-x-1 transition-all duration-300" />
            </Link>
          ))}
        </div>
      </div>

      {/* ===================== TAY-I PROMO ===================== */}
      <div className="max-w-4xl mx-auto py-12">
        <div className="glass-card-strong rounded-3xl p-8 md:p-12 relative overflow-hidden border border-pink-500/30">
          {/* Gradient border glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-purple-500/5 to-fuchsia-500/10 pointer-events-none" />
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-gradient-to-br from-pink-500 via-purple-500 to-fuchsia-500 flex items-center justify-center animate-float shadow-lg shadow-pink-500/25">
                <Sparkles className="w-12 h-12 md:w-16 md:h-16 text-white animate-sparkle" />
              </div>
            </div>

            <div className="text-center md:text-left flex-1">
              <p className="font-sans text-xs uppercase tracking-[0.3em] text-pink-400 mb-2">
                AI-Powered
              </p>
              <h2 className="font-display text-4xl md:text-5xl gradient-text mb-3">
                Meet TAY-I
              </h2>
              <p className="font-sans text-white/60 text-base md:text-lg mb-6 max-w-lg">
                Your personal AI assistant powered by the Notorious Diva herself. Ask about bookings, get style advice, or just chat. TAY-I knows everything about Tay Kay's world.
              </p>
              <Link
                to="/tayi"
                className="gradient-btn px-8 py-3 rounded-full font-display tracking-widest inline-flex items-center gap-2 hover-lift"
              >
                Chat Now
                <MessageCircle className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ===================== SUBSCRIPTION PROMO ===================== */}
      <div className="max-w-4xl mx-auto py-12">
        <div className="rounded-3xl p-8 md:p-12 relative overflow-hidden bg-gradient-to-r from-pink-600 via-purple-600 to-fuchsia-600">
          {/* Shimmer overlay */}
          <div className="absolute inset-0 animate-shimmer opacity-20 pointer-events-none" />
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 text-center">
            <Crown className="w-12 h-12 text-yellow-300 mx-auto mb-4 animate-float drop-shadow-[0_0_16px_rgba(253,224,71,0.4)]" />

            <h2 className="font-display text-4xl md:text-5xl text-white mb-2 tracking-wide">
              Diva Inner Circle
            </h2>
            <p className="font-serif italic text-lg text-white/80 mb-8">
              Unlock the full experience
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mb-8">
              {[
                { icon: Star, text: 'Exclusive Content' },
                { icon: Heart, text: '2x Reward Points' },
                { icon: Zap, text: 'Priority Booking' },
              ].map((perk) => (
                <div key={perk.text} className="flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3">
                  <perk.icon className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                  <span className="font-sans text-sm text-white">{perk.text}</span>
                </div>
              ))}
            </div>

            <Link
              to="/subscribe"
              className="inline-flex items-center gap-2 bg-white text-purple-700 font-display text-lg tracking-widest px-10 py-4 rounded-full hover:bg-white/90 transition-colors hover-lift shadow-lg shadow-black/20"
            >
              SUBSCRIBE NOW
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* ===================== MARQUEE ===================== */}
      <div className="py-12 overflow-hidden -mx-4 md:-mx-6">
        <div className="border-y border-white/10 py-4">
          <div className="animate-marquee whitespace-nowrap">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className="font-display text-2xl md:text-3xl text-white/15 tracking-[0.2em] mx-4 inline-block"
              >
                {marqueeText}
              </span>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
