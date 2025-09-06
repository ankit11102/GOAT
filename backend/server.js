const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');

const app = express();

app.use(cors());
app.use(bodyParser.json());

const { users, items } = require('./config/db');

// Add sample data
const sampleUser = { id: 1, username: 'testuser', email: 'test@example.com', password: bcrypt.hashSync('password', 10) };
users.push(sampleUser);

const sampleItems = [
  { id: 1, name: 'Laptop', price: 1000, category: 'Electronics', description: 'A powerful laptop' },
  { id: 2, name: 'T-Shirt', price: 20, category: 'Clothing', description: 'Comfortable cotton t-shirt' },
  { id: 3, name: 'Book', price: 15, category: 'Books', description: 'An interesting novel' },
  { id: 4, name: 'Phone', price: 500, category: 'Electronics', description: 'Latest smartphone' },
  { id: 5, name: 'Shoes', price: 80, category: 'Clothing', description: 'Running shoes' }
];
items.push(...sampleItems);

const authRoutes = require('./routes/auth');
const itemRoutes = require('./routes/items');
const cartRoutes = require('./routes/cart');

app.use('/api/auth', authRoutes);
app.use('/api/items', itemRoutes);
app.use('/api/cart', cartRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
