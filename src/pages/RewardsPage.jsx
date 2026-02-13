import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Crown, Sparkles, Lock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { pointsRules, rewardTiers, redeemableRewards } from '../data/rewardTiers';
import AuthModal from '../components/auth/AuthModal';

export default function RewardsPage() {
  const { user, isLoggedIn, isSubscriber, deductPoints } = useAuth();
  const toast = useToast();
  const [showAuth, setShowAuth] = useState(false);

  const handleRedeem = (reward) => {
    if (!isLoggedIn) { setShowAuth(true); return; }
    if (deductPoints(reward.points, `Redeem: ${reward.name}`)) {
      toast.success(`Redeemed: ${reward.name}! You'll receive a confirmation soon.`);
    } else {
      toast.error(`You need ${reward.points - (user?.points || 0)} more points`);
    }
  };

  const currentTier = rewardTiers.slice().reverse().find(t => (user?.points || 0) >= t.minPoints);

  return (
    <section className="min-h-screen pt-28 pb-20 px-4 md:px-6 page-enter">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="font-display text-7xl md:text-8xl tracking-wider gradient-text glow-text">REWARDS</h2>
          <p className="font-serif italic text-gray-500 mt-2">Diva Loyalty Program</p>
        </div>

        {isSubscriber && (
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-4 mb-6 text-center text-white">
            <span className="font-display text-xl tracking-wider">2X POINTS ACTIVE</span>
            <p className="font-sans text-xs text-white/80">Diva Inner Circle members earn double on everything!</p>
          </div>
        )}

        {isLoggedIn ? (
          <div className="glass-card-strong rounded-3xl p-8 mb-8 text-center">
            <div className="w-24 h-24 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-pink">
              <Award className="w-12 h-12 text-white" />
            </div>
            <p className="font-display text-7xl gradient-text mb-2">{user?.points || 0}</p>
            <p className="font-sans text-gray-500">Loyalty Points</p>
            {currentTier && (
              <span className={`inline-block mt-2 px-4 py-1 rounded-full bg-gradient-to-r ${currentTier.color} text-white font-display text-sm tracking-wider`}>
                {currentTier.tier}
              </span>
            )}
          </div>
        ) : (
          <div className="glass-card-strong rounded-3xl p-8 mb-8 text-center">
            <Lock className="w-10 h-10 text-pink-400 mx-auto mb-4" />
            <p className="font-sans text-gray-500 mb-4">Sign in to view your points and earn rewards!</p>
            <button onClick={() => setShowAuth(true)} className="gradient-btn px-6 py-2 text-sm">Sign In</button>
          </div>
        )}

        <div className="glass-card rounded-3xl p-8 mb-8">
          <h3 className="font-display text-2xl tracking-wider gradient-text mb-6 text-center">HOW TO EARN POINTS</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {pointsRules.map((rule, i) => (
              <div key={i} className="text-center p-4 bg-white rounded-xl">
                <span className="text-3xl block mb-2">{rule.icon}</span>
                <span className="font-display text-xl text-pink-600 block">+{rule.points}</span>
                <span className="font-sans text-xs text-gray-500">{rule.action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-3xl p-8 mb-8">
          <h3 className="font-display text-2xl tracking-wider gradient-text mb-6 text-center">REWARD TIERS</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {rewardTiers.map((tier, i) => {
              const achieved = (user?.points || 0) >= tier.minPoints;
              return (
                <div key={i} className={`rounded-xl p-4 text-center border-2 transition-all ${achieved ? 'border-pink-400 bg-pink-50' : 'border-gray-200'}`}>
                  <div className={`w-10 h-10 bg-gradient-to-r ${tier.color} rounded-full mx-auto mb-2 flex items-center justify-center`}>
                    {achieved ? <Crown className="w-5 h-5 text-white" /> : <Lock className="w-4 h-4 text-white/70" />}
                  </div>
                  <p className="font-display text-sm tracking-wider">{tier.tier}</p>
                  <p className="font-sans text-[10px] text-gray-500 mt-1">{tier.minPoints} pts</p>
                  <p className="font-sans text-xs text-gray-500 mt-1">{tier.reward}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-8">
          <h3 className="font-display text-3xl tracking-wider gradient-text mb-2 text-center">REDEEM YOUR POINTS</h3>
          <p className="font-sans text-gray-500 mb-8 text-center">Use your points for exclusive experiences</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {redeemableRewards.map((reward, i) => {
              const canRedeem = isLoggedIn && (user?.points || 0) >= reward.points;
              return (
                <div key={i} className="glass-card rounded-2xl p-5 hover-lift">
                  <div className="flex items-start gap-3">
                    <div className={`w-12 h-12 bg-gradient-to-br ${reward.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <span className="text-2xl">{reward.icon}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-display text-lg tracking-wider text-gray-800">{reward.name}</h4>
                      <p className="font-sans text-xs text-gray-500 mb-2">{reward.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="font-display text-lg text-pink-600">{reward.points.toLocaleString()} pts</span>
                        <button onClick={() => handleRedeem(reward)}
                          className={`px-3 py-1 rounded-lg font-sans text-xs ${canRedeem ? 'gradient-btn' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}>
                          {canRedeem ? 'REDEEM' : 'LOCKED'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {!isSubscriber && isLoggedIn && (
          <div className="glass-card-strong rounded-3xl p-8 text-center">
            <Crown className="w-10 h-10 text-amber-500 mx-auto mb-3" />
            <h3 className="font-display text-2xl tracking-wider text-gray-800 mb-2">EARN 2X FASTER</h3>
            <p className="font-sans text-gray-500 mb-4">Diva Inner Circle members earn double points on everything</p>
            <Link to="/subscribe" className="gradient-btn px-6 py-3 inline-block text-sm">SUBSCRIBE NOW</Link>
          </div>
        )}
      </div>
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </section>
  );
}
