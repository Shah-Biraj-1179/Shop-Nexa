export const dynamic = "force-dynamic";

import React from "react";
import { Product } from "../../lib/types";

const ProductsPage = async () => {
  const response = await fetch("http://localhost:3001/api/products", {
    cache: "no-store",
  });

  if (!response.ok) {
    return <div>Error fetching products</div>;
  }

  const products: Product[] = await response.json();

  return (
    <div>
      <h1>Products</h1>
      <ul>
        {products.map((product) => (
          <li key={product._id}>
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <p>Price: {product.price}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductsPage;
