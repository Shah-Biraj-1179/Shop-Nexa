import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ReactPaginate from 'react-paginate';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    pageSize: 10,
  });

  useEffect(() => {
    fetchProducts();
  }, [pagination.currentPage]);

  const fetchProducts = async () => {
    const response = await axios.get('/products', {
      params: {
        page: pagination.currentPage,
      },
    });

    setProducts(response.data.products);
    setPagination(response.data.pagination);
  };

  const handlePageChange = (data) => {
    setPagination((prevPagination) => ({ ...prevPagination, currentPage: data.selected + 1 }));
  };

  return (
    <div>
      <h1>Products</h1>
      <ul>
        {products.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
      <ReactPaginate
        previousLabel={'previous'}
        nextLabel={'next'}
        breakLabel={'...'}
        pageCount={pagination.totalPages}
        marginPagesDisplayed={2}
        pageRangeDisplayed={3}
        onPageChange={handlePageChange}
        containerClassName={'pagination'}
        activeClassName={'active'}
      />
    </div>
  );
};

export default ProductsPage;