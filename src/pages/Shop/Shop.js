// src/pages/Shop/Shop.js
import React, { useState } from "react";
import { Container, Row, Col, Form } from "react-bootstrap";
import Layout from "../../components/Layouts/Layout";
import Cards from "../../components/Cards";
import "../../styles/ShopStyle.css";

// Import images
import Tee from "../../assets/merch/tshirt.png";
import Cap from "../../assets/merch/cap.png";
import Hoodie from "../../assets/merch/hoodie.png";
import Keychain from "../../assets/merch/keychain.png";
import Phonecase from "../../assets/merch/phonecase.jpeg";
import Cup from "../../assets/merch/cup.png";
import Bottle from "../../assets/merch/bottle.png";
import Book from "../../assets/merch/book.png";

// Merchandise data
const merchandiseData = [
  {
    id: "merch-001",
    image: Tee,
    title: "Grill Go T-Shirt",
    paragraph: "Premium cotton t-shirt with Grill Go logo",
    rating: 5,
    price: 499,
    category: "apparel",
  },
  {
    id: "merch-002",
    image: Cap,
    title: "Grill Go Cap",
    paragraph: "Stylish snapback cap with embroidered logo",
    rating: 4.5,
    price: 349,
    category: "apparel",
  },
  {
    id: "merch-003",
    image: Keychain,
    title: "Burger Keychain",
    paragraph: "Cute burger-shaped keychain, perfect gift",
    rating: 4,
    price: 149,
    category: "accessories",
  },
  {
    id: "merch-004",
    image: Cup,
    title: "Grill Go Mug",
    paragraph: "Ceramic coffee mug with heat-resistant design",
    rating: 4.5,
    price: 299,
    category: "drinkware",
  },
  {
    id: "merch-005",
    image: Book,
    title: "Recipe Book",
    paragraph: "Secret recipes from our master chefs",
    rating: 5,
    price: 599,
    category: "books",
  },
  {
    id: "merch-006",
    image: Hoodie,
    title: "Grill Go Hoodie",
    paragraph: "Warm and comfortable hoodie for burger lovers",
    rating: 5,
    price: 1299,
    category: "apparel",
  },
  {
    id: "merch-007",
    image: Phonecase,
    title: "Burger Phone Case",
    paragraph: "Protective phone case with burger design",
    rating: 4,
    price: 399,
    category: "accessories",
  },
  {
    id: "merch-008",
    image: Bottle,
    title: "Water Bottle",
    paragraph: "Stainless steel water bottle, keeps drinks cold",
    rating: 4.5,
    price: 449,
    category: "drinkware",
  },
];

// Rating function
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

function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");

  // Filter by category
  const filterByCategory = (items) => {
    if (selectedCategory === "all") return items;
    return items.filter((item) => item.category === selectedCategory);
  };

  // Filter by search
  const filterBySearch = (items) => {
    if (!searchQuery) return items;
    return items.filter((item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  // Sort items
  const sortItems = (items) => {
    const sortedItems = [...items];
    switch (sortBy) {
      case "price-low":
        return sortedItems.sort((a, b) => a.price - b.price);
      case "price-high":
        return sortedItems.sort((a, b) => b.price - a.price);
      case "rating":
        return sortedItems.sort((a, b) => b.rating - a.rating);
      case "name":
        return sortedItems.sort((a, b) => a.title.localeCompare(b.title));
      default:
        return sortedItems;
    }
  };

  // Apply all filters
  const getFilteredItems = () => {
    let items = merchandiseData;
    items = filterByCategory(items);
    items = filterBySearch(items);
    items = sortItems(items);
    return items;
  };

  const filteredItems = getFilteredItems();

  return (
    <Layout>
      <section className="shop_page">
        <Container>
          {/* Header */}
          <Row>
            <Col lg={12} className="text-center mb-5">
              <h1 className="shop_title">Grill Go Merchandise</h1>
              <p className="shop_subtitle">
                Show your love for burgers with our exclusive merchandise
              </p>
            </Col>
          </Row>

          {/* Filter Bar */}
          <Row className="mb-5">
            <Col lg={12}>
              <div className="filter_bar">
                {/* Categories */}
                <div className="category_filters">
                  <button
                    className={`category_btn ${
                      selectedCategory === "all" ? "active" : ""
                    }`}
                    onClick={() => setSelectedCategory("all")}
                  >
                    All Items
                  </button>
                  <button
                    className={`category_btn ${
                      selectedCategory === "apparel" ? "active" : ""
                    }`}
                    onClick={() => setSelectedCategory("apparel")}
                  >
                    Apparel
                  </button>
                  <button
                    className={`category_btn ${
                      selectedCategory === "accessories" ? "active" : ""
                    }`}
                    onClick={() => setSelectedCategory("accessories")}
                  >
                    Accessories
                  </button>
                  <button
                    className={`category_btn ${
                      selectedCategory === "drinkware" ? "active" : ""
                    }`}
                    onClick={() => setSelectedCategory("drinkware")}
                  >
                    Drinkware
                  </button>
                  <button
                    className={`category_btn ${
                      selectedCategory === "books" ? "active" : ""
                    }`}
                    onClick={() => setSelectedCategory("books")}
                  >
                    Books
                  </button>
                </div>

                {/* Search and Sort */}
                <div className="search_sort_wrapper">
                  <div className="search_box">
                    <i className="bi bi-search"></i>
                    <input
                      type="text"
                      placeholder="Search merchandise..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>

                  <Form.Select
                    className="sort_select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="default">Sort By</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Rating: High to Low</option>
                    <option value="name">Name: A to Z</option>
                  </Form.Select>
                </div>
              </div>
            </Col>
          </Row>

          {/* Results Count */}
          <Row>
            <Col lg={12} className="mb-4">
              <p className="results_count">
                Showing {filteredItems.length} of {merchandiseData.length} items
              </p>
            </Col>
          </Row>

          {/* Shop Items */}
          <Row>
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <Cards
                  key={item.id}
                  id={item.id}
                  image={item.image}
                  rating={item.rating}
                  title={item.title}
                  paragraph={item.paragraph}
                  price={item.price}
                  renderRatingIcons={renderRatingIcons}
                />
              ))
            ) : (
              <Col lg={12} className="text-center">
                <div className="no_results">
                  <i className="bi bi-search" style={{ fontSize: "3rem" }}></i>
                  <h4>No items found</h4>
                  <p>Try adjusting your search or filter criteria</p>
                </div>
              </Col>
            )}
          </Row>

          {/* Info Banner */}
          <Row className="mt-5">
            <Col lg={12}>
              <div className="shop_info_banner">
                <Row>
                  <Col md={4} className="text-center mb-4 mb-md-0">
                    <i className="bi bi-truck info_icon"></i>
                    <h5>Free Shipping</h5>
                    <p>On orders above ₹999</p>
                  </Col>
                  <Col md={4} className="text-center mb-4 mb-md-0">
                    <i className="bi bi-arrow-clockwise info_icon"></i>
                    <h5>Easy Returns</h5>
                    <p>30-day return policy</p>
                  </Col>
                  <Col md={4} className="text-center">
                    <i className="bi bi-shield-check info_icon"></i>
                    <h5>Secure Payment</h5>
                    <p>100% secure transactions</p>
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

export default Shop;