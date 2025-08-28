const router = require('express').Router();
const { adjust } = require('../controllers/stock.controller');
const { auth } = require('../middleware/auth');
const { audit } = require('../middleware/audit');
const ROLES = require('../utils/roles');

// Only staff can adjust stock; record audit log after success
router.post('/adjust',
  auth([ROLES.ADMIN, ROLES.CLERK]),
  audit('STOCK_ADJUST','Product', (req, result) => ({
    entityId: req.body.productId,
    before: null, after: { onHand: result.onHand, delta: req.body.delta, reason: req.body.reason }
  })),
  adjust
);

module.exports = router;
