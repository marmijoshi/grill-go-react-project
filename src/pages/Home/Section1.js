//src/pages/Home/Section1.js : Hero Section
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Burger from "../../assets/hero/hero-2.png";
import { Link } from "react-router-dom";

function Section1() {
  return (
    <section className="hero_section">
      <Container>
        <Row>
          <Col lg={7} className="mb-5 mb-lg-0">
            <div className="position-relative">
              <img src={Burger} className="img-fluid" alt="Hero" />
              <div className="price_badge">
                <div className="badge_text">
                  <h4 className="h4_xs">Only</h4>
                  <h4 className="h3_lg">₹99</h4>
                </div>
              </div>
            </div>
          </Col>

          <Col lg={5}>
            <div className="hero_text text-center">
              <h1 className="text-white">Mumbai Masala</h1>
              <h2 className="text-white">Special Burger</h2>
              <p className="text-white pt-2 pb-4">
                Experience the authentic taste of Mumbai street food in every bite. 
                Our signature Masala Burger features a crispy aloo tikki patty, 
                topped with tangy tamarind chutney, fresh onions, and crunchy sev. 
                A perfect fusion of traditional flavors and modern comfort food!
              </p>
              <Link to="/menu" className="btn order-now">
                Order Now
              </Link>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Section1;