const Product = require('../models/Product');

// GET ALL PRODUCTS
exports.getAllProducts = async (req, res) => {
  try {
    const { category, search } = req.query;
    let whereClause = {};

    if (category) {
      whereClause.category = category;
    }

    if (search) {
      const { Op } = require('sequelize');
      whereClause.name = { [Op.like]: `%${search}%` };
    }

    const products = await Product.findAll({ where: whereClause });
    res.json(products);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET SINGLE PRODUCT
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE PRODUCT (Admin only)
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, stock, imageUrl, category } = req.body;
    const product = await Product.create({
      name,
      description,
      price,
      stock,
      imageUrl,
      category,
    });
    res.status(201).json({ message: 'Product created', product });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE PRODUCT (Admin only)
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    await product.update(req.body);
    res.json({ message: 'Product updated', product });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE PRODUCT (Admin only)
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    await product.destroy();
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};