// src/utils/auth.tokens.js
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const bcrypt = require('bcrypt');
const RefreshToken = require('../models/RefreshToken');

// Create access token (JWT)
function createAccessToken(user) {
  // sign short-lived JWT with minimal claims (user id and role)
  return jwt.sign({ sub: user._id.toString(), role: user.role }, process.env.JWT_ACCESS_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '15m' });
}

// Create refresh token (random string), store hashed in DB and return raw token
async function createAndStoreRefreshToken(user, userAgent = '') {
  // random long token (raw)
  const raw = crypto.randomBytes(48).toString('hex');

  // hash token before storing
  const hash = await bcrypt.hash(raw, 10);

  // expiry (use config or default 7 days)
  const expires = new Date(Date.now() + (parseDuration(process.env.JWT_REFRESH_EXPIRES_IN || '7d')));

  // save hashed token
  await RefreshToken.create({ userId: user._id, tokenHash: hash, userAgent, expiresAt: expires });

  // return raw token to client (store as httpOnly cookie)
  return { raw, expiresAt: expires };
}

// helper to convert "7d" to ms
function parseDuration(str) {
  // supports '7d' '15m' simple cases
  if (!str) return 7 * 24 * 3600 * 1000;
  if (str.endsWith('d')) return parseInt(str) * 24 * 3600 * 1000;
  if (str.endsWith('m')) return parseInt(str) * 60 * 1000;
  return parseInt(str) * 1000;
}

// Validate a raw refresh token (find hashed copy in DB)
async function validateRefreshToken(userId, rawToken) {
  const tokens = await RefreshToken.find({ userId });
  // check each stored hash
  for (const t of tokens) {
    if (await bcrypt.compare(rawToken, t.tokenHash)) {
      return t; // return token doc (we found match)
    }
  }
  return null;
}

module.exports = { createAccessToken, createAndStoreRefreshToken, validateRefreshToken };
