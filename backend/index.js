const express = require('express');
const app = express();
app.use(express.json());

let items = [];
let idCounter = 1;

// Login route
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username !== 'admin' || password !== 'admin123') {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  res.json({ token: 'dummy_token' });
});

// Get all items
app.get('/items', (req, res) => {
  res.json(items);
});

// Create a new item
app.post('/items', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'Name is required' });

  const newItem = { id: idCounter++, name };
  items.push(newItem);
  res.status(201).json(newItem);
});

// Update item by ID
app.put('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name } = req.body;

  const item = items.find(item => item.id === id);
  if (!item) return res.status(404).json({ error: 'Item not found' });
  if (!name) return res.status(400).json({ error: 'Name is required' });

  item.name = name;
  res.json(item);
});

// Delete item by ID
app.delete('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = items.findIndex(item => item.id === id);

  if (index === -1) return res.status(404).json({ error: 'Item not found' });

  const deleted = items.splice(index, 1);
  res.json(deleted[0]);
});

module.exports = app;
