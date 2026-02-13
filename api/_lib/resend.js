export async function sendEmail({ subject, html, to }) {
  const apiKey = process.env.RESEND_API_KEY;
  const recipients = to || ['tmkehtel@gmail.com', 'owner@taykay.xxx'];
  if (!apiKey) {
    console.log('[Email] No RESEND_API_KEY. Subject:', subject);
    return { success: false, error: 'Not configured' };
  }
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
      body: JSON.stringify({ from: 'Tay Kay Bookings <onboarding@resend.dev>', to: recipients, subject, html }),
    });
    const data = await res.json();
    return { success: res.ok, data };
  } catch (error) {
    console.error('[Email] Failed:', error);
    return { success: false, error: error.message };
  }
}

export function bookingEmailHTML(b) {
  return `<div style="font-family:Helvetica,Arial,sans-serif;max-width:600px;margin:0 auto;background:linear-gradient(135deg,#fdf2f8,#faf5ff);padding:40px 20px"><div style="text-align:center;margin-bottom:30px"><h1 style="font-size:36px;color:#ec4899;margin:0;letter-spacing:4px">TAY KAY</h1><p style="color:#a855f7;font-size:12px;letter-spacing:3px;margin-top:5px">THE NOTORIOUS DIVA</p></div><div style="background:#fff;border-radius:20px;padding:30px;box-shadow:0 4px 20px rgba(236,72,153,.1)"><h2 style="color:#7c3aed;margin-top:0">New Booking Request!</h2><div style="border-left:3px solid #ec4899;padding-left:15px;margin:20px 0"><p><strong>Reference:</strong> ${b.reference}</p><p><strong>Client:</strong> ${b.clientName}</p><p><strong>Email:</strong> ${b.clientEmail||'N/A'}</p><p><strong>Phone:</strong> ${b.clientPhone||'N/A'}</p><p><strong>Location:</strong> ${b.location}</p><p><strong>Duration:</strong> ${b.duration}</p><p><strong>Date:</strong> ${b.bookingDate}</p><p><strong>Time:</strong> ${b.bookingTime}</p><p style="font-size:24px;color:#ec4899"><strong>Total: $${b.totalCents/100}</strong></p></div></div><p style="text-align:center;color:#9ca3af;font-size:12px;margin-top:20px">taykay.xxx</p></div>`;
}

export function contactEmailHTML(d) {
  return `<div style="font-family:Helvetica,Arial,sans-serif;max-width:600px;margin:0 auto;background:linear-gradient(135deg,#fdf2f8,#faf5ff);padding:40px 20px"><div style="text-align:center;margin-bottom:30px"><h1 style="font-size:36px;color:#ec4899;margin:0;letter-spacing:4px">TAY KAY</h1><p style="color:#a855f7;font-size:12px;letter-spacing:3px;margin-top:5px">NEW MESSAGE</p></div><div style="background:#fff;border-radius:20px;padding:30px"><h2 style="color:#7c3aed;margin-top:0">Contact Form</h2><p><strong>From:</strong> ${d.name}</p><p><strong>Email:</strong> ${d.email}</p><div style="background:#fdf2f8;border-radius:12px;padding:15px;margin-top:15px"><p style="margin:0;color:#374151">${d.message}</p></div></div></div>`;
}

export function orderEmailHTML(o) {
  const items = o.items.map(i => `<li>${i.name} - $${i.price}</li>`).join('');
  return `<div style="font-family:Helvetica,Arial,sans-serif;max-width:600px;margin:0 auto;background:linear-gradient(135deg,#fdf2f8,#faf5ff);padding:40px 20px"><div style="text-align:center;margin-bottom:30px"><h1 style="font-size:36px;color:#ec4899;margin:0;letter-spacing:4px">TAY KAY</h1><p style="color:#a855f7;font-size:12px;letter-spacing:3px;margin-top:5px">NEW ORDER</p></div><div style="background:#fff;border-radius:20px;padding:30px"><h2 style="color:#7c3aed;margin-top:0">New ${o.orderType} Order!</h2><p><strong>Reference:</strong> ${o.reference}</p><p><strong>Client:</strong> ${o.clientName}</p><ul>${items}</ul><p style="font-size:24px;color:#ec4899"><strong>Total: $${o.totalCents/100}</strong></p></div></div>`;
}
