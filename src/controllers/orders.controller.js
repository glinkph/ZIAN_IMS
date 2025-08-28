const Order = require('../models/Order');
const Product = require('../models/Product');
// Payment stub (you would import real Xendit helpers here)
const { createInvoiceStub } = require('../utils/payments/xendit');

// Create an order and stub a payment link (Xendit sandbox integration point)
async function createOrder(req, res, next) {
  try {
    const { items } = req.body; // [{ productId, qty }]
    if (!items || !items.length) return res.status(400).json({ error: 'No items' });

    // Hydrate items with snapshot of name/price and compute subtotal
    const productIds = items.map(i => i.productId);
    const prods = await Product.find({ _id: { $in: productIds } });
    const map = new Map(prods.map(p => [p._id.toString(), p]));

    const normalized = items.map(i => {
      const p = map.get(i.productId);
      if (!p) throw Object.assign(new Error('Product missing'), { status: 400 });
      return { productId: p._id, name: p.name, price: p.price, qty: i.qty };
    });

    const subtotal = normalized.reduce((sum, i) => sum + i.price * i.qty, 0);

    // Create order with UNPAID status
    const order = await Order.create({ customerId: req.user?.id, items: normalized, subtotal, status: 'UNPAID' });

    // Create a payment invoice (stubbed)
    const invoice = await createInvoiceStub(order._id.toString(), subtotal);

    // Save invoice details
    order.payment = { provider: 'xendit', invoiceId: invoice.id, payUrl: invoice.pay_url };
    await order.save();

    res.json({ orderId: order._id, payUrl: order.payment.payUrl, subtotal, status: order.status });
  } catch (err) { next(err); }
}

module.exports = { createOrder };


// // src/controllers/orders.controller.js
// const Order = require('../models/Order');               // Order model
// const Product = require('../models/Product');           // Product model
// const { Invoice } = require('../config/xendit');        // Xendit Invoice class

// // create an invoice using Xendit (sandbox)
// async function createOrder(req, res) {
//   try {
//     // collect items from request body
//     const items = req.body.items || []; // expect [{ productId, qty }]
//     if (!items.length) return res.status(400).json({ error: 'No items provided' });

//     // hydrate products and calculate subtotal (basic)
//     const productIds = items.map(i => i.productId);
//     const products = await Product.find({ _id: { $in: productIds } });
//     const productMap = new Map(products.map(p => [p._id.toString(), p]));

//     // build normalized items, calculation
//     const normalized = items.map(i => {
//       const p = productMap.get(i.productId);
//       if (!p) throw new Error(`Product not found: ${i.productId}`);
//       return { productId: p._id, name: p.name, price: p.price, qty: i.qty };
//     });
//     const subtotal = normalized.reduce((s, it) => s + (it.price * it.qty), 0);

//     // create Order in DB with status UNPAID (example)
//     const order = await Order.create({ items: normalized, subtotal, status: 'UNPAID' });

//     // create an Xendit invoice (sandbox) - instantiate invoice client
//     const inv = new Invoice({}); // no config needed; secretKey came from config/xendit
//     const external_id = `order-${order._id.toString()}`; // unique id for invoice

//     const resp = await inv.createInvoice({
//       external_id,
//       amount: subtotal,
//       payer_email: req.body.payer_email || 'buyer@example.com',
//       description: `Payment for order ${order._id}`
//     });

//     // Save payment info to order (store invoice id and url)
//     order.payment = { provider: 'xendit', invoiceId: resp.id, payUrl: resp.invoice_url || resp.pay_url || resp.invoice_url };
//     await order.save();

//     // Return order + payment link to client
//     return res.json({ orderId: order._id, payUrl: order.payment.payUrl, subtotal });
//   } catch (err) {
//     console.error('createOrder error', err.message);
//     return res.status(500).json({ error: 'Failed to create order', detail: err.message });
//   }
// }

// module.exports = { createOrder };


// const { getIo } = require('../socket');
// // after order paid and inventory adjusted:
// getIo().emit('inventory:update', { productId, onHand: updatedQty });
// // after order created:
