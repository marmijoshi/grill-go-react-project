//src/pages/Home/Section2.js : About Section
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import Burger from "../../assets/about/burger.png";
import Salad from "../../assets/about/salad.png";
import Delivery from "../../assets/about/delivery-bike.png";

// Mock Data Cards
const mockData = [
  {
    image: Burger,
    title: "Original Recipes",
    paragraph: `Crafted with authentic Indian spices and traditional cooking techniques, our burgers bring together the best of both worlds - classic comfort food with a desi twist that you'll love.`,
  },
  {
    image: Salad,
    title: "Quality Food",
    paragraph: `We source only the freshest ingredients from local farmers and trusted suppliers. Every burger is made to order with premium quality meats, fresh vegetables, and our secret blend of spices.`,
  },
  {
    image: Delivery,
    title: "Fastest Delivery",
    paragraph: `Craving our burgers? We've got you covered! With our efficient delivery network across Mumbai, Jamnagar, and Indore, enjoy hot and fresh burgers delivered to your doorstep in 30 minutes or less.`,
  },
];

function Section2() {
  return (
    <>
      <section className="about_section">
        <Container>
          <Row>
            <Col lg={{ span: 8, offset: 2 }} className="text-center">
              <h2>The burger tastes better when you eat it with your family</h2>
              <p>
                At Grill Go, we believe food brings people together. Every burger we make 
                is crafted with love, using recipes passed down through generations and infused 
                with authentic Indian flavors. Whether it's a quick lunch, family dinner, or 
                late-night craving, we're here to serve you happiness on a bun.
              </p>
              <Link to="/menu" className="btn order-now btn_red">
                Explore Full Menu
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="about_wrapper">
        <Container>
          <Row className="justify-content-md-center">
            {mockData.map((cardData, index) => (
              <Col md={6} lg={4} className="mb-4 mb-ld-0" key={index}>
                <div className="about_box text-center">
                  <div className="about_icon">
                    <img
                      src={cardData.image}
                      className="img-fluid"
                      alt="icon"
                    />
                  </div>
                  <h4>{cardData.title}</h4>
                  <p>{cardData.paragraph}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  );
}

export default Section2;