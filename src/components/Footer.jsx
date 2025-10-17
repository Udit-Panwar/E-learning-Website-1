import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>📚 EduLearn</h3>
          <p>Empowering learners worldwide with quality education.</p>
          <div className="social-icons">
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="LinkedIn">💼</a>
            <a href="#" aria-label="Instagram">📷</a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/courses">Courses</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Categories</h4>
          <ul>
            <li><a href="#">Web Development</a></li>
            <li><a href="#">Data Science</a></li>
            <li><a href="#">Design</a></li>
            <li><a href="#">Business</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>📧 teach@everyone.com</p>
          <p>📞 +1 234 567 8900</p>
          <p>📍 123 Learning St, Education India</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 EduLearn. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;