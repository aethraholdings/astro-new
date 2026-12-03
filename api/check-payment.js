export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { qrId, simulate } = req.query || {};
  if (!qrId) {
    return res.status(400).json({ error: 'Missing order reference' });
  }

  // Handle Demo Mode simulation
  if (String(qrId).startsWith('qr_demo_')) {
    if (simulate === '1') {
      return res.status(200).json({
        paid: true,
        status: 'paid',
        paymentId: `pay_demo_${Date.now()}`,
      });
    }
    return res.status(200).json({ paid: false, status: 'active' });
  }

  const baseUrl = (process.env.UPI_GATEWAY_URL || '').replace(/\/$/, '');
  const apiKey = process.env.UPI_GATEWAY_KEY;
  const apiSecret = process.env.UPI_GATEWAY_SECRET;

  if (!baseUrl || !apiKey || !apiSecret) {
    return res.status(500).json({ error: 'UPI Gateway credentials not configured' });
  }

  try {
    const statusRes = await fetch(
      `${baseUrl}/api/v1/orders/${encodeURIComponent(qrId)}`,
      {
        headers: {
          Accept: 'application/json',
          'X-Api-Key': apiKey,
          'X-Api-Secret': apiSecret,
        },
      }
    );

    const data = await statusRes.json();
    if (!statusRes.ok) {
      return res.status(statusRes.status).json({ error: data?.message || 'Status check failed' });
    }

    const order = data.data || data;
    const status = String(order.status || '').toLowerCase();

    if (status === 'paid' || status === 'completed' || status === 'success') {
      return res.status(200).json({
        paid: true,
        status: 'paid',
        paymentId: order.utr || order.transaction_id || order.reference || qrId,
        amountReceivedInr: Number(order.amount || 0),
      });
    }

    return res.status(200).json({
      paid: false,
      expired: status === 'expired',
      status,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Verification polling error' });
  }
}
