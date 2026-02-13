const API_BASE = '/api';

async function apiCall(endpoint, options = {}) {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      headers: { 'Content-Type': 'application/json', ...options.headers },
      ...options,
    });
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (error) {
    console.error('API call failed:', error);
    return { ok: false, data: { error: error.message } };
  }
}

export async function notifyBooking(booking) {
  return apiCall('/notify', {
    method: 'POST',
    body: JSON.stringify({ type: 'booking', ...booking }),
  });
}

export async function notifyOrder(order) {
  return apiCall('/notify', {
    method: 'POST',
    body: JSON.stringify({ type: 'order', ...order }),
  });
}

export async function submitContact(data) {
  return apiCall('/contact', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}
