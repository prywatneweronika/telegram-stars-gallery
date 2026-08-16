export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { title, description, payload, stars } = req.body;
  const BOT_TOKEN = process.env.BOT_TOKEN;
  if (!BOT_TOKEN) return res.status(500).json({ error: 'Brak BOT_TOKEN' });
  try {
    const telegramRes = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/createInvoiceLink`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: title || 'Zdjęcie', description: description || 'Dostęp', payload: payload || 'photo',
        provider_token: '', currency: 'XTR', prices: [{ label: title || 'Zdjęcie', amount: Number(stars) || 50 }]
      })
    });
    const data = await telegramRes.json();
    if (data.ok) return res.status(200).json({ invoiceUrl: data.result });
    return res.status(400).json({ error: data.description || 'Błąd' });
  } catch (error) { return res.status(500).json({ error: error.message }); }
}
