require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const productsRoutes = require('./routes/products');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(bodyParser.json()); http://localhost:5000
app.use(logger);
app.use('/api/products', productsRoutes);

app.get('/', (req, res) => res.send('Hello World from Express.js'));

app.use(errorHandler);

app.listen(PORT, () => console.log(`Server running on port  http://localhost:${PORT}`));
