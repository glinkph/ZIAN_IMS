const router = require('express').Router();
const { register, login } = require('../controllers/auth.controller');

// Public routes for account creation & login
router.post('/register', register);
router.post('/login', login);

module.exports = router;

// // src/routes/auth.routes.js
// const router = require('express').Router();
// const { register, login, refreshToken, logout } = require('../controllers/auth.controller');

// // create account
// router.post('/register', register);

// // login -> returns access token + sets refresh cookie
// router.post('/login', login);

// // refresh token route (client may call this to get a new access token)
// router.post('/refresh', refreshToken);

// // logout route
// router.post('/logout', logout);

// module.exports = router;
