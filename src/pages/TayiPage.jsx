import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Crown, Lock, Send, MessageCircle, Camera, Video, Sparkles } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { generateResponse } from '../components/tayi/TayiEngine';
import AuthModal from '../components/auth/AuthModal';

const STORAGE_KEY = 'tk_tayi_chats';

export default function TayiPage() {
  const { user, isLoggedIn, isSubscriber } = useAuth();
  const [showAuth, setShowAuth] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!user) return;
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      const userChat = saved[user.id] || [];
      if (userChat.length === 0) {
        userChat.push({ id: '0', role: 'tayi', text: "Hey babe! 💕 Welcome to TAY-I! I'm your personal AI companion. Think of me as your bestie who's always here for you. How are you doing today? 😘", type: 'text', timestamp: new Date().toISOString() });
        saved[user.id] = userChat;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      }
      setMessages(userChat);
    } catch { setMessages([]); }
  }, [user]);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages, isTyping]);

  const saveMessages = (msgs) => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      saved[user.id] = msgs;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {}
  };

  const sendMessage = () => {
    if (!input.trim() || isTyping) return;
    const userMsg = { id: Date.now().toString(), role: 'user', text: input.trim(), type: 'text', timestamp: new Date().toISOString() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    saveMessages(newMessages);
    setInput('');
    setIsTyping(true);

    const delay = 1000 + Math.random() * 2000;
    setTimeout(() => {
      const response = generateResponse(userMsg.text, newMessages.filter(m => m.role === 'user').length);
      const tayiMsg = { id: (Date.now() + 1).toString(), role: 'tayi', text: response.text, type: response.type, content: response.content, timestamp: new Date().toISOString() };
      const updated = [...newMessages, tayiMsg];
      setMessages(updated);
      saveMessages(updated);
      setIsTyping(false);
    }, delay);
  };

  if (!isLoggedIn) {
    return (
      <section className="min-h-screen pt-28 pb-20 px-4 flex items-center justify-center">
        <div className="glass-card-strong rounded-3xl p-8 text-center max-w-md">
          <Lock className="w-12 h-12 text-pink-400 mx-auto mb-4" />
          <h2 className="font-display text-3xl tracking-wider gradient-text mb-2">TAY-I</h2>
          <p className="font-sans text-gray-500 mb-4">Sign in to chat with TAY-I</p>
          <button onClick={() => setShowAuth(true)} className="gradient-btn px-6 py-2 text-sm">Sign In</button>
          {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
        </div>
      </section>
    );
  }

  if (!isSubscriber) {
    return (
      <section className="min-h-screen pt-28 pb-20 px-4 md:px-6 page-enter">
        <div className="max-w-lg mx-auto">
          <div className="glass-card-strong rounded-3xl p-8 text-center">
            <div className="w-24 h-24 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-pink">
              <span className="text-4xl">👑</span>
            </div>
            <h2 className="font-display text-4xl tracking-wider gradient-text mb-2">MEET TAY-I</h2>
            <p className="font-serif italic text-purple-600 mb-4">Your AI Companion</p>
            <p className="font-sans text-gray-500 mb-6">Your personal AI companion with the personality of the Notorious Diva herself. Text, receive photos, video clips, and more.</p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {[{ icon: MessageCircle, label: 'Text Chat' }, { icon: Camera, label: 'Photo Sharing' }, { icon: Video, label: 'Video Clips' }, { icon: Sparkles, label: 'Adapts To You' }].map((f, i) => (
                <div key={i} className="bg-pink-50 rounded-xl p-3 text-center">
                  <f.icon className="w-5 h-5 text-pink-500 mx-auto mb-1" />
                  <span className="font-sans text-xs text-gray-700">{f.label}</span>
                </div>
              ))}
            </div>
            <p className="font-sans text-sm text-gray-400 mb-4">Included with Diva Inner Circle — $100/month</p>
            <Link to="/subscribe" className="gradient-btn px-6 py-3 inline-flex items-center gap-2">
              <Crown className="w-4 h-4" /> SUBSCRIBE TO UNLOCK
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen pt-20 flex flex-col" style={{ height: '100vh' }}>
      {/* Chat Header */}
      <div className="glass-card-strong border-b border-pink-100 px-4 py-3 flex items-center gap-3 mt-16">
        <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
          <span className="text-lg">👑</span>
        </div>
        <div>
          <p className="font-display text-lg tracking-wider gradient-text">TAY-I</p>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-400 rounded-full" />
            <span className="font-sans text-xs text-gray-500">Online</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div ref={chatRef} className="flex-1 overflow-y-auto p-4 space-y-3 hide-scrollbar bg-gradient-to-b from-pink-50/50 to-white">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
            <div className={`max-w-[80%] ${msg.role === 'user'
              ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-2xl rounded-tr-sm'
              : 'bg-white border border-pink-100 text-gray-800 rounded-2xl rounded-tl-sm shadow-sm'
            } px-4 py-3`}>
              <p className="font-sans text-sm">{msg.text}</p>
              {msg.type === 'photo' && (
                <div className="mt-2 w-48 h-48 bg-gradient-to-br from-pink-200 to-purple-200 rounded-xl flex items-center justify-center">
                  <span className="text-5xl">{msg.content}</span>
                </div>
              )}
              {msg.type === 'video' && (
                <div className="mt-2 w-48 h-32 bg-gradient-to-br from-purple-200 to-pink-200 rounded-xl flex items-center justify-center relative">
                  <span className="text-4xl">{msg.content}</span>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-10 h-10 bg-white/80 rounded-full flex items-center justify-center">
                      <span className="text-pink-600 text-lg ml-0.5">▶</span>
                    </div>
                  </div>
                </div>
              )}
              <p className={`text-[10px] mt-1 ${msg.role === 'user' ? 'text-white/60' : 'text-gray-400'}`}>
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start animate-fade-in">
            <div className="bg-white border border-pink-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-pink-400 rounded-full typing-dot-1" />
                <div className="w-2 h-2 bg-pink-400 rounded-full typing-dot-2" />
                <div className="w-2 h-2 bg-pink-400 rounded-full typing-dot-3" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="glass-card-strong border-t border-pink-100 p-3">
        <div className="flex gap-2 max-w-3xl mx-auto">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder="Message TAY-I..."
            className="flex-1 px-4 py-3 rounded-xl border border-pink-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none font-sans text-sm"
          />
          <button onClick={sendMessage} disabled={!input.trim() || isTyping}
            className="w-12 h-12 gradient-btn rounded-xl flex items-center justify-center disabled:opacity-50">
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
