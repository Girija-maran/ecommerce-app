const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// GET /api/products  (public)
router.get('/', getAllProducts);

// GET /api/products/:id  (public)
router.get('/:id', getProductById);

// POST /api/products  (admin only)
router.post('/', protect, adminOnly, createProduct);

// PUT /api/products/:id  (admin only)
router.put('/:id', protect, adminOnly, updateProduct);

// DELETE /api/products/:id  (admin only)
router.delete('/:id', protect, adminOnly, deleteProduct);

module.exports = router;