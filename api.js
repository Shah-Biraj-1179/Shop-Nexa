import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
});

const getProducts = () => {
  return api.get('/products');
};

const getProduct = (id) => {
  return api.get(`/products/${id}`);
};

export default {
  getProducts,
  getProduct,
};

