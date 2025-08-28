// src/controllers/webhook.controller.js
const crypto = require('crypto');

// Example webhook handler that supports two verification methods:
// 1) simple callback token passed in header 'x-callback-token' (dashboard-set token)
// 2) HMAC signature header 'x-signature' where value = hex HMAC-SHA256(rawBody, callbackToken)
// Adjust header names if Xendit uses different header names (check dashboard/docs).

async function xenditWebhook(req, res) {
  try {
    const rawBody = req.body; // Buffer because express.raw used
    const rawString = rawBody.toString('utf8'); // raw JSON string

    // Option 1: simple header match (dashboard callback token)
    const cbTokenHeader = (req.headers['x-callback-token'] || req.headers['x-callback-token'.toLowerCase()]);
    if (cbTokenHeader && process.env.XENDIT_CALLBACK_TOKEN && cbTokenHeader === process.env.XENDIT_CALLBACK_TOKEN) {
      // valid
      console.log('Webhook verified by callback token');
      // process payload
      const payload = JSON.parse(rawString);
      await handleWebhookPayload(payload);
      return res.status(200).send('OK');
    }

    // Option 2: HMAC signature verification (if Xendit sends signature header)
    const signatureHeader = req.headers['x-signature'] || req.headers['x-hub-signature'] || req.headers['x-xendit-signature'];

    if (signatureHeader && process.env.XENDIT_CALLBACK_TOKEN) { // use callback token as secret for example
      // compute hmac sha256 of raw body using your secret
      const hmac = crypto.createHmac('sha256', process.env.XENDIT_CALLBACK_TOKEN).update(rawString).digest('hex');

      // timing-safe compare
      const valid = crypto.timingSafeEqual(Buffer.from(hmac), Buffer.from(signatureHeader));
      if (!valid) return res.status(401).send('Invalid signature');

      const payload = JSON.parse(rawString);
      await handleWebhookPayload(payload);
      return res.status(200).send('OK');
    }

    // if no verification method was used, reject
    return res.status(400).send('No verification header provided');
  } catch (err) {
    console.error('webhook error', err.message);
    return res.status(500).send('Server error');
  }
}

// Example payload handler (keep small; heavy works async)
async function handleWebhookPayload(payload) {
  // Example: Xendit may send invoice status updates — update order in DB accordingly
  // e.g., if payload.status === 'PAID' find order by external_id and mark PAID, adjust stock
  console.log('Webhook payload received:', payload);
  // TODO: implement DB updates based on payload
}

module.exports = { xenditWebhook };
