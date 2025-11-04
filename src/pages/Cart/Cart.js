// src/pages/Cart/Cart.js
import React from "react";
import { Container, Row, Col, Table, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import Layout from "../../components/Layouts/Layout";
import { useCart } from "../../contexts/CartContext";
import "../../styles/CartStyle.css";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    getTotalPrice,
  } = useCart();

  // If cart is empty
  if (cartItems.length === 0) {
    return (
      <Layout>
        <section className="cart_section">
          <Container>
            <Row>
              <Col lg={12} className="text-center mb-5">
                <h2 className="mb-4">Your Cart is Empty</h2>
                <i className="bi bi-cart-x" style={{ fontSize: "5rem", color: "#ccc" }}></i>
                <p className="mt-4">Looks like you haven't added anything to your cart yet.</p>
                <Link to="/menu" className="btn btn_red mt-3">
                  Continue Shopping
                </Link>
              </Col>
            </Row>
          </Container>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="cart_section">
        <Container>
          <Row>
            <Col lg={12}>
              <div className="cart_header text-center mb-5">
                <h2>Shopping Cart</h2>
                <p>Review your items before checkout</p>
              </div>
            </Col>
          </Row>

          <Row>
            <Col lg={12}>
              <div className="table-responsive">
                <Table className="cart_table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Quantity</th>
                      <th>Subtotal</th>
                      <th>Remove</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <div className="cart_product">
                            <img src={item.image} alt={item.title} />
                            <div className="product_info">
                              <h6>{item.title}</h6>
                              <p>{item.paragraph}</p>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="price">₹{item.price.toFixed(2)}</span>
                        </td>
                        <td>
                          <div className="quantity_controls">
                            <button
                              onClick={() => decreaseQuantity(item.id)}
                              className="qty_btn"
                              disabled={item.quantity === 1}
                            >
                              <i className="bi bi-dash"></i>
                            </button>
                            <span className="quantity">{item.quantity}</span>
                            <button
                              onClick={() => increaseQuantity(item.id)}
                              className="qty_btn"
                            >
                              <i className="bi bi-plus"></i>
                            </button>
                          </div>
                        </td>
                        <td>
                          <span className="subtotal">
                            ₹{(item.price * item.quantity).toFixed(2)}
                          </span>
                        </td>
                        <td>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="remove_btn"
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </Col>
          </Row>

          <Row className="mt-4">
            <Col lg={12}>
              <div className="cart_actions d-flex justify-content-between align-items-center">
                <Link to="/menu" className="btn btn_outline">
                  <i className="bi bi-arrow-left me-2"></i>
                  Continue Shopping
                </Link>
                <Button variant="outline-danger" onClick={clearCart}>
                  <i className="bi bi-trash me-2"></i>
                  Clear Cart
                </Button>
              </div>
            </Col>
          </Row>

          <Row className="mt-5">
            <Col lg={6} className="ms-auto">
              <div className="cart_summary">
                <h4>Cart Summary</h4>
                <div className="summary_item">
                  <span>Subtotal:</span>
                  <span>₹{getTotalPrice().toFixed(2)}</span>
                </div>
                <div className="summary_item">
                  <span>Delivery Fee:</span>
                  <span>₹40.00</span>
                </div>
                <div className="summary_item">
                  <span>Tax (5%):</span>
                  <span>₹{(getTotalPrice() * 0.05).toFixed(2)}</span>
                </div>
                <hr />
                <div className="summary_total">
                  <strong>Total:</strong>
                  <strong>₹{(getTotalPrice() + 40 + getTotalPrice() * 0.05).toFixed(2)}</strong>
                </div>
                <Link to="/checkout" className="btn btn_red w-100 mt-4">
                  Proceed to Checkout
                  <i className="bi bi-arrow-right ms-2"></i>
                </Link>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </Layout>
  );
}

export default Cart;