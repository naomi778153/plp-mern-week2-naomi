let products = [
  {
    id: '1',
    name: 'Laptop',
    description: 'Powerful machine',
    price: 1000,
    category: 'Electronics',
    inStock: true
  }
];
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const dataPath = path.join(__dirname, '../data/products.json');

function readData() {
  const raw = fs.readFileSync(dataPath, 'utf-8');
  return JSON.parse(raw);
}

function writeData(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}
        





const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String
});
