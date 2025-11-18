import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

function CartPage() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    // fetch cart data from API
    const cartData = [
      { id: 1, name: 'Product 1', price: 10.99, quantity: 2 },
      { id: 2, name: 'Product 2', price: 9.99, quantity: 1 },
    ];
    setCart(cartData);
  }, []);

  const handleRemove = (id) => {
    // remove item from cart
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
  };

  return (
    <div className="cart-page">
      <Header />
      <h1>Cart</h1>
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Remove</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>${item.price}</td>
              <td>{item.quantity}</td>
              <td>${item.price * item.quantity}</td>
              <td>
                <button onClick={() => handleRemove(item.id)}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Footer />
    </div>
  );
}

export default CartPage;