// src/models/RefreshToken.js
const mongoose = require('mongoose');

const refreshTokenSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tokenHash: { type: String, required: true }, // bcrypt hash of token
  userAgent: { type: String },                 // optional: track device
  createdAt: { type: Date, default: Date.now },
  expiresAt: { type: Date }                    // set expiry for cleanup
});

module.exports = mongoose.model('RefreshToken', refreshTokenSchema);
