const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_PATH = path.join(__dirname, 'products.json');

async function readProducts() {
  const txt = await fs.readFile(DATA_PATH, 'utf-8');
  return JSON.parse(txt);
}

async function writeProducts(products) {
  await fs.writeFile(DATA_PATH, JSON.stringify(products, null, 2), 'utf-8');
}

// GET /products
app.get('/products', async (req, res) => {
  try {
    const products = await readProducts();
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Unable to fetch products' });
  }
});

// GET /products/:id
app.get('/products/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const products = await readProducts();
    const p = products.find(item => item.id === id);
    if (!p) return res.status(404).json({ message: 'Product not found' });
    res.json(p);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /products
app.post('/products', async (req, res) => {
  try {
    const newProduct = req.body;
    if (!newProduct.name || !newProduct.price) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    const products = await readProducts();
    const maxId = products.reduce((m, it) => Math.max(m, it.id || 0), 0);
    newProduct.id = maxId + 1;
    products.push(newProduct);
    await writeProducts(products);
    res.status(201).json(newProduct);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not save product' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend server listening on port ${PORT}`);
});
