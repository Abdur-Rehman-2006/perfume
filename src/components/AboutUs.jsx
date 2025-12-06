import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import './About.css';

const AboutUs = () => {
  return (
    <div className="about-page">

      {/* HEADER SECTION */}
      <div className="about-header text-center text-white py-5">
        <h1 className="display-4 fw-bold">About Perfume Paradise</h1>
        <p className="lead mt-3">
          Your destination for exquisite fragrances & unforgettable experiences
        </p>
      </div>

      {/* MAIN CONTENT */}
      <Container className="py-5">
        <Row className="mb-5">
          <Col md={6} className="mb-4">
            <Card className="about-card shadow-lg border-0 h-100">
              <Card.Body>
                <h3 className="fw-bold mb-3">Our Story</h3>
                <p>
                  Founded in <b>2020</b>, Perfume Paradise was born from a passion for rich,
                  luxurious fragrances that capture emotions, memories, and identity.
                </p>
                <p>
                  We source unique scents from world-famous brands, niche artisans,
                  and exclusive collections — bringing rare experiences to your doorstep.
                </p>
                <p>
                  Every fragrance we offer is chosen for its quality, identity, and
                  unforgettable presence.
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} className="mb-4">
            <Card className="about-card shadow-lg border-0 h-100">
              <Card.Body>
                <h3 className="fw-bold mb-3">Our Commitment</h3>
                <p>We promise excellence in everything we do:</p>

                <ul className="about-list">
                  <li>✨ 100% Authentic Products</li>
                  <li>💬 Expert Guidance & Recommendations</li>
                  <li>⚡ Fast & Secure Delivery</li>
                  <li>💎 Best-in-Class Customer Service</li>
                  <li>🌱 Eco-Friendly Packaging</li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* COMMUNITY SECTION */}
        <Row>
          <Col>
            <Card className="about-community text-center shadow border-0">
              <Card.Body className="py-5">
                <h2 className="fw-bold mb-3">Join Our Community</h2>
                <p className="about-community-text">
                  Become a part of the Perfume Paradise family.
                </p>
                <p className="mb-0">
                  Follow us on social media for new arrivals, tips, and exclusive offers.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

    </div>
  );
};

export default AboutUs;
