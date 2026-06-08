const express = require('express');
const router = express.Router();
const {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  getOrderById,
} = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// POST /api/orders  (logged in user)
router.post('/', protect, placeOrder);

// GET /api/orders/my  (logged in user)
router.get('/my', protect, getMyOrders);

// GET /api/orders  (admin only)
router.get('/', protect, adminOnly, getAllOrders);

// GET /api/orders/:id  (logged in user)
router.get('/:id', protect, getOrderById);

// PUT /api/orders/:id  (admin only)
router.put('/:id', protect, adminOnly, updateOrderStatus);

module.exports = router;