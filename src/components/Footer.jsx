import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import "./footer.css"
const Footer = () => {
  return (
    <footer className="colorful-footer text-light mt-5">
      <Container className="py-5">
        <Row>
          {/* Brand Info */}
          <Col md={4} className="mb-4">
            <h4 className="footer-title">Perfume Paradise</h4>
            <p className="footer-text">
              Your premier destination for exquisite fragrances.
              Discover scents that tell your unique story.
            </p>

            <div className="d-flex social-icons">
              <span>📘</span>
              <span>📷</span>
              <span>🐦</span>
              <span>📧</span>
            </div>
          </Col>

          {/* Quick Links */}
          <Col md={2} className="mb-4">
            <h6 className="footer-heading">Quick Links</h6>
            <ul className="list-unstyled footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/perfumes">Our Perfumes</a></li>
              <li><a href="/order">Order Now</a></li>
            </ul>
          </Col>

          {/* Customer Service */}
          <Col md={3} className="mb-4">
            <h6 className="footer-heading">Customer Service</h6>
            <ul className="list-unstyled footer-links">
              <li>📞 +1 (555) 123-4567</li>
              <li>✉️ info@perfumeparadise.com</li>
              <li>📍 123 Fragrance Street</li>
              <li>🏙️ New York, NY 10001</li>
            </ul>
          </Col>

          {/* Newsletter */}
          <Col md={3} className="mb-4">
            <h6 className="footer-heading">Newsletter</h6>
            <p className="small mb-3">
              Subscribe to get exclusive offers and updates on new arrivals.
            </p>

            <div className="input-group">
              <input
                type="email"
                className="form-control footer-input"
                placeholder="Your email"
              />
              <button className="btn footer-btn" type="button">
                Subscribe
              </button>
            </div>
          </Col>
        </Row>

        <hr className="footer-line" />

        <Row className="text-center">
          <Col>
            <p className="mb-0 small footer-copy">
              © 2025 Perfume Paradise. All rights reserved. |
                      By-Og-Developer |
              <a href="#" className="ms-2">Privacy Policy</a> |
              <a href="#" className="ms-2">Terms of Service</a>
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
