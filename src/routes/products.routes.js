const router = require('express').Router();
const { list, create, update, removeOne } = require('../controllers/products.controller');
const { auth } = require('../middleware/auth');
const ROLES = require('../utils/roles');

// List is public for the web store; write actions require roles
router.get('/', list);
router.post('/', auth([ROLES.ADMIN, ROLES.CLERK]), create);
router.put('/:id', auth([ROLES.ADMIN, ROLES.CLERK]), update);
router.delete('/:id', auth([ROLES.ADMIN]), removeOne);

module.exports = router;

// const router = require('express').Router();
// const upload = require('../config/multer');
// const { createProduct } = require('../controllers/products.controller');

// // create product with image upload (field name 'image')
// router.post('/', upload.single('image'), createProduct);

// module.exports = router;
