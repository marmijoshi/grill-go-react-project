// src/pages/Home/Section6.js : Reviews Section
import React from "react";
import { Container, Row, Carousel } from "react-bootstrap";
import User1 from "../../assets/blog/review-author-1.jpg";
import User2 from "../../assets/blog/review-author-2.jpg";
import User3 from "../../assets/blog/review-author-3.jpg";
import User4 from "../../assets/blog/review-author-5.jpg";

function Section6() {
  return (
    <section className="blog_section">
      <Container>
        <Row>
          <Carousel>
            <Carousel.Item>
              <Carousel.Caption>
                <div className="user_img">
                  <img src={User1} className="img-fluid" alt="Rahul Sharma" />
                </div>
                <p>
                  " The Tandoori Chicken Burger is absolutely amazing! Perfect
                  blend of spices and the mint chutney takes it to another
                  level. Grill Go has become my go-to place for burgers in
                  Mumbai. Highly recommended! "
                </p>
                <div className="item_rating mb-2">
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                </div>
                <h5>BY RAHUL SHARMA</h5>
              </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item>
              <Carousel.Caption>
                <div className="user_img">
                  <img src={User2} className="img-fluid" alt="Priya Mehta" />
                </div>
                <p>
                  " Being a vegetarian, I'm always skeptical about burger
                  places. But Grill Go's Paneer Tikka Burger changed my mind!
                  Fresh ingredients, generous portions, and the delivery was
                  super fast. Will order again! "
                </p>
                <div className="item_rating mb-2">
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                </div>
                <h5>BY PRIYA MEHTA</h5>
              </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item>
              <Carousel.Caption>
                <div className="user_img">
                  <img src={User3} className="img-fluid" alt="Arjun Patel" />
                </div>
                <p>
                  " The Butter Chicken Burger is a game changer! Never thought
                  I'd find such an amazing fusion. The quality is consistently
                  good and the staff is super friendly. Best burger place in
                  Jamnagar hands down! "
                </p>
                <div className="item_rating mb-2">
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                </div>
                <h5>BY ARJUN PATEL</h5>
              </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item>
              <Carousel.Caption>
                <div className="user_img">
                  <img src={User4} className="img-fluid" alt="Sneha Desai" />
                </div>
                <p>
                  " Ordered the Mumbai Masala Burger during late night and it
                  arrived hot and fresh! The aloo tikki was crispy and the
                  chutneys were perfectly balanced. Great value for money. Grill
                  Go never disappoints! "
                </p>
                <div className="item_rating mb-2">
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                </div>
                <h5>BY SNEHA DESAI</h5>
              </Carousel.Caption>
            </Carousel.Item>
          </Carousel>
        </Row>
      </Container>
    </section>
  );
}

export default Section6;
