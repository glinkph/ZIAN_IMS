// In production, use the official xendit-node SDK to create invoices.
// Here we stub a response so the flow works without real keys.

async function createInvoiceStub(orderId, amount) {
  // Return a fake invoice that looks like Xendit
  return {
    id: 'inv_fake_' + orderId,
    pay_url: 'https://sandbox-payments.example/checkout?order=' + orderId + '&amount=' + amount
  };
}

module.exports = { createInvoiceStub };
