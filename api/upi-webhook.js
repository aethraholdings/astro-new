import crypto from 'node:crypto';

export const config = {
  api: { bodyParser: false },
};

async function readRawBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const secret = process.env.UPI_GATEWAY_WEBHOOK_SECRET;
  if (!secret) {
    return res.status(500).json({ error: 'Missing UPI_GATEWAY_WEBHOOK_SECRET' });
  }

  try {
    const rawBody = await readRawBody(req);
    const rawText = rawBody.toString('utf8');
    const sigHeader = req.headers['x-signature'] || req.headers['x-webhook-signature'] || '';

    let expectedHex = '';
    let receivedHex = sigHeader;

    if (sigHeader.includes('t=') && sigHeader.includes('v1=')) {
      const parts = Object.fromEntries(sigHeader.split(',').map((p) => p.split('=')));
      receivedHex = parts.v1 || '';
      expectedHex = crypto
        .createHmac('sha256', secret)
        .update(`${parts.t}.${rawText}`)
        .digest('hex');
    } else {
      expectedHex = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
    }

    if (
      !receivedHex ||
      receivedHex.length !== expectedHex.length ||
      !crypto.timingSafeEqual(Buffer.from(receivedHex), Buffer.from(expectedHex))
    ) {
      return res.status(400).json({ error: 'Invalid webhook signature' });
    }

    const payload = JSON.parse(rawText);
    if (payload.event === 'order.paid' || payload.event === 'paid' || payload.status === 'paid') {
      console.log('Confirmed UPI Gateway Payment:', payload);
    }

    return res.status(200).json({ received: true });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Webhook processing failed' });
  }
}
