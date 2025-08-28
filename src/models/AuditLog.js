const mongoose = require('mongoose');

// Append-only logs for sensitive actions (traceability)
const auditLogSchema = new mongoose.Schema({
  userId:  { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  action:  { type: String, required: true },   // e.g., "PRODUCT_CREATE", "STOCK_ADJUST"
  entity:  { type: String },                   // e.g., "Product", "Order", "User"
  entityId:{ type: String },                   // e.g., product ID
  before:  { type: Object },                   // snapshot before change
  after:   { type: Object }                    // snapshot after change
}, { timestamps: true });

module.exports = mongoose.model('AuditLog', auditLogSchema);
