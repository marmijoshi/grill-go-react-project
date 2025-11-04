// src/pages/Home/Section3.js
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Image1 from "../../assets/menu/burger-11.jpg";
import Image2 from "../../assets/menu/burger-12.jpg";
import Image3 from "../../assets/menu/burger-13.jpg";
import Image4 from "../../assets/menu/burger-14.jpg";
import Image5 from "../../assets/menu/burger-15.jpg";
import Image6 from "../../assets/menu/burger-16.jpg";
import Image7 from "../../assets/menu/burger-17.jpg";
import Image8 from "../../assets/menu/burger-18.jpg";
import Cards from "../../components/Cards";
import { Link } from "react-router-dom";

// Mock Data Cards - Indian Burgers
const mockData = [
  {
    id: "0001",
    image: Image1,
    title: "Tandoori Chicken Burger",
    paragraph:
      "Tandoori marinated chicken, mint chutney, onion, tomatoes, crispy lettuce",
    rating: 5,
    price: 129,
  },
  {
    id: "0002",
    image: Image2,
    title: "Mumbai Masala Burger",
    paragraph: "Spicy aloo tikki, cheddar cheese, tangy tamarind chutney, sev",
    rating: 5,
    price: 99,
  },
  {
    id: "0003",
    image: Image3,
    title: "Paneer Tikka Burger",
    paragraph:
      "Grilled paneer tikka, mint mayo, capsicum, onion, fresh coriander",
    rating: 4,
    price: 119,
  },
  {
    id: "0004",
    image: Image4,
    title: "Desi Aloo Tikki Burger",
    paragraph:
      "Crispy aloo patty, green chutney, sweet chutney, masala mayo, onion",
    rating: 3.5,
    price: 89,
  },
  {
    id: "0005",
    image: Image5,
    title: "Chicken Seekh Burger",
    paragraph: "Spicy chicken seekh kebab, onion rings, mint raita, lettuce",
    rating: 4.5,
    price: 139,
  },
  {
    id: "0006",
    image: Image6,
    title: "Butter Chicken Burger",
    paragraph:
      "Butter chicken patty, creamy makhani sauce, cheese, crispy onion",
    rating: 3,
    price: 149,
  },
  {
    id: "0007",
    image: Image7,
    title: "Rajma Galouti Burger",
    paragraph:
      "Rajma galouti patty, onion, tomato, green chutney, cheese slice",
    rating: 2.5,
    price: 99,
  },
  {
    id: "0008",
    image: Image8,
    title: "Street Style Tawa Burger",
    paragraph:
      "Mumbai street-style tawa patty, spicy pav bhaji masala, butter-toasted bun, cheese, onion",
    rating: 4.5,
    price: 109,
  },
];

// Rating Logical Data
const renderRatingIcons = (rating) => {
  const stars = [];

  for (let i = 0; i < 5; i++) {
    if (rating > 0.5) {
      stars.push(<i key={i} className="bi bi-star-fill"></i>);
      rating--;
    } else if (rating > 0 && rating < 1) {
      stars.push(<i key={"half"} className="bi bi-star-half"></i>);
      rating--;
    } else {
      stars.push(<i key={`empty${i}`} className="bi bi-star"></i>);
    }
  }
  return stars;
};

function Section3() {
  return (
    <section className="menu_section">
      <Container>
        <Row>
          <Col lg={{ span: 8, offset: 2 }} className="text-center mb-5">
            <h2>OUR CRAZY BURGERS</h2>
            <p className="para">
              From classic favorites to bold new flavors, discover our mouthwatering 
              collection of burgers that blend traditional Indian spices with modern 
              gourmet techniques. Each burger is a celebration of taste!
            </p>
          </Col>
        </Row>

        <Row>
          {mockData.map((cardData, index) => (
            <Cards
              key={index}
              id={cardData.id}
              image={cardData.image}
              rating={cardData.rating}
              title={cardData.title}
              paragraph={cardData.paragraph}
              price={cardData.price}
              renderRatingIcons={renderRatingIcons}
            />
          ))}
        </Row>

        <Row className="pt-5">
          <Col sm={6} lg={5}>
            <div className="ads_box ads_img1 mb-5 mb-md-0">
              <h4 className="mb-0">GET YOUR FREE</h4>
              <h5>CHEESE FRIES</h5>
              <Link to="/menu" className="btn btn_red px-4 rounded-0">
                Learn More
              </Link>
            </div>
          </Col>
          <Col sm={6} lg={7}>
            <div className="ads_box ads_img2">
              <h4 className="mb-0">COMBO OFFER</h4>
              <h5>BURGER + COKE</h5>
              <Link to="/menu" className="btn btn_red px-4 rounded-0">
                Learn More
              </Link>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Section3;