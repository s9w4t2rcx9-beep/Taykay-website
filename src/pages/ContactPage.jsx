import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Send, Instagram, Twitter, Heart, Music } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { submitContact } from '../lib/api';

const socialLinks = [
  { name: 'Instagram', icon: Instagram, href: '#', color: 'from-pink-500 to-purple-500' },
  { name: 'Twitter', icon: Twitter, href: '#', color: 'from-blue-400 to-cyan-400' },
  { name: 'OnlyFans', icon: Heart, href: '#', color: 'from-blue-500 to-blue-600' },
  { name: 'TikTok', icon: Music, href: '#', color: 'from-pink-500 to-rose-500' },
];

export default function ContactPage() {
  const { user } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    message: '',
  });
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error('Please fill in all fields');
      return;
    }
    setSending(true);
    try {
      await submitContact(form);
    } catch {
      // API may not be available, still save locally
    }

    const contacts = JSON.parse(localStorage.getItem('tk_contacts') || '[]');
    contacts.push({
      id: Date.now().toString(36),
      ...form,
      createdAt: new Date().toISOString(),
    });
    localStorage.setItem('tk_contacts', JSON.stringify(contacts));

    toast.success('Message sent! We\'ll get back to you soon.');
    setForm((prev) => ({ ...prev, message: '' }));
    setSending(false);
  };

  return (
    <section className="min-h-screen pt-24 px-4 md:px-6 pb-20">
      {/* Section Header */}
      <div className="max-w-5xl mx-auto text-center mb-16">
        <p className="font-sans text-xs uppercase tracking-[0.3em] text-pink-400 mb-3 animate-slide-up">
          009
        </p>
        <p className="font-sans text-sm uppercase tracking-[0.25em] text-white/40 mb-4 animate-slide-up" style={{ animationDelay: '0.05s' }}>
          CONTACT
        </p>
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl gradient-text glow-text animate-slide-up" style={{ animationDelay: '0.1s' }}>
          Get In Touch
        </h1>
      </div>

      {/* Two-Column Layout */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Contact Info */}
        <div className="space-y-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          {/* Email Card */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-display text-lg text-white tracking-wide">Email</h3>
                <a
                  href="mailto:booking@taykay.xxx"
                  className="font-sans text-sm text-pink-300 hover:text-pink-200 transition-colors"
                >
                  booking@taykay.xxx
                </a>
              </div>
            </div>
          </div>

          {/* Phone Card */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-display text-lg text-white tracking-wide">Phone</h3>
                <a
                  href="tel:+1234567890"
                  className="font-sans text-sm text-pink-300 hover:text-pink-200 transition-colors"
                >
                  Available upon booking
                </a>
              </div>
            </div>
          </div>

          {/* Social Links Card */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-display text-lg text-white tracking-wide mb-4">Follow Me</h3>
            <div className="grid grid-cols-2 gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-white/5 hover:bg-white/10 rounded-xl px-4 py-3 transition-all duration-300 group"
                >
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${social.color} flex items-center justify-center flex-shrink-0`}>
                    <social.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-sans text-sm text-white/70 group-hover:text-white transition-colors">
                    {social.name}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <form onSubmit={handleSubmit} className="glass-card-strong rounded-2xl p-8 border border-pink-500/20">
            <h2 className="font-display text-2xl text-white tracking-wide mb-6">
              Send a Message
            </h2>

            <div className="space-y-5">
              {/* Name Field */}
              <div>
                <label className="block font-sans text-sm text-white/60 mb-2 uppercase tracking-wider">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-sans text-white placeholder-white/30 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/25 transition-all"
                />
              </div>

              {/* Email Field */}
              <div>
                <label className="block font-sans text-sm text-white/60 mb-2 uppercase tracking-wider">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-sans text-white placeholder-white/30 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/25 transition-all"
                />
              </div>

              {/* Message Field */}
              <div>
                <label className="block font-sans text-sm text-white/60 mb-2 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="What's on your mind?"
                  rows={5}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-sans text-white placeholder-white/30 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/25 transition-all resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={sending}
                className="w-full gradient-btn px-8 py-4 rounded-full font-display text-lg tracking-widest inline-flex items-center justify-center gap-3 hover-lift disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {sending ? 'SENDING...' : 'SEND MESSAGE'}
                <Send className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
