const mongoose = require('mongoose');

// Immutable record of stock changes; each entry explains WHY stock changed.
const stockLedgerSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  delta:     { type: Number, required: true },           // +N for stock-in, -N for stock-out/sale
  reason:    { type: String, enum: ['manual','sale','refund','adjustment','purchase'], required: true },
  userId:    { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // who made the change (optional for system)
}, { timestamps: true });

module.exports = mongoose.model('StockLedger', stockLedgerSchema);
