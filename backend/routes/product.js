const express = require('express');
const router = express.Router();
const Product = require('../models/product');

// GET all products
router.get('/', async (req, res) => {
  const products = await Product.find();  // Fetch from DB
  res.json(products);                     // Return as JSON
});

// POST new product
router.post('/', async (req, res) => {
  const newProduct = new Product(req.body); // Create product
  const savedProduct = await newProduct.save(); // Save in DB
  res.json(savedProduct);                    // Return saved product
});

// PUT update product
router.put('/:id', async (req, res) => {
  const updatedProduct = await Product.findByIdAndUpdate(
    req.params.id,       // Product ID from URL
    req.body,            // New data from request
    { new: true }        // Return updated document
  );
  res.json(updatedProduct);
});

// DELETE product
router.delete('/:id', async (req, res) => {
  await Product.findByIdAndDelete(req.params.id); // Remove from DB
  res.json({ message: 'Product deleted' });
});

module.exports = router;
