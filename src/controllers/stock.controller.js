const mongoose = require('mongoose');
const Product = require('../models/Product');
const StockLedger = require('../models/StockLedger');

// Adjust stock using a transaction for consistency.
async function adjust(req, res, next) {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const { productId, delta, reason } = req.body; // delta can be +5 or -2
    const userId = req.user?.id;

    // Update product onHand
    const product = await Product.findById(productId).session(session);
    if (!product) throw Object.assign(new Error('Product not found'), { status: 404 });

    const newQty = product.onHand + Number(delta);
    if (newQty < 0) throw Object.assign(new Error('Insufficient stock'), { status: 400 });

    product.onHand = newQty;
    await product.save({ session });

    // Write immutable ledger entry
    const entry = await StockLedger.create([{
      productId, delta, reason, userId
    }], { session });

    await session.commitTransaction();
    session.endSession();

    res.json({ productId, onHand: newQty, ledgerId: entry[0]._id });
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    next(err);
  }
}

module.exports = { adjust };

// const { getIo } = require('../socket');

// async function adjust(req, res) {
//   // ... after product updated and ledger saved
//   const io = getIo();
//   io.emit('inventory:update', { productId: product._id.toString(), onHand: product.onHand });
//   return res.json({ ok: true, onHand: product.onHand });
// }
