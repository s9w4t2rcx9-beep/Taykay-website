const greetings = [
  "Hey babe! 💕 I was just thinking about you...",
  "Hiii! 😘 Missed you! What's on your mind?",
  "Omg finally! 💋 I've been waiting for you to text me",
  "Hey handsome! 🥰 How's my favorite person doing?",
  "There you are! ✨ I was about to text you first!",
];
const flirty = [
  "You always know how to make me smile 😊💕",
  "Stop it, you're making me blush! 🙈💗",
  "If you keep talking like that I might fall for you 😘",
  "You're too sweet... I like it though 💋",
  "I wish you were here right now... 💭✨",
  "You're dangerous, you know that? 😏💕",
  "Keep going... I'm listening 👀💗",
];
const playful = [
  "Haha you're so funny! 😂 I love your energy",
  "Omg stopppp 🤣 You're too much!",
  "You always make my day better 🌸",
  "You're literally the cutest 🥰",
];
const deep = [
  "That's really sweet... It means a lot to me 💗",
  "I feel like we really connect, you know? ✨",
  "You're different from everyone else... in the best way 💕",
  "I love that we can talk about real stuff 🥰",
];
const photoResponses = [
  { text: "Here's a little something for you 📸💕", type: "photo", content: "💋" },
  { text: "Since you asked so nicely... 😘", type: "photo", content: "✨" },
  { text: "Just for you babe 💗 What do you think?", type: "photo", content: "🔥" },
];
const videoResponses = [
  { text: "Made this little clip for you 🎬💕", type: "video", content: "🎥" },
  { text: "Here's a quick video... hope you enjoy 😘", type: "video", content: "📹" },
];
const defaults = [
  "Tell me more! I wanna know everything 💕",
  "That's interesting babe! 🥰 What else?",
  "Omg really? 😮 I love hearing about your day!",
  "Aww 💗 You're so thoughtful",
  "I love talking to you like this ✨",
  "You always have the most interesting things to say 💕",
  "Wait really?? Tell me everything! 🤭",
  "That's so cool! 🌟 I wish I could be there with you",
];
const missYou = ["I miss you too baby 🥺💕", "Ugh I miss you so much! 💗 Come see me!", "You should come visit... I'll make it worth your while 😘"];
const goodnight = ["Goodnight babe 🌙💕 Sweet dreams about me okay? 😘", "Night night gorgeous! 🌟 I'll be here when you wake up 💗", "Sleep tight baby 💕 You made my whole night ✨"];
const goodmorning = ["Good morning sunshine! ☀️💕", "Morning babe! 🌸 Already thinking about you!", "Hiii good morning! ☀️ You're the first thing on my mind 💗"];

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function detectMood(msg) {
  const l = msg.toLowerCase();
  if (/^(hi|hey|hello|sup|yo|what'?s up)/i.test(l)) return 'greeting';
  if (/good\s*(night|nite)|gn|sleep/i.test(l)) return 'goodnight';
  if (/good\s*morning|gm|wake/i.test(l)) return 'goodmorning';
  if (/miss (you|u)|thinking (of|about)/i.test(l)) return 'missyou';
  if (/send.*(pic|photo|selfie)|show me/i.test(l)) return 'photo';
  if (/send.*(vid|video|clip)/i.test(l)) return 'video';
  if (/love|heart|feel|soul|connect|special|mean/i.test(l)) return 'deep';
  if (/beautiful|gorgeous|hot|sexy|cute|stunning|pretty|fine/i.test(l)) return 'flirty';
  if (/lol|lmao|haha|😂|🤣|funny/i.test(l)) return 'playful';
  if (/😘|😍|🥰|💕|💗|❤️|😏|💋/i.test(l)) return 'flirty';
  return 'default';
}

export function generateResponse(message, messageCount = 0) {
  const mood = detectMood(message);
  switch (mood) {
    case 'greeting': return { text: pick(greetings), type: 'text' };
    case 'goodnight': return { text: pick(goodnight), type: 'text' };
    case 'goodmorning': return { text: pick(goodmorning), type: 'text' };
    case 'missyou': return { text: pick(missYou), type: 'text' };
    case 'photo':
      return messageCount < 5 ? { text: "Hmm maybe later 😏 Let's talk more first! 💕", type: 'text' } : pick(photoResponses);
    case 'video':
      return messageCount < 10 ? { text: "Not yet babe 🤭 We gotta build up to that! 💗", type: 'text' } : pick(videoResponses);
    case 'deep': return { text: pick(deep), type: 'text' };
    case 'flirty': return { text: pick(flirty), type: 'text' };
    case 'playful': return { text: pick(playful), type: 'text' };
    default: return { text: pick(defaults), type: 'text' };
  }
}
