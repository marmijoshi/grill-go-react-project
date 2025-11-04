// src/components/Cards.js
import React, { useState } from "react";
import { Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

function Cards({
  id,
  image,
  rating,
  title,
  paragraph,
  price,
  renderRatingIcons,
}) {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();

    // Create cart item object
    const item = {
      id,
      image,
      title,
      paragraph,
      price,
      rating,
    };

    addToCart(item);

    // Show feedback animation
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1000);
  };

  return (
    <Col sm={6} lg={4} xl={3} className="mb-4">
      <Card className="overflow-hidden">
        <div className="overflow-hidden">
          <Card.Img variant="top" src={image} />
        </div>
        <Card.Body>
          <div className="d-flex align-items-center justify-content-between">
            <div className="item_rating">{renderRatingIcons(rating)}</div>
            <div className="wishlist">
              <i className="bi bi-heart"></i>
            </div>
          </div>
          <Card.Title>{title}</Card.Title>
          <Card.Text>{paragraph}</Card.Text>
          <div className="d-flex align-items-center justify-content-between">
            <div className="menu_price">
              <h5 className="mb-0">₹{price}</h5>
            </div>

            <div className="add_to_cart">
              <Link to="#" onClick={handleAddToCart}>
                <i
                  className={`bi ${isAdded ? "bi-check2" : "bi-bag"} me-2`}
                ></i>
                {isAdded ? "Added!" : "Add To Cart"}
              </Link>
            </div>
          </div>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default Cards;
