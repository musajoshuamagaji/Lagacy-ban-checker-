const cfg = require('../config');

module.exports = async (req, res) => {
  // CORS so the APK (different origin) can call this
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });

  const phone = String((req.body && req.body.phone) || '').replace(/\D/g, '');
  if (phone.length < 7 || phone.length > 15) {
    return res.status(400).json({ error: 'Enter a valid phone number.' });
  }
  const key = process.env.BARON_API_KEY;
  const apiUrl = process.env.BARON_API_URL;
  if (!key || !apiUrl) {
    return res.status(500).json({ error: 'Server is missing BARON_API_KEY or BARON_API_URL.' });
  }
  try {
    const { body, query } = cfg.buildRequest(phone);
    const url = new URL(apiUrl);
    if (query) Object.entries(query).forEach(([k, v]) => url.searchParams.set(k, v));
    const r = await fetch(url, {
      method: cfg.method,
      headers: { 'Content-Type': 'application/json', [cfg.authHeader]: cfg.authPrefix + key },
      body: cfg.method === 'GET' ? undefined : JSON.stringify(body)
    });
    const text = await r.text();
    let data;
    try { data = JSON.parse(text); } catch (_) {
      return res.status(502).json({ error: 'API sent a non-JSON reply (HTTP ' + r.status + '). Check BARON_API_URL.' });
    }
    if (!r.ok) return res.status(502).json({ error: (data && data.detail) || 'The API returned an error.' });
    const banned = !!cfg.isBanned(data);
    res.status(200).json({ banned, message: banned ? cfg.messages.banned : cfg.messages.notBanned });
  } catch (e) {
    const why = (e && e.cause && (e.cause.code || e.cause.message)) || (e && e.message) || 'unknown';
    res.status(502).json({ error: 'Could not reach the API: ' + why });
  }
};
