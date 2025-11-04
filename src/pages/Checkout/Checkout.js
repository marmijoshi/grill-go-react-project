// src/pages/Checkout/Checkout.js
import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card, Alert } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../../components/Layouts/Layout";
import { useCart } from "../../contexts/CartContext";
import "../../styles/CheckoutStyle.css";

function Checkout() {
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "cash",
    instructions: "",
  });

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  // Calculate totals
  const subtotal = getTotalPrice();
  const deliveryFee = 40;
  const tax = subtotal * 0.05;
  const total = subtotal + deliveryFee + tax;

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Generate random order ID
    const newOrderId = "GG" + Math.floor(100000 + Math.random() * 900000);
    setOrderId(newOrderId);
    
    // Show success message
    setOrderPlaced(true);
    
    // Clear cart after 3 seconds and redirect
    setTimeout(() => {
      clearCart();
      navigate("/");
    }, 5000);
  };

  // If cart is empty, redirect message
  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <Layout>
        <section className="checkout_section">
          <Container>
            <Row>
              <Col lg={12} className="text-center mb-5">
                <i className="bi bi-cart-x" style={{ fontSize: "5rem", color: "#ccc" }}></i>
                <h2 className="mt-4">Your Cart is Empty</h2>
                <p>Add some delicious burgers to your cart before checkout.</p>
                <Link to="/menu" className="btn btn_red mt-3">
                  Browse Menu
                </Link>
              </Col>
            </Row>
          </Container>
        </section>
      </Layout>
    );
  }

  // Order success message
  if (orderPlaced) {
    return (
      <Layout>
        <section className="checkout_section">
          <Container>
            <Row>
              <Col lg={8} className="mx-auto">
                <Card className="success_card text-center">
                  <Card.Body className="py-5">
                    <div className="success_icon mb-4">
                      <i className="bi bi-check-circle-fill"></i>
                    </div>
                    <h2 className="mb-3">Order Placed Successfully! 🎉</h2>
                    <p className="lead mb-4">
                      Thank you for your order! Your delicious burgers are being prepared.
                    </p>
                    <div className="order_details mb-4">
                      <h4>Order ID: <span className="text-danger">{orderId}</span></h4>
                      <p>Estimated Delivery Time: <strong>30 minutes</strong></p>
                      <p>Total Amount: <strong>₹{total.toFixed(2)}</strong></p>
                    </div>
                    <Alert variant="info">
                      <i className="bi bi-info-circle me-2"></i>
                      We've sent a confirmation email to <strong>{formData.email}</strong>
                    </Alert>
                    <p className="text-muted mt-4">
                      Redirecting to home page...
                    </p>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Container>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="checkout_section">
        <Container>
          {/* Header */}
          <Row>
            <Col lg={12} className="text-center mb-5">
              <h1 className="checkout_title">Checkout</h1>
              <p className="checkout_subtitle">
                Complete your order and get your food delivered
              </p>
            </Col>
          </Row>

          <Row>
            {/* Checkout Form */}
            <Col lg={7} className="mb-5 mb-lg-0">
              <Card className="checkout_form_card">
                <Card.Body>
                  <h3 className="mb-4">
                    <i className="bi bi-person-circle me-2"></i>
                    Delivery Information
                  </h3>
                  
                  <Form onSubmit={handleSubmit}>
                    {/* Personal Details */}
                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Full Name *</Form.Label>
                          <Form.Control
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            required
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Phone Number *</Form.Label>
                          <Form.Control
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="10-digit mobile number"
                            pattern="[0-9]{10}"
                            required
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group className="mb-3">
                      <Form.Label>Email Address *</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        required
                      />
                    </Form.Group>

                    {/* Address Details */}
                    <Form.Group className="mb-3">
                      <Form.Label>Delivery Address *</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={2}
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="House/Flat No, Building Name, Street"
                        required
                      />
                    </Form.Group>

                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>City *</Form.Label>
                          <Form.Select
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            required
                          >
                            <option value="">Select City</option>
                            <option value="Mumbai">Mumbai</option>
                            <option value="Jamnagar">Jamnagar</option>
                            <option value="Indore">Indore</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>State *</Form.Label>
                          <Form.Control
                            type="text"
                            name="state"
                            value={formData.state}
                            onChange={handleChange}
                            placeholder="State"
                            required
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group className="mb-4">
                      <Form.Label>Pincode *</Form.Label>
                      <Form.Control
                        type="text"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handleChange}
                        placeholder="6-digit pincode"
                        pattern="[0-9]{6}"
                        required
                      />
                    </Form.Group>

                    {/* Payment Method */}
                    <h5 className="mb-3 mt-4">
                      <i className="bi bi-credit-card me-2"></i>
                      Payment Method
                    </h5>
                    
                    <div className="payment_methods mb-4">
                      <Form.Check
                        type="radio"
                        name="paymentMethod"
                        id="cash"
                        label="Cash on Delivery"
                        value="cash"
                        checked={formData.paymentMethod === "cash"}
                        onChange={handleChange}
                        className="payment_option"
                      />
                      <Form.Check
                        type="radio"
                        name="paymentMethod"
                        id="card"
                        label="Credit/Debit Card"
                        value="card"
                        checked={formData.paymentMethod === "card"}
                        onChange={handleChange}
                        className="payment_option"
                        disabled
                      />
                      <Form.Check
                        type="radio"
                        name="paymentMethod"
                        id="upi"
                        label="UPI Payment"
                        value="upi"
                        checked={formData.paymentMethod === "upi"}
                        onChange={handleChange}
                        className="payment_option"
                        disabled
                      />
                      <small className="text-muted d-block mt-2">
                        * Online payment options coming soon
                      </small>
                    </div>

                    {/* Special Instructions */}
                    <Form.Group className="mb-4">
                      <Form.Label>Special Instructions (Optional)</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={2}
                        name="instructions"
                        value={formData.instructions}
                        onChange={handleChange}
                        placeholder="Any special requests? (e.g., extra spicy, no onions)"
                      />
                    </Form.Group>

                    <Button type="submit" className="btn btn_red w-100 py-3">
                      <i className="bi bi-check-circle me-2"></i>
                      Place Order - ₹{total.toFixed(2)}
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </Col>

            {/* Order Summary */}
            <Col lg={5}>
              <Card className="order_summary_card sticky-top">
                <Card.Body>
                  <h4 className="mb-4">
                    <i className="bi bi-bag-check me-2"></i>
                    Order Summary
                  </h4>

                  {/* Cart Items */}
                  <div className="order_items mb-4">
                    {cartItems.map((item) => (
                      <div key={item.id} className="order_item">
                        <div className="item_image">
                          <img src={item.image} alt={item.title} />
                        </div>
                        <div className="item_details">
                          <h6>{item.title}</h6>
                          <p>Qty: {item.quantity}</p>
                        </div>
                        <div className="item_price">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>

                  <hr />

                  {/* Price Breakdown */}
                  <div className="price_breakdown">
                    <div className="price_row">
                      <span>Subtotal</span>
                      <span>₹{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="price_row">
                      <span>Delivery Fee</span>
                      <span>₹{deliveryFee.toFixed(2)}</span>
                    </div>
                    <div className="price_row">
                      <span>Tax (5%)</span>
                      <span>₹{tax.toFixed(2)}</span>
                    </div>
                    <hr />
                    <div className="price_row total_row">
                      <strong>Total Amount</strong>
                      <strong>₹{total.toFixed(2)}</strong>
                    </div>
                  </div>

                  {/* Delivery Info */}
                  <Alert variant="success" className="mt-4 mb-0">
                    <i className="bi bi-truck me-2"></i>
                    <strong>Free delivery</strong> on orders above ₹500
                  </Alert>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </Layout>
  );
}

export default Checkout;