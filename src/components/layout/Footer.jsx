import React from 'react';
import Logo from '../../components/shared/Logo';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <Logo size={60} />
          <h3>Restaurant</h3>
          <p style={{ opacity: 0.8, textAlign: 'center', maxWidth: '200px' }}>
            Serving delicious food with passion since 2024
          </p>
        </div>
        <div className="footer-links">
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li>Home</li>
              <li>Menu</li>
              <li>About Us</li>
              <li>Contact</li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Opening Hours</h4>
            <ul>
              <li>Monday-Friday: 9am-10pm</li>
              <li>Saturday: 10am-11pm</li>
              <li>Sunday: 10am-9pm</li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Contact Info</h4>
            <ul>
              <li>123 Food Street</li>
              <li>Dombivali, Thane, 12345</li>
              <li>Phone: 9388229388</li>
              <li>Email: restaurant@gmail.com</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Restaurant. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;