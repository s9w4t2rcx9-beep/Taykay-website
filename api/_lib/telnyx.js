export async function sendSMS(message) {
  const apiKey = process.env.TELNYX_API_KEY;
  const fromNumber = process.env.TELNYX_FROM_NUMBER || '+12183550792';
  if (!apiKey) {
    console.log('[SMS] No TELNYX_API_KEY. Message:', message);
    return { success: false, error: 'Not configured' };
  }
  try {
    const res = await fetch('https://api.telnyx.com/v2/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
      body: JSON.stringify({ from: fromNumber, to: '+12183550792', text: message }),
    });
    const data = await res.json();
    return { success: res.ok, data };
  } catch (error) {
    console.error('[SMS] Failed:', error);
    return { success: false, error: error.message };
  }
}
