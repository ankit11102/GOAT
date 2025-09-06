const express = require('express');
const { items } = require('../config/db');
const Item = require('../models/Item');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Get all items with filters
router.get('/', (req, res) => {
  let filteredItems = [...items];
  if (req.query.category) {
    filteredItems = filteredItems.filter(i => i.category === req.query.category);
  }
  if (req.query.priceMin) {
    filteredItems = filteredItems.filter(i => i.price >= parseFloat(req.query.priceMin));
  }
  if (req.query.priceMax) {
    filteredItems = filteredItems.filter(i => i.price <= parseFloat(req.query.priceMax));
  }
  res.json(filteredItems);
});

// Get single item
router.get('/:id', (req, res) => {
  const item = items.find(i => i.id == req.params.id);
  if (!item) return res.status(404).json({ message: 'Item not found' });
  res.json(item);
});

// Create item
router.post('/', authMiddleware, (req, res) => {
  const { name, price, category, description } = req.body;
  const newItem = new Item(items.length + 1, name, price, category, description);
  items.push(newItem);
  res.status(201).json(newItem);
});

// Update item
router.put('/:id', authMiddleware, (req, res) => {
  const item = items.find(i => i.id == req.params.id);
  if (!item) return res.status(404).json({ message: 'Item not found' });
  Object.assign(item, req.body);
  res.json(item);
});

// Delete item
router.delete('/:id', authMiddleware, (req, res) => {
  const index = items.findIndex(i => i.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Item not found' });
  items.splice(index, 1);
  res.json({ message: 'Item deleted' });
});

module.exports = router;
