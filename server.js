import cors from "cors";

const express = require('express');
const app = express();
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const productRoutes = require('./routes/productRoutes');
const userRoutes = require('./routes/userRoutes');
const products = require('./products.json');

app.use(cors());
app.use(bodyParser.json());

mongoose.connect('mongodb://localhost:27017/ecommerce', { useNewUrlParser: true, useUnifiedTopology: true });

app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);


const pageSize = 10;

app.get('/products', (req, res) => {
  const page = req.query.page || 1;
  const startIndex = (page - 1) * pageSize;
  const endIndex = page * pageSize;

  const paginatedProducts = products.slice(startIndex, endIndex);

  res.json({
    products: paginatedProducts,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(products.length / pageSize),
      pageSize: pageSize,
    },
  });
});

const port = 3001;
app.get('/products', (req, res) => {
  // Return products from database
  res.send("Products fetched successfully");
});

app.listen(3001, () => {
  console.log('Server listening on port 3001');
});