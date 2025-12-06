import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="hero-section text-white">
        <Container>
          <Row className="align-items-center py-5">
            <Col md={6}>
              <h1 className="display-3 fw-bold hero-title">
                Discover Your Signature Scent
              </h1>

              <p className="lead hero-subtitle">
                Explore a world of luxury fragrances crafted for elegance,
                confidence, and unforgettable moments.
              </p>

              <div className="mt-4">
                <LinkContainer to="/perfumes">
                  <Button size="lg" className="btn-explore me-3">
                    Explore Collection
                  </Button>
                </LinkContainer>

                <LinkContainer to="/order">
                  <Button size="lg" className="btn-order">
                    Order Now
                  </Button>
                </LinkContainer>
              </div>
            </Col>

            <Col md={6} className="text-center">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRh-kwulcuasw7xpgCj7na5a5MwHC6JCUQjrA&s"
                alt="Perfume Bottle"
                className="hero-image"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* FEATURES SECTION */}
      <Container className="py-5">
        <Row className="text-center mb-5">
          <Col>
            <h2 className="display-5 fw-bold">Why Choose Perfume Paradise?</h2>
          </Col>
        </Row>

        <Row>
          <Col md={4} className="mb-4">
            <Card className="feature-card shadow-lg">
              <Card.Body className="text-center">
                <div className="feature-icon">🌟</div>
                <Card.Title className="fw-bold">Premium Quality</Card.Title>
                <Card.Text>
                  Finest ingredients from world-class perfume houses.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card className="feature-card shadow-lg">
              <Card.Body className="text-center">
                <div className="feature-icon">🚀</div>
                <Card.Title className="fw-bold">Fast Delivery</Card.Title>
                <Card.Text>
                  Secure, quick delivery with free shipping over $50.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card className="feature-card shadow-lg">
              <Card.Body className="text-center">
                <div className="feature-icon">💎</div>
                <Card.Title className="fw-bold">100% Authentic</Card.Title>
                <Card.Text>
                  Guaranteed authenticity with certification.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

    </div>
  );
};

export default Home;
