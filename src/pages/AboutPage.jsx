import React from 'react';
import { Link } from 'react-router-dom';
import { Crown, ArrowRight, Calendar, Clock, Camera, Users } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';

const stats = [
  { icon: Calendar, label: 'Established', value: 'Est. 2020', color: 'text-pink-400' },
  { icon: Clock, label: 'Experience', value: '5+ Years', color: 'text-purple-400' },
  { icon: Camera, label: 'Photo Shoots', value: '200+', color: 'text-fuchsia-400' },
  { icon: Users, label: 'Followers', value: '50K+', color: 'text-rose-400' },
];

export default function AboutPage() {
  const { isLoggedIn } = useAuth();
  const toast = useToast();

  return (
    <section className="min-h-screen pt-24 px-4 md:px-6">
      <div className="max-w-4xl mx-auto py-12 md:py-20">

        {/* ===================== SECTION HEADER ===================== */}
        <div className="mb-16 animate-slide-up">
          <p className="font-display text-7xl md:text-8xl text-white/5 leading-none select-none">
            001
          </p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl gradient-text glow-text -mt-8 md:-mt-10 tracking-wide">
            ABOUT ME
          </h1>
          <p className="font-serif italic text-xl md:text-2xl text-pink-200/70 mt-2">
            The Story
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full mt-4" />
        </div>

        {/* ===================== PROFILE + BIO ===================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-start mb-20">

          {/* Profile image placeholder */}
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="aspect-[3/4] rounded-2xl bg-gradient-to-br from-pink-500/40 via-purple-500/30 to-fuchsia-500/40 flex items-center justify-center relative overflow-hidden group hover-lift transition-all duration-500">
              {/* Decorative elements */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-pink-500/20 blur-xl" />
              <div className="absolute bottom-8 left-6 w-20 h-20 rounded-full bg-purple-500/20 blur-xl" />

              <span className="text-8xl md:text-9xl relative z-10 drop-shadow-2xl group-hover:scale-110 transition-transform duration-500">
                👑
              </span>

              {/* Corner accent */}
              <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-pink-500/30 rounded-tl-2xl" />
              <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-purple-500/30 rounded-br-2xl" />
            </div>
          </div>

          {/* Bio text */}
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center gap-3 mb-6">
              <Crown className="w-6 h-6 text-pink-400" />
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-pink-400">
                Tay Kay | The Notorious Diva
              </span>
            </div>

            <div className="space-y-5">
              <p className="font-serif italic text-lg md:text-xl text-white/80 leading-relaxed">
                Since 2020, I've been redefining what it means to be a modern creator. What started as a passion for self-expression has blossomed into a full creative empire spanning modeling, content creation, and digital artistry.
              </p>

              <p className="font-serif italic text-lg md:text-xl text-white/80 leading-relaxed">
                I believe every shoot tells a story, every frame captures a feeling, and every interaction should leave you wanting more. My work blends glamour with authenticity -- bold, unapologetic, and always on my own terms.
              </p>

              <p className="font-serif italic text-lg md:text-xl text-white/80 leading-relaxed">
                Whether it's boudoir, editorial, or something uniquely daring, I bring the same fierce energy and attention to detail. This isn't just modeling -- it's an experience, curated by the Notorious Diva herself.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <div className="w-12 h-[2px] bg-gradient-to-r from-pink-500 to-transparent" />
              <p className="font-sans text-sm text-white/40 italic">
                "Be bold. Be beautiful. Be notorious."
              </p>
            </div>
          </div>
        </div>

        {/* ===================== STATS GRID ===================== */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-2xl p-6 text-center hover-lift transition-all duration-300 group"
            >
              <stat.icon className={`w-7 h-7 ${stat.color} mx-auto mb-3 group-hover:scale-110 transition-transform duration-300`} />
              <p className="font-display text-2xl md:text-3xl text-white tracking-wide mb-1">
                {stat.value}
              </p>
              <p className="font-sans text-xs uppercase tracking-[0.2em] text-white/40">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* ===================== CTA ===================== */}
        <div className="text-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <Link
            to="/booking"
            className="gradient-btn px-10 py-4 rounded-full font-display text-lg tracking-widest inline-flex items-center gap-2 hover-lift"
          >
            Book a Session
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

      </div>
    </section>
  );
}
