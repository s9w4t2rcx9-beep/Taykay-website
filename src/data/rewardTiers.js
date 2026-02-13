export const pointsRules = [
  { points: 50, action: 'Sign Up Bonus', icon: '🎉' },
  { points: 10, action: 'Per $100 Booking', icon: '📅' },
  { points: 25, action: 'Per Wishlist Gift', icon: '🎁' },
  { points: 5, action: 'Per Shop Purchase', icon: '🛍️' },
  { points: 15, action: 'Referral', icon: '👯' },
  { points: 20, action: 'Review/Testimonial', icon: '⭐' },
  { points: 100, action: 'VIP Subscription Bonus', icon: '👑' },
];

export const rewardTiers = [
  { tier: 'BRONZE', minPoints: 100, reward: '5% off next booking', color: 'from-amber-600 to-amber-400' },
  { tier: 'SILVER', minPoints: 250, reward: 'Priority booking access', color: 'from-gray-400 to-gray-300' },
  { tier: 'GOLD', minPoints: 500, reward: 'Free 30-min session add-on', color: 'from-yellow-500 to-yellow-300' },
  { tier: 'PLATINUM', minPoints: 1000, reward: 'VIP status + exclusive content', color: 'from-purple-500 to-pink-400' },
  { tier: 'DIAMOND', minPoints: 2500, reward: 'Free session + lifetime VIP', color: 'from-cyan-400 to-blue-400' },
];

export const redeemableRewards = [
  { name: 'Priority Booking', points: 400, icon: '⚡', description: 'Skip the line for 1 booking', color: 'from-cyan-500 to-blue-500' },
  { name: 'Signed Polaroid', points: 500, icon: '🖼️', description: 'Personalized signed photo mailed to you', color: 'from-amber-500 to-orange-500' },
  { name: 'Birthday Shoutout Video', points: 600, icon: '🎂', description: 'Custom birthday message video', color: 'from-pink-400 to-rose-400' },
  { name: 'Voice Call (30 min)', points: 800, icon: '📞', description: 'Private phone call', color: 'from-rose-500 to-pink-500' },
  { name: 'Exclusive Content Bundle', points: 1000, icon: '🔥', description: 'Unreleased photos & videos', color: 'from-orange-500 to-red-500' },
  { name: 'Gaming Session (1 hr)', points: 1200, icon: '🎮', description: 'Online gaming date', color: 'from-indigo-500 to-purple-500' },
  { name: 'Dinner Date', points: 1500, icon: '🍽️', description: 'Intimate dinner experience', color: 'from-purple-500 to-pink-500' },
  { name: 'FaceTime Show (15 min)', points: 1600, icon: '📱', description: 'Private video call experience', color: 'from-pink-500 to-rose-500' },
  { name: 'Custom Video Request', points: 3500, icon: '🎬', description: 'Personalized video made for you', color: 'from-fuchsia-500 to-pink-500' },
];

export const wishlistItems = [
  { name: 'Designer Heels', price: '$200-$400', emoji: '👠', link: '#' },
  { name: 'Luxury Bag', price: '$300-$600', emoji: '👜', link: '#' },
  { name: 'Fine Jewelry', price: '$150-$500', emoji: '💎', link: '#' },
  { name: 'Designer Dress', price: '$400-$800+', emoji: '👗', link: '#' },
  { name: 'Spa Gift Card', price: '$100-$300', emoji: '🧖', link: '#' },
  { name: 'Tech & Gadgets', price: '$200-$500', emoji: '📱', link: '#' },
];
