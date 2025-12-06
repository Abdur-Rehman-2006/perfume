import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { Formik } from "formik";
import * as Yup from "yup";
import "./OrderForm.css";

const OrderForm = () => {
  const [orderResult, setOrderResult] = useState(null);

  const validationSchema = Yup.object({
    firstName: Yup.string().required("Required"),
    lastName: Yup.string().required("Required"),
    email: Yup.string().email("Invalid email").required("Required"),
    phone: Yup.string().required("Required"),
    address: Yup.string().required("Required"),
    city: Yup.string().required("Required"),
    zipCode: Yup.string().required("Required"),
    perfumeSelection: Yup.string().required("Required"),
    quantity: Yup.number().min(1).required("Required"),
    deliveryMethod: Yup.string().required("Required"),
    paymentMethod: Yup.string().required("Required"),
    terms: Yup.boolean().oneOf([true], "Accept terms")
  });

  const perfumes = [
    { value: "midnight-rose", label: "Midnight Rose - $89" },
    { value: "ocean-breeze", label: "Ocean Breeze - $79" },
    { value: "golden-amber", label: "Golden Amber - $129" },
    { value: "citrus-sunrise", label: "Citrus Sunrise - $69" },
    { value: "velvet-musk", label: "Velvet Musk - $99" }
  ];

  return (
    <div className="order-bg">
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col lg={8}>
            <Card className="order-card shadow-lg border-0 p-4">
              <div className="form-header text-center mb-4">
                <h1 className="display-6 fw-bold">Place Your Order</h1>
                <p className="text-muted mb-0">
                  Fill the form below to complete your purchase
                </p>
              </div>

              <Formik
                initialValues={{
                  firstName: "",
                  lastName: "",
                  email: "",
                  phone: "",
                  address: "",
                  city: "",
                  zipCode: "",
                  perfumeSelection: "",
                  quantity: 1,
                  deliveryMethod: "",
                  paymentMethod: "",
                  terms: false
                }}
                validationSchema={validationSchema}
                onSubmit={(values, { resetForm }) => {
                  setOrderResult(values);
                  resetForm();
                }}
              >
                {({
                  values,
                  errors,
                  touched,
                  handleChange,
                  handleBlur,
                  handleSubmit
                }) => (
                  <Form onSubmit={handleSubmit}>
                    {/* Personal Info */}
                    <h4 className="section-title">Personal Information</h4>
                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>First Name</Form.Label>
                          <Form.Control
                            type="text"
                            name="firstName"
                            value={values.firstName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={touched.firstName && errors.firstName}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.firstName}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Last Name</Form.Label>
                          <Form.Control
                            type="text"
                            name="lastName"
                            value={values.lastName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={touched.lastName && errors.lastName}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.lastName}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Email</Form.Label>
                          <Form.Control
                            type="email"
                            name="email"
                            value={values.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={touched.email && errors.email}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.email}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Phone</Form.Label>
                          <Form.Control
                            type="text"
                            name="phone"
                            value={values.phone}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={touched.phone && errors.phone}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.phone}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                    </Row>

                    {/* Address */}
                    <h4 className="section-title mt-4">Shipping Address</h4>
                    <Form.Group className="mb-3">
                      <Form.Label>Address</Form.Label>
                      <Form.Control
                        type="text"
                        name="address"
                        value={values.address}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={touched.address && errors.address}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.address}
                      </Form.Control.Feedback>
                    </Form.Group>

                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>City</Form.Label>
                          <Form.Control
                            type="text"
                            name="city"
                            value={values.city}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={touched.city && errors.city}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.city}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Zip Code</Form.Label>
                          <Form.Control
                            type="text"
                            name="zipCode"
                            value={values.zipCode}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={touched.zipCode && errors.zipCode}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.zipCode}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                    </Row>

                    {/* Perfume Selection */}
                    <h4 className="section-title mt-4">Select Product</h4>

                    <Row>
                      <Col md={8}>
                        <Form.Group className="mb-3">
                          <Form.Label>Perfume</Form.Label>
                          <Form.Select
                            name="perfumeSelection"
                            value={values.perfumeSelection}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={
                              touched.perfumeSelection && errors.perfumeSelection
                            }
                          >
                            <option value="">Choose...</option>
                            {perfumes.map((p) => (
                              <option key={p.value} value={p.value}>
                                {p.label}
                              </option>
                            ))}
                          </Form.Select>
                          <Form.Control.Feedback type="invalid">
                            {errors.perfumeSelection}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>

                      <Col md={4}>
                        <Form.Group className="mb-3">
                          <Form.Label>Quantity</Form.Label>
                          <Form.Control
                            type="number"
                            name="quantity"
                            min="1"
                            max="10"
                            value={values.quantity}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={touched.quantity && errors.quantity}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.quantity}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                    </Row>

                    {/* Delivery */}
                    <h4 className="section-title mt-4">Delivery Method</h4>

                    <Form.Check
                      className="mb-2"
                      inline
                      type="radio"
                      label="Standard - Free"
                      name="deliveryMethod"
                      value="standard"
                      onChange={handleChange}
                    />
                    <Form.Check
                      className="mb-3"
                      inline
                      type="radio"
                      label="Express - $15"
                      name="deliveryMethod"
                      value="express"
                      onChange={handleChange}
                    />

                    {/* Payment */}
                    <h4 className="section-title mt-4">Payment Method</h4>
                    <Form.Check
                      inline
                      type="radio"
                      label="Credit/Debit Card"
                      name="paymentMethod"
                      value="credit"
                      onChange={handleChange}
                    />
                    <Form.Check
                      inline
                      type="radio"
                      label="Cash on Delivery"
                      name="paymentMethod"
                      value="cod"
                      onChange={handleChange}
                    />

                    <Form.Group className="mt-4 mb-3">
                      <Form.Check
                        type="checkbox"
                        name="terms"
                        label="I agree to the terms & conditions"
                        onChange={handleChange}
                      />
                    </Form.Group>

                    {/* Submit */}
                    <div className="text-center">
                      <Button type="submit" className="order-btn px-5 py-2">
                        Place Order
                      </Button>
                    </div>
                  </Form>
                )}
              </Formik>
            </Card>
          </Col>
        </Row>

        {/* Order Summary */}
       {orderResult && (
  <Row className="justify-content-center mt-4">
    <Col lg={8}>
      <Card className="shadow-lg p-4 border-0">
        <h2 className="text-center mb-4" style={{ fontWeight: "bold" }}>
          Order Summary
        </h2>

        <div className="order-summary-details">

          <p><strong>Customer Name:</strong> {orderResult.firstName} {orderResult.lastName}</p>

          <p><strong>Email:</strong> {orderResult.email}</p>

          <p><strong>Phone:</strong> {orderResult.phone}</p>

          <p><strong>Address:</strong> {orderResult.address}, {orderResult.city}, {orderResult.zipCode}</p>

          <hr />

          <p><strong>Selected Perfume:</strong> {orderResult.perfumeSelection}</p>

          <p><strong>Quantity:</strong> {orderResult.quantity}</p>

          <p><strong>Delivery Method:</strong> 
            {" "}
            {orderResult.deliveryMethod === "express"
              ? "Express Shipping (2–3 days)"
              : "Standard Shipping (5–7 days)"}
          </p>

          <p><strong>Payment Method:</strong>
            {" "}
            {orderResult.paymentMethod === "credit"
              ? "Credit/Debit Card"
              : "Cash on Delivery"}
          </p>

          {orderResult.paymentMethod === "credit" && (
            <>
              <p><strong>Card Number:</strong> **** **** **** {orderResult.cardNumber.slice(-4)}</p>
              <p><strong>Expiry:</strong> {orderResult.expiryDate}</p>
            </>
          )}

          <hr />

          <h4 className="mt-3"><strong>Total Amount:</strong> ${orderResult.total || "Calculated"}</h4>

        </div>

        <div className="text-center mt-4">
          <p className="text-success fw-bold">
            🎉 Your order has been successfully submitted! We will contact you soon.
          </p>
        </div>
      </Card>
    </Col>
  </Row>
)}

      </Container>
    </div>
  );
};

export default OrderForm;
