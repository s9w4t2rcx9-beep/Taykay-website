export const TIME_SLOTS = [
  '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM',
  '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'
];

export const NAV_ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/booking', label: 'Booking' },
  { path: '/podcast', label: 'Podcast' },
  { path: '/shop', label: 'Shop' },
  { path: '/tayi', label: 'TAY-I' },
  { path: '/rewards', label: 'Rewards' },
  { path: '/contact', label: 'Contact' },
];

export const OWNER_PHONE = '+12183550792';
export const OWNER_EMAILS = ['tmkehtel@gmail.com', 'owner@taykay.xxx'];
export const ADMIN_EMAIL = 'admin@taykay.xxx';
export const ADMIN_PASSWORD = 'DivaAdmin2026';
export const SUBSCRIPTION_PRICE = 100;
export const POINTS_MULTIPLIER_SUBSCRIBER = 2;

export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export function formatFullDate(date) {
  return new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
}

export function formatPrice(cents) {
  return '$' + (cents / 100).toLocaleString();
}
