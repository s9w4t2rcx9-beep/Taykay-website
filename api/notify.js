import { sendSMS } from './_lib/telnyx.js';
import { sendEmail, bookingEmailHTML, orderEmailHTML } from './_lib/resend.js';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const data = req.body;
    const results = { sms: null, email: null };

    if (data.type === 'booking') {
      results.sms = await sendSMS(`🔥 New Booking!\nRef: ${data.reference}\nClient: ${data.clientName}\nDate: ${data.bookingDate} at ${data.bookingTime}\nDuration: ${data.duration}\nLocation: ${data.location}\nTotal: $${data.totalCents / 100}\n- taykay.xxx`);
      results.email = await sendEmail({ subject: `New Booking: ${data.reference} - ${data.clientName}`, html: bookingEmailHTML(data) });
    } else if (data.type === 'order') {
      results.sms = await sendSMS(`🛍️ New Order!\nRef: ${data.reference}\nClient: ${data.clientName}\nType: ${data.orderType}\nTotal: $${data.totalCents / 100}\n- taykay.xxx`);
      results.email = await sendEmail({ subject: `New Order: ${data.reference} - $${data.totalCents / 100}`, html: orderEmailHTML(data) });
    }

    return res.status(200).json({ success: true, results });
  } catch (error) {
    console.error('Notification error:', error);
    return res.status(500).json({ error: 'Failed to send notifications' });
  }
}
