// src/pages/Home/Section4.js : Promotion Section
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import PromotionImg from "../../assets/promotion/pro.png";

function Section4() {
  return (
    <>
      <section className="promotion_section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="text-center mb-5 mb-lg-0">
              <img src={PromotionImg} className="img-fluid" alt="Promotion" />
            </Col>

            <Col lg={6} className="px-5">
              <h2>Nothing brings people together like a good burger</h2>
              <p>
                At Grill Go, we believe great food creates great memories. Whether it's 
                a family gathering, a celebration with friends, or a cozy date night, 
                our burgers are crafted to bring smiles and spark conversations.
              </p>
              <ul>
                <li>
                  <p>
                    Made fresh daily with premium ingredients sourced from trusted local 
                    suppliers, ensuring every bite is packed with quality and flavor
                  </p>
                </li>
                <li>
                  <p>
                    Fusion of traditional Indian spices with international burger culture
                  </p>
                </li>
                <li>
                  <p>
                    Available for dine-in, takeaway, and home delivery across Mumbai, 
                    Jamnagar, and Indore. Quick service guaranteed with every order!
                  </p>
                </li>
              </ul>
            </Col>
          </Row>
        </Container>
      </section>

      {/* BG Parallax */}
      <section className="bg_parallax_scroll"></section>
    </>
  );
}

export default Section4;