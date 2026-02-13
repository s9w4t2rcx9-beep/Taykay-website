import { sendSMS } from './_lib/telnyx.js';
import { sendEmail, contactEmailHTML } from './_lib/resend.js';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) return res.status(400).json({ error: 'All fields required' });

    await sendSMS(`📩 New message from ${name} (${email}): "${message.substring(0, 100)}" - taykay.xxx`);
    await sendEmail({ subject: `Contact Form: ${name}`, html: contactEmailHTML({ name, email, message }) });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Contact error:', error);
    return res.status(500).json({ error: 'Failed to send message' });
  }
}
