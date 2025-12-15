// Vercel serverless function to send booking data to Zapier webhook
// Environment variable (optional): ZAPIER_WEBHOOK_URL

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

  // Allow webhook URL to come from environment or request body (for flexibility)
  const webhookUrl = process.env.ZAPIER_WEBHOOK_URL || req.body.webhook_url;

  if (!webhookUrl) {
    console.log('No webhook URL configured - skipping webhook');
    return res.status(200).json({ skipped: true, message: 'No webhook configured' });
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body),
    });

    if (!response.ok) {
      console.warn('Webhook failed:', response.status, response.statusText);
      return res.status(response.status).json({ error: 'Webhook failed' });
    }

    const data = await response.json().catch(() => ({ status: 'success' }));
    return res.status(200).json(data);
  } catch (error) {
    console.error('Webhook error:', error);
    return res.status(500).json({ error: 'Webhook request failed' });
  }
}
