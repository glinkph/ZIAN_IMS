const mongoose = require('mongoose');

// Basic product with onHand count (current stock)
const productSchema = new mongoose.Schema({
  name:     { type: String, required: true, trim: true },
  sku:      { type: String, required: true, unique: true, uppercase: true, trim: true },
  category: { type: String, index: true },
  price:    { type: Number, required: true, min: 0 },
  onHand:   { type: Number, default: 0, min: 0 }, // current available quantity
  imageUrl: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
