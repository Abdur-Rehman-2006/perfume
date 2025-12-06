import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { LinkContainer } from "react-router-bootstrap";
import "./NavigationBar.css"

const NavigationBar = () => {
  return (
    <Navbar 
  expand="lg" 
  sticky="top" 
  className="colorful-navbar shadow-lg py-3"
>

      <Container>
        
        {/* Brand + Logo */}
        <LinkContainer to="/">
          <Navbar.Brand className="d-flex align-items-center">
            <img
              src="data:image/png;base64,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"
              alt="Logo"
              style={{ width: "45px", height: "45px", objectFit: "cover", borderRadius: "50%", marginRight: "10px" }}
            />
            <span style={{ fontSize: "1.4rem", fontWeight: "bold", letterSpacing: "1px" }}>
              Perfume Paradise
            </span>
          </Navbar.Brand>
        </LinkContainer>

        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="ms-auto">
            <LinkContainer to="/">
              <Nav.Link className="mx-2 nav-item-custom">Home</Nav.Link>
            </LinkContainer>
            <LinkContainer to="/about">
              <Nav.Link className="mx-2 nav-item-custom">About Us</Nav.Link>
            </LinkContainer>
            <LinkContainer to="/perfumes">
              <Nav.Link className="mx-2 nav-item-custom">Our Perfumes</Nav.Link>
            </LinkContainer>
            <LinkContainer to="/order">
              <Nav.Link className="mx-2 nav-item-custom">Order Now</Nav.Link>
            </LinkContainer>
          </Nav>
        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
};

export default NavigationBar;
