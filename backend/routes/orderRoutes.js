const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrders,
  getOrder
} = require('../controllers/orderController');
const { protect } = require('../middleware/auth');

router.use(protect); // All order routes require authentication

router.route('/')
  .post(createOrder)
  .get(getOrders);

router.get('/:id', getOrder);

module.exports = router;