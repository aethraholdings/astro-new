export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { amountInr, service, name, phone, mode, dob, tob, pob } = req.body || {};
  const amount = Number(amountInr) || 399;
  const baseUrl = (process.env.UPI_GATEWAY_URL || '').replace(/\/$/, '');
  const apiKey = process.env.UPI_GATEWAY_KEY;
  const apiSecret = process.env.UPI_GATEWAY_SECRET;

  // Demo Mode fallback when UPI Gateway env variables are not yet added in Vercel
  if (!baseUrl || !apiKey || !apiSecret) {
    const demoId = `qr_demo_${Date.now()}`;
    const upiPayload = encodeURIComponent(
      `upi://pay?pa=astroswathi@upi&pn=ASTROSWATHI&am=${amount.toFixed(2)}&cu=INR&tn=${service || 'Consultation'}`
    );
    return res.status(200).json({
      demo: true,
      qrId: demoId,
      imageUrl: `https://api.qrserver.com/v1/create-qr-code/?size=280x280&margin=12&data=${upiPayload}`,
      amountInr: amount,
      closeBy: Math.floor(Date.now() / 1000) + 900,
    });
  }

  const clientOrderId = `ASTRO_${Date.now()}`;
  const birthSummary = [dob, tob, pob].filter(Boolean).join(' | ');

  try {
    const gwRes = await fetch(`${baseUrl}/api/v1/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-Api-Key': apiKey,
        'X-Api-Secret': apiSecret,
      },
      body: JSON.stringify({
        order_id: clientOrderId,
        amount,
        currency: 'INR',
        customer_name: name || 'Seeker',
        customer_phone: phone || '',
        description: `${service || 'Consultation'} (${mode || 'Online'})${birthSummary ? ` - ${birthSummary}` : ''}`.slice(0, 250),
        redirect_url: `${req.headers.origin || 'https://astroswathi.in'}/?order=${clientOrderId}`,
      }),
    });

    const data = await gwRes.json();
    if (!gwRes.ok) {
      return res.status(gwRes.status).json({
        error: data?.message || 'Failed to create order on UPI Gateway',
      });
    }

    const order = data.data || data;
    const paymentUrl = order.payment_url || order.checkout_url || '';
    const qrPayload = order.upi_intent || order.qr_string || paymentUrl;

    return res.status(200).json({
      demo: false,
      qrId: order.reference || order.id || clientOrderId,
      paymentUrl,
      imageUrl:
        order.qr_image_url ||
        `https://api.qrserver.com/v1/create-qr-code/?size=280x280&margin=12&data=${encodeURIComponent(qrPayload)}`,
      amountInr: amount,
      closeBy: Math.floor(Date.now() / 1000) + 900,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'UPI Gateway connection error' });
  }
}
