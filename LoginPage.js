jsx
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

function LoginPage() {
  return (
    <div>
      <Header />
      <h1>Login Page</h1>
      <form>
        <label>Email:</label>
        <input type="email" name="email" />
        <br />
        <label>Password:</label>
        <input type="password" name="password" />
        <br />
        <input type="submit" value="Login" />
      </form>
      <Footer />
    </div>
  );
}

export default LoginPage;