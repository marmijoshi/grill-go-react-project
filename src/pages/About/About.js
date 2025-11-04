// src/pages/About/About.js
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import Layout from "../../components/Layouts/Layout";
import "../../styles/AboutStyle.css";

// Import images (you'll need to add these to your assets folder)
import Burger from "../../assets/about/burger.png";
import SaladImg from "../../assets/about/salad.png";
import DeliveryImage from "../../assets/about/delivery-bike.png";

import Chef from "../../assets/about/chef.jpg";
import Ops from "../../assets/about/ops.jpg";
import Manager from "../../assets/about/manager.jpg";

function About() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="about_hero">
        <Container>
          <Row>
            <Col lg={12} className="text-center">
              <h1>About Grill Go</h1>
              <p className="hero_tagline">
                Serving delicious burgers with passion since 2020
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Our Story Section */}
      <section className="our_story">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="mb-4 mb-lg-0">
              <div className="story_image">
                <img src={Burger} alt="Our Story" className="img-fluid" />
              </div>
            </Col>
            <Col lg={6}>
              <div className="story_content">
                <h2>Our Story</h2>
                <p>
                  Grill Go was born from a simple passion - creating the perfect
                  burger that brings people together. What started as a small
                  food truck in Mumbai has grown into a beloved restaurant chain
                  across India.
                </p>
                <p>
                  We believe in using only the finest ingredients, from locally
                  sourced vegetables to premium quality meats. Every burger is
                  crafted with care, infused with authentic Indian flavors that
                  make our menu truly unique.
                </p>
                <p>
                  Our mission is simple: to serve food that tastes like home,
                  with the convenience of modern fast food. Every bite tells a
                  story of tradition, quality, and love.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Values Section */}
      <section className="our_values">
        <Container>
          <Row>
            <Col lg={12} className="text-center mb-5">
              <h2>Our Values</h2>
              <p className="section_subtitle">What makes us different</p>
            </Col>
          </Row>
          <Row>
            <Col md={4} className="mb-4">
              <div className="value_card text-center">
                <div className="value_icon">
                  <img src={Burger} alt="Quality" className="img-fluid" />
                </div>
                <h4>Quality First</h4>
                <p>
                  We never compromise on quality. Every ingredient is carefully
                  selected and every burger is made fresh to order.
                </p>
              </div>
            </Col>
            <Col md={4} className="mb-4">
              <div className="value_card text-center">
                <div className="value_icon">
                  <img src={SaladImg} alt="Fresh" className="img-fluid" />
                </div>
                <h4>Fresh Ingredients</h4>
                <p>
                  From farm to table, we source the freshest local ingredients
                  daily to ensure the best taste in every bite.
                </p>
              </div>
            </Col>
            <Col md={4} className="mb-4">
              <div className="value_card text-center">
                <div className="value_icon">
                  <img src={DeliveryImage} alt="Service" className="img-fluid" />
                </div>
                <h4>Fast Service</h4>
                <p>
                  We value your time. Our efficient kitchen and delivery system
                  ensures you get your food hot and fresh, fast.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Team Section */}
      <section className="our_team">
        <Container>
          <Row>
            <Col lg={12} className="text-center mb-5">
              <h2>Meet Our Team</h2>
              <p className="section_subtitle">The people behind your favorite burgers</p>
            </Col>
          </Row>
          <Row className="justify-content-center">
            <Col md={6} lg={3} className="mb-4">
              <div className="team_card text-center">
                <div className="team_image">
                  <img src={Chef} alt="Chef" className="img-fluid rounded-circle" />
                </div>
                <h5>Rajesh Kumar</h5>
                <p className="role">Head Chef</p>
                <p className="bio">
                  15+ years experience in culinary arts
                </p>
              </div>
            </Col>
            <Col md={6} lg={3} className="mb-4">
              <div className="team_card text-center">
                <div className="team_image">
                  <img src={Manager} alt="Manager" className="img-fluid rounded-circle" />
                </div>
                <h5>Priya Sharma</h5>
                <p className="role">Restaurant Manager</p>
                <p className="bio">
                  Ensuring quality service every day
                </p>
              </div>
            </Col>
            <Col md={6} lg={3} className="mb-4">
              <div className="team_card text-center">
                <div className="team_image">
                  <img src={Ops} alt="Chef" className="img-fluid rounded-circle" />
                </div>
                <h5>Amit Patel</h5>
                <p className="role">Operations Head</p>
                <p className="bio">
                  Making sure everything runs smoothly
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="about_cta">
        <Container>
          <Row>
            <Col lg={12} className="text-center">
              <h2>Ready to Try Our Burgers?</h2>
              <p>Experience the taste that everyone is talking about</p>
              <Link to="/menu" className="btn order-now mt-3">
                View Our Menu
              </Link>
            </Col>
          </Row>
        </Container>
      </section>
    </Layout>
  );
}

export default About;