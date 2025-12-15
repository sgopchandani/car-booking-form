// Vercel serverless function to create booking in MechanicDesk
// Environment variables required: HENDRA_TOKEN, WOOLLOONGABBA_TOKEN

export default async function handler(req, res) {
  // Enable CORS for iframe embedding
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { workshop, ...bookingData } = req.body;

  if (!workshop) {
    return res.status(400).json({ error: 'Workshop parameter required' });
  }

  // Map workshop IDs to environment variable tokens
  const tokenMap = {
    hendra: process.env.HENDRA_TOKEN,
    woolloongabba: process.env.WOOLLOONGABBA_TOKEN,
  };

  const token = tokenMap[workshop.toLowerCase()];

  if (!token) {
    return res.status(400).json({ error: 'Invalid workshop ID' });
  }

  try {
    const payload = {
      ...bookingData,
      token, // Add token from environment
    };

    const response = await fetch(
      'https://www.mechanicdesk.com.au/booking_requests/create_booking',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }
    );

    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || 'Booking failed');
    }

    const data = await response.json().catch(() => ({ ok: true }));
    return res.status(200).json(data);
  } catch (error) {
    console.error('Create booking API error:', error);
    return res
      .status(500)
      .json({ error: error.message || 'Failed to create booking' });
  }
}
