import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

function ContactPage() {
  return (
    <div className="contact-page">
      <Header />
      <h1>Contact Us</h1>
      <form>
        <input type="text" placeholder="Name" />
        <input type="email" placeholder="Email" />
        <textarea placeholder="Message" />
        <button>Send</button>
      </form>
      <Footer />
    </div>
  );
}

export default ContactPage;