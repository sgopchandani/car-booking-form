// Vercel serverless function to fetch unavailable days from MechanicDesk
// Environment variables required: HENDRA_TOKEN, WOOLLOONGABBA_TOKEN

export default async function handler(req, res) {
  // Enable CORS for iframe embedding
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { workshop, in_days = 60 } = req.query;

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
    const url = `https://www.mechanicdesk.com.au/booking_requests/unavailable_days?token=${encodeURIComponent(
      token
    )}&in_days=${in_days}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`MechanicDesk API error: ${response.status}`);
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    console.error('Unavailable days API error:', error);
    return res.status(500).json({ error: 'Failed to fetch unavailable days' });
  }
}
