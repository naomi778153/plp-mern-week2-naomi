const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const { NotFoundError } = require('../utils/errors');

const dataPath = path.join(__dirname, '../data/products.json');

function readData() {
  const raw = fs.readFileSync(dataPath, 'utf-8');
  return JSON.parse(raw);
}

function writeData(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

exports.getAllProducts = (req, res) => {
  let products = readData();

  if (req.query.search) {
    const q = req.query.search.toLowerCase();
    products = products.filter(p => p.name.toLowerCase().includes(q));
  }

  if (req.query.category) {
    products = products.filter(p => p.category === req.query.category);
  }

  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.max(1, Number(req.query.limit) || 10);
  const start = (page - 1) * limit;
  const paginated = products.slice(start, start + limit);

  res.json({ total: products.length, page, limit, data: paginated });
};

exports.getProductById = (req, res, next) => {
  const products = readData();
  const product = products.find(p => p.id === req.params.id);
  if (!product) return next(new NotFoundError('Product not found'));
  res.json(product);
};

exports.createProduct = (req, res) => {
  const products = readData();
  const newProduct = { id: uuidv4(), ...req.body };
  products.push(newProduct);
  writeData(products);
  res.status(201).json(newProduct);
};

exports.updateProduct = (req, res, next) => {
  const products = readData();
  const index = products.findIndex(p => p.id === req.params.id);
  if (index === -1) return next(new NotFoundError('Product not found'));
  products[index] = { ...products[index], ...req.body };
  writeData(products);
  res.json(products[index]);
};

exports.deleteProduct = (req, res, next) => {
  let products = readData();
  const exists = products.some(p => p.id === req.params.id);
  if (!exists) return next(new NotFoundError('Product not found'));
  products = products.filter(p => p.id !== req.params.id);
  writeData(products);
  res.status(204).send();
};

exports.getStats = (req, res) => {
  const products = readData();
  const counts = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});
  res.json({ total: products.length, countByCategory: counts });
};
