import React from 'react';
import './Footer.css';
import { FaPhone, FaEnvelope, FaFax, FaInstagram, FaFacebookF, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <h4>Get in touch</h4>
          <p><FaPhone /> +91 322 2232 5343</p>
          <p><FaEnvelope /> enquiry@ddilstore.com</p>
          <p><FaFax /> info@ddilstore.com</p>
        </div>

        <div className="footer-column">
          <h4>Quick Links</h4>
          <p>FAQs</p>
          <p>Term Conditions</p>
          <p>Privacy Policy</p>
          <p>Cancellation Refund Policy</p>
          <p>Shipping Policy</p>
        </div>

 <div className="footer-column">
  <h4>Social Medias</h4>
  <div className="social-icons">
    <a href="https://www.instagram.com/yashjangle" target="_blank" rel="noopener noreferrer">
      <FaInstagram />
    </a>
    <a href="https://www.facebook.com/yashjangle" target="_blank" rel="noopener noreferrer">
      <FaFacebookF />
    </a>
    <a href="https://twitter.com/@YashJangle3774" target="_blank" rel="noopener noreferrer">
      <FaTwitter />
    </a>
  </div>
</div>
</div>

    </footer>
  );
};

export default Footer;