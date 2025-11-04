// src/pages/Menu/Menu.js
import React, { useState } from "react";
import { Container, Row, Col, Form } from "react-bootstrap";
import Layout from "../../components/Layouts/Layout";
import Cards from "../../components/Cards";
import "../../styles/MenuStyle.css";

// Import images
import Image1 from "../../assets/menu/burger-11.jpg";
import Image2 from "../../assets/menu/burger-12.jpg";
import Image3 from "../../assets/menu/burger-13.jpg";
import Image4 from "../../assets/menu/burger-14.jpg";
import Image5 from "../../assets/menu/burger-15.jpg";
import Image6 from "../../assets/menu/burger-16.jpg";
import Image7 from "../../assets/menu/burger-17.jpg";
import Image8 from "../../assets/menu/burger-18.jpg";

// Full menu data with Indian categories
const fullMenuData = [
  {
    id: "0001",
    image: Image1,
    title: "Tandoori Chicken Burger",
    paragraph:
      "Tandoori marinated chicken, mint chutney, onion, tomatoes, crispy lettuce",
    rating: 5,
    price: 129,
    category: "chicken",
  },
  {
    id: "0002",
    image: Image2,
    title: "Mumbai Masala Burger",
    paragraph: "Spicy aloo tikki, cheddar cheese, tangy tamarind chutney, sev",
    rating: 5,
    price: 99,
    category: "bestseller",
  },
  {
    id: "0003",
    image: Image3,
    title: "Paneer Tikka Burger",
    paragraph:
      "Grilled paneer tikka, mint mayo, capsicum, onion, fresh coriander",
    rating: 4,
    price: 119,
    category: "veg",
  },
  {
    id: "0004",
    image: Image4,
    title: "Desi Aloo Tikki Burger",
    paragraph:
      "Crispy aloo patty, green chutney, sweet chutney, masala mayo, onion",
    rating: 3.5,
    price: 89,
    category: "veg",
  },
  {
    id: "0005",
    image: Image5,
    title: "Chicken Seekh Burger",
    paragraph: "Spicy chicken seekh kebab, onion rings, mint raita, lettuce",
    rating: 3.0,
    price: 139,
    category: "bestseller",
  },
  {
    id: "0006",
    image: Image6,
    title: "Butter Chicken Burger",
    paragraph:
      "Butter chicken patty, creamy makhani sauce, cheese, crispy onion",
    rating: 3,
    price: 149,
    category: "chicken",
  },
  {
    id: "0007",
    image: Image7,
    title: "Rajma Galouti Burger",
    paragraph:
      "Rajma galouti patty, onion, tomato, green chutney, cheese slice",
    rating: 2.5,
    price: 99,
    category: "veg",
  },
  {
    id: "0008",
    image: Image8,
    title: "Street Style Tawa Burger",
    paragraph:
      "Mumbai street-style tawa patty, spicy pav bhaji masala, butter-toasted bun, cheese, onion",
    rating: 2.0,
    price: 109,
    category: "bestseller",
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

function Menu() {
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
    let items = fullMenuData;
    items = filterByCategory(items);
    items = filterBySearch(items);
    items = sortItems(items);
    return items;
  };

  const filteredItems = getFilteredItems();

  return (
    <Layout>
      <section className="menu_page">
        <Container>
          {/* Header */}
          <Row>
            <Col lg={12} className="text-center mb-5">
              <h1 className="menu_title">Our Complete Menu</h1>
              <p className="menu_subtitle">
                Explore our delicious range of burgers crafted with love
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
                      selectedCategory === "bestseller" ? "active" : ""
                    }`}
                    onClick={() => setSelectedCategory("bestseller")}
                  >
                    Bestsellers
                  </button>
                  <button
                    className={`category_btn ${
                      selectedCategory === "chicken" ? "active" : ""
                    }`}
                    onClick={() => setSelectedCategory("chicken")}
                  >
                    Chicken Special
                  </button>
                  <button
                    className={`category_btn ${
                      selectedCategory === "veg" ? "active" : ""
                    }`}
                    onClick={() => setSelectedCategory("veg")}
                  >
                    Pure Veg
                  </button>
                </div>

                {/* Search and Sort */}
                <div className="search_sort_wrapper">
                  <div className="search_box">
                    <i className="bi bi-search"></i>
                    <input
                      type="text"
                      placeholder="Search burgers..."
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
                Showing {filteredItems.length} of {fullMenuData.length} items
              </p>
            </Col>
          </Row>

          {/* Menu Items */}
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
        </Container>
      </section>
    </Layout>
  );
}

export default Menu;
