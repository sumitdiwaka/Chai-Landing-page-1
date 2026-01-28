import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="social-icons">
        <a href="https://instagram.com" className="social-icon" aria-label="Instagram">
          📷
        </a>
        <a href="https://facebook.com" className="social-icon" aria-label="Facebook">
          👍
        </a>
        <a href="https://twitter.com" className="social-icon" aria-label="Twitter">
          🐦
        </a>
        <a href="https://pinterest.com" className="social-icon" aria-label="Pinterest">
          📌
        </a>
      </div>
      
      <p style={{ color: 'var(--cream)', marginBottom: '1rem', fontSize: '1.1rem' }}>
        Bringing royal Indian chai tradition to the world
      </p>
      
      <div className="copyright">
        © 2026 Chai Culture. All rights reserved. | Crafted with ❤️ in India
      </div>
    </footer>
  );
};

export default Footer;