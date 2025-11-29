const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProduct,
  seedProducts
} = require('../controllers/productController');

router.get('/', getProducts);
router.get('/:id', getProduct);
router.post('/seed', seedProducts);

module.exports = router;