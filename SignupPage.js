jsx
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

function SignupPage() {
  return (
    <div>
      <Header />
      <h1>Signup Page</h1>
      <form>
        <label>Name:</label>
        <input type="text" name="name" />
        <br />
        <label>Email:</label>
        <input type="email" name="email" />
        <br />
        <label>Password:</label>
        <input type="password" name="password" />
        <br />
        <input type="submit" value="Signup" />
      </form>
      <Footer />
    </div>
  );
}

export default SignupPage;