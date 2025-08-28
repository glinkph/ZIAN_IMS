const Product = require('../models/Product');

async function list(req, res, next) {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const { name, sku, category, price } = req.body;
    const exists = await Product.findOne({ sku });
    if (exists) return res.status(400).json({ error: 'SKU already exists' });

    const product = await Product.create({ name, sku, category, price, onHand: 0 });
    res.json(product);
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndUpdate(id, req.body, { new: true });
    if (!product) return res.status(404).json({ error: 'Not found' });
    res.json(product);
  } catch (err) { next(err); }
}

async function removeOne(req, res, next) {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);
    if (!product) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true });
  } catch (err) { next(err); }
}

module.exports = { list, create, update, removeOne };

// // in src/controllers/products.controller.js (createProduct)
// async function createProduct(req, res) {
//   try {
//     // req.file contains upload info; req.body has other fields
//     const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
//     const { name, sku, price, category } = req.body;
//     const product = await Product.create({ name, sku, price, category, imageUrl, onHand: 0 });
//     return res.json(product);
//   } catch (err) {
//     return res.status(500).json({ error: err.message });
//   }
// }
