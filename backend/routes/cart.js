const express = require('express');
const { carts, items } = require('../config/db');
const Cart = require('../models/Cart');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Get cart for user
router.get('/', authMiddleware, (req, res) => {
  let cart = carts.find(c => c.userId === req.user.id);
  if (!cart) {
    cart = new Cart(req.user.id);
    carts.push(cart);
  }
  // Populate items
  const populatedItems = cart.items.map(ci => {
    const item = items.find(i => i.id === ci.itemId);
    return { ...item, quantity: ci.quantity };
  });
  res.json({ items: populatedItems });
});

// Add to cart
router.post('/add', authMiddleware, (req, res) => {
  const { itemId, quantity } = req.body;
  let cart = carts.find(c => c.userId === req.user.id);
  if (!cart) {
    cart = new Cart(req.user.id);
    carts.push(cart);
  }
  cart.addItem(itemId, quantity);
  res.json({ message: 'Item added to cart' });
});

// Remove from cart
router.post('/remove', authMiddleware, (req, res) => {

  const { itemId } = req.body;

  const cart = carts.find(c => c.userId === req.user.id);

  if (!cart) return res.status(404).json({ message: 'Cart not found' });

  cart.removeItem(itemId);

  res.json({ message: 'Item removed from cart' });

});

module.exports = router;
