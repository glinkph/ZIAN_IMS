const router = require('express').Router();
const { createOrder } = require('../controllers/orders.controller');
const { auth } = require('../middleware/auth');

// Customers (or staff) create orders; auth required
router.post('/', auth(), createOrder);

module.exports = router;
