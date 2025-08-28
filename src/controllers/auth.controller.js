const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Helper to sign access tokens (short-lived)
function signAccessToken(user) {
  // 'sub' is a standard JWT claim meaning "subject" (user id)
  return jwt.sign(
    { sub: user._id.toString(), role: user.role, email: user.email },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: '15m' }  // 15 minutes is a typical access token TTL
  );
}

async function register(req, res, next) {
  try {
    const { email, password, role, name } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ error: 'Email already in use' });

    const user = await User.create({ email, password, role, name });
    res.json({ id: user._id, email: user.email, role: user.role });
  } catch (err) { next(err); }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const accessToken = signAccessToken(user);
    res.json({ accessToken, user: { id: user._id, email: user.email, role: user.role } });
  } catch (err) { next(err); }
}

module.exports = { register, login };

// // src/controllers/auth.controller.js
// const User = require('../models/User');
// const bcrypt = require('bcrypt');
// const { createAccessToken, createAndStoreRefreshToken, validateRefreshToken } = require('../utils/auth.tokens');

// // REGISTER (simple)
// async function register(req, res) {
//   try {
//     const { email, password, name, role } = req.body;
//     if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

//     const exists = await User.findOne({ email });
//     if (exists) return res.status(400).json({ error: 'Email already exists' });

//     const user = await User.create({ email, password, name, role: role || 'customer' });
//     // respond without password
//     return res.json({ id: user._id, email: user.email, name: user.name });
//   } catch (err) {
//     console.error('register error', err.message);
//     return res.status(500).json({ error: 'Failed to register', detail: err.message });
//   }
// }

// // LOGIN -> issues access token + refresh token (httpOnly cookie)
// async function login(req, res) {
//   try {
//     const { email, password } = req.body;
//     const user = await User.findOne({ email });
//     if (!user || !(await user.comparePassword(password))) {
//       return res.status(401).json({ error: 'Invalid credentials' });
//     }

//     // create access token (JWT)
//     const accessToken = createAccessToken(user);

//     // create refresh token, store hashed, return raw
//     const { raw: refreshTokenRaw, expiresAt } = await createAndStoreRefreshToken(user, req.headers['user-agent'] || '');

//     // set refresh token as httpOnly cookie
//     res.cookie('refreshToken', refreshTokenRaw, {
//       httpOnly: true,
//       secure: process.env.COOKIE_SECURE === 'true', // true in production with HTTPS
//       sameSite: 'Strict',
//       expires: expiresAt
//     });

//     // respond with access token and user info
//     return res.json({ accessToken, user: { id: user._id, email: user.email, role: user.role } });
//   } catch (err) {
//     console.error('login error', err.message);
//     return res.status(500).json({ error: 'Login failed', detail: err.message });
//   }
// }

// // REFRESH -> rotate refresh tokens
// async function refreshToken(req, res) {
//   try {
//     // read token from cookie (httpOnly)
//     const raw = req.cookies?.refreshToken || req.body?.refreshToken;
//     if (!raw) return res.status(401).json({ error: 'Missing refresh token' });

//     // we need a userId; best practice: store mapping in cookie or have token include user id but we stored hashed tokens only
//     // For simplicity, expect client sends userId in body (or decode from a short-lived access token if available).
//     const userId = req.body.userId;
//     if (!userId) return res.status(400).json({ error: 'Missing userId' });

//     const tokenDoc = await validateRefreshToken(userId, raw);
//     if (!tokenDoc) return res.status(401).json({ error: 'Invalid refresh token' });

//     // rotate: delete old token doc and create new one
//     await tokenDoc.remove();
//     const user = await User.findById(userId);
//     if (!user) return res.status(404).json({ error: 'User not found' });

//     const accessToken = createAccessToken(user);
//     const { raw: newRaw, expiresAt } = await createAndStoreRefreshToken(user, req.headers['user-agent'] || '');

//     // set new cookie
//     res.cookie('refreshToken', newRaw, {
//       httpOnly: true,
//       secure: process.env.COOKIE_SECURE === 'true',
//       sameSite: 'Strict',
//       expires: expiresAt
//     });

//     return res.json({ accessToken });
//   } catch (err) {
//     console.error('refresh error', err.message);
//     return res.status(500).json({ error: 'Refresh failed', detail: err.message });
//   }
// }

// // LOGOUT -> remove refresh token cookie and DB record (client should pass userId or server find by cookie)
// async function logout(req, res) {
//   try {
//     const raw = req.cookies?.refreshToken;
//     const userId = req.body.userId;
//     if (raw && userId) {
//       // remove matching hashed token (compare)
//       const tokens = await require('../models/RefreshToken').find({ userId });
//       for (const t of tokens) {
//         if (await require('bcrypt').compare(raw, t.tokenHash)) {
//           await t.remove();
//         }
//       }
//     }
//     // clear cookie
//     res.clearCookie('refreshToken');
//     return res.json({ ok: true });
//   } catch (err) {
//     console.error('logout error', err.message);
//     return res.status(500).json({ error: 'Logout failed' });
//   }
// }

// module.exports = { register, login, refreshToken, logout };
