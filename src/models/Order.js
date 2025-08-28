const mongoose = require('mongoose');

// Each order holds items, totals, and payment status.
const orderSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    name:      String,
    price:     Number,   // snapshot of price at time of order
    qty:       Number
  }],
  subtotal: Number,
  status:   { type: String, enum: ['UNPAID','PAID','CANCELLED','REFUNDED'], default: 'UNPAID' },
  payment: {
    provider:  { type: String, default: 'xendit' },
    invoiceId: String,
    payUrl:    String
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
