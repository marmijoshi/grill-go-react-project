// src/pages/Contact/Contact.js
import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import Layout from "../../components/Layouts/Layout";
import "../../styles/ContactStyle.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", formData);
    setFormSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
      setFormSubmitted(false);
    }, 3000);
  };

  return (
    <Layout>
      <section className="contact_page">
        <Container>
          {/* Header */}
          <Row>
            <Col lg={12} className="text-center mb-5">
              <h1 className="contact_title">Get In Touch</h1>
              <p className="contact_subtitle">
                We'd love to hear from you! Reach out with any questions or
                feedback
              </p>
            </Col>
          </Row>

          <Row>
            {/* Contact Form */}
            <Col lg={8} className="mb-5 mb-lg-0">
              <Card className="contact_form_card">
                <Card.Body>
                  <h3 className="mb-4">Send Us a Message</h3>
                  
                  {formSubmitted && (
                    <div className="alert alert-success" role="alert">
                      <i className="bi bi-check-circle me-2"></i>
                      Thank you for contacting us! We'll get back to you soon.
                    </div>
                  )}

                  <Form onSubmit={handleSubmit}>
                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-4">
                          <Form.Label>Your Name *</Form.Label>
                          <Form.Control
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            required
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-4">
                          <Form.Label>Email Address *</Form.Label>
                          <Form.Control
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-4">
                          <Form.Label>Phone Number</Form.Label>
                          <Form.Control
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Enter your phone number"
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-4">
                          <Form.Label>Subject *</Form.Label>
                          <Form.Control
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            placeholder="What is this about?"
                            required
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group className="mb-4">
                      <Form.Label>Message *</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={5}
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Write your message here..."
                        required
                      />
                    </Form.Group>

                    <Button type="submit" className="btn btn_red w-100">
                      <i className="bi bi-send me-2"></i>
                      Send Message
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </Col>

            {/* Contact Information */}
            <Col lg={4}>
              <div className="contact_info_wrapper">
                {/* Location */}
                <Card className="contact_info_card mb-4">
                  <Card.Body>
                    <div className="info_icon">
                      <i className="bi bi-geo-alt-fill"></i>
                    </div>
                    <h5>Our Locations</h5>
                    <p>
                      <strong>Mumbai:</strong>
                      <br />
                      123 MG Road, Andheri West
                      <br />
                      Mumbai, Maharashtra 400053
                    </p>
                    <p>
                      <strong>Jamnagar:</strong>
                      <br />
                      456 Station Road
                      <br />
                      Jamnagar, Gujarat 361001
                    </p>
                    <p>
                      <strong>Indore:</strong>
                      <br />
                      789 Palasia Square
                      <br />
                      Indore, Madhya Pradesh 452001
                    </p>
                  </Card.Body>
                </Card>

                {/* Phone */}
                <Card className="contact_info_card mb-4">
                  <Card.Body>
                    <div className="info_icon">
                      <i className="bi bi-telephone-fill"></i>
                    </div>
                    <h5>Call Us</h5>
                    <p>
                      <a href="tel:9998887777" className="contact_link">
                        999-888-7777
                      </a>
                    </p>
                    <p className="text-muted small">
                      Mon-Fri: 9:00 AM - 10:00 PM
                      <br />
                      Sat-Sun: 10:00 AM - 8:30 PM
                    </p>
                  </Card.Body>
                </Card>

                {/* Email */}
                <Card className="contact_info_card mb-4">
                  <Card.Body>
                    <div className="info_icon">
                      <i className="bi bi-envelope-fill"></i>
                    </div>
                    <h5>Email Us</h5>
                    <p>
                      <a href="mailto:info@grillgo.com" className="contact_link">
                        info@grillgo.com
                      </a>
                    </p>
                    <p>
                      <a href="mailto:support@grillgo.com" className="contact_link">
                        support@grillgo.com
                      </a>
                    </p>
                  </Card.Body>
                </Card>

                {/* Social Media */}
                <Card className="contact_info_card">
                  <Card.Body>
                    <div className="info_icon">
                      <i className="bi bi-share-fill"></i>
                    </div>
                    <h5>Follow Us</h5>
                    <div className="social_links">
                      <a href="/" className="social_link">
                        <i className="bi bi-facebook"></i>
                      </a>
                      <a href="/" className="social_link">
                        <i className="bi bi-instagram"></i>
                      </a>
                      <a href="/" className="social_link">
                        <i className="bi bi-twitter"></i>
                      </a>
                      <a href="/" className="social_link">
                        <i className="bi bi-youtube"></i>
                      </a>
                    </div>
                  </Card.Body>
                </Card>
              </div>
            </Col>
          </Row>

          {/* Map Section */}
          <Row className="mt-5">
            <Col lg={12}>
              <Card className="map_card">
                <Card.Body className="p-0">
                  <div className="map_container">
                    <iframe
                      title="Grill Go Location"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995709662!3d19.082502005522874!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
                      width="100%"
                      height="450"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* FAQ Section */}
          <Row className="mt-5">
            <Col lg={12}>
              <div className="faq_section">
                <h3 className="text-center mb-5">Frequently Asked Questions</h3>
                <Row>
                  <Col md={6} className="mb-4">
                    <div className="faq_item">
                      <h5>
                        <i className="bi bi-question-circle me-2"></i>
                        What are your delivery hours?
                      </h5>
                      <p>
                        We deliver from 11:00 AM to 10:00 PM on weekdays and
                        11:00 AM to 11:00 PM on weekends. Orders placed after
                        closing time will be delivered the next day.
                      </p>
                    </div>
                  </Col>
                  <Col md={6} className="mb-4">
                    <div className="faq_item">
                      <h5>
                        <i className="bi bi-question-circle me-2"></i>
                        Do you offer catering services?
                      </h5>
                      <p>
                        Yes! We offer catering for events, parties, and corporate
                        functions. Please contact us at least 48 hours in advance
                        to discuss your requirements.
                      </p>
                    </div>
                  </Col>
                  <Col md={6} className="mb-4">
                    <div className="faq_item">
                      <h5>
                        <i className="bi bi-question-circle me-2"></i>
                        Are there vegetarian options available?
                      </h5>
                      <p>
                        Absolutely! We have a wide range of delicious vegetarian
                        burgers made with fresh ingredients. Check our menu for
                        the "Pure Veg" category.
                      </p>
                    </div>
                  </Col>
                  <Col md={6} className="mb-4">
                    <div className="faq_item">
                      <h5>
                        <i className="bi bi-question-circle me-2"></i>
                        Do you have a loyalty program?
                      </h5>
                      <p>
                        Yes! Join our Grill Go Rewards program and earn points
                        with every order. Points can be redeemed for discounts
                        and free items.
                      </p>
                    </div>
                  </Col>
                </Row>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </Layout>
  );
}

export default Contact;