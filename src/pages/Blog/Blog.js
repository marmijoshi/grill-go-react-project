// src/pages/Blog/Blog.js
import React, { useState } from "react";
import { Container, Row, Col, Card, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import Layout from "../../components/Layouts/Layout";
import "../../styles/BlogStyle.css";

// Import images
import BlogImage1 from "../../assets/menu/burger-11.jpg";
import BlogImage2 from "../../assets/menu/burger-12.jpg";
import BlogImage3 from "../../assets/menu/burger-13.jpg";
import BlogImage4 from "../../assets/menu/burger-14.jpg";
import BlogImage5 from "../../assets/menu/burger-15.jpg";
import BlogImage6 from "../../assets/menu/burger-16.jpg";

// Blog posts data
const blogPosts = [
  {
    id: 1,
    title: "The Secret Behind Our Tandoori Chicken Burger",
    excerpt:
      "Discover the authentic spices and techniques that make our tandoori chicken burger a bestseller. Learn about our special marinade process...",
    image: BlogImage1,
    category: "Recipes",
    author: "Chef Rajesh Kumar",
    date: "Oct 5, 2025",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "10 Health Benefits of Indian Spices in Our Burgers",
    excerpt:
      "Indian spices are not just about flavor - they're packed with health benefits. Learn how turmeric, cumin, and coriander make our burgers healthier...",
    image: BlogImage2,
    category: "Health",
    author: "Priya Sharma",
    date: "Oct 3, 2025",
    readTime: "7 min read",
  },
  {
    id: 3,
    title: "Behind The Scenes: A Day at Grill Go Kitchen",
    excerpt:
      "Ever wondered what goes on behind the scenes at Grill Go? Take a virtual tour of our kitchen and meet the team that crafts your favorite burgers...",
    image: BlogImage3,
    category: "Behind The Scenes",
    author: "Amit Patel",
    date: "Sep 28, 2025",
    readTime: "4 min read",
  },
  {
    id: 4,
    title: "The Journey of Mumbai Masala Burger",
    excerpt:
      "From street food inspiration to our signature burger - the story of how Mumbai's iconic flavors inspired our most popular vegetarian burger...",
    image: BlogImage4,
    category: "Stories",
    author: "Marmi Joshi",
    date: "Sep 25, 2025",
    readTime: "6 min read",
  },
  {
    id: 5,
    title: "Vegan Options: Our Plant-Based Burger Range",
    excerpt:
      "Going vegan? We've got you covered! Explore our delicious plant-based burger options that don't compromise on taste or nutrition...",
    image: BlogImage5,
    category: "Menu Updates",
    author: "Chef Rajesh Kumar",
    date: "Sep 20, 2025",
    readTime: "5 min read",
  },
  {
    id: 6,
    title: "Perfect Pairings: What to Drink with Your Burger",
    excerpt:
      "Elevate your burger experience with the perfect beverage pairing. From traditional masala chai to modern smoothies, find your ideal match...",
    image: BlogImage6,
    category: "Tips & Tricks",
    author: "Priya Sharma",
    date: "Sep 15, 2025",
    readTime: "4 min read",
  },
];

function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Get unique categories
  const categories = ["all", ...new Set(blogPosts.map((post) => post.category))];

  // Filter posts by category
  const filteredPosts =
    selectedCategory === "all"
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  return (
    <Layout>
      <section className="blog_page">
        <Container>
          {/* Header */}
          <Row>
            <Col lg={12} className="text-center mb-5">
              <h1 className="blog_title">Our Blog</h1>
              <p className="blog_subtitle">
                Stories, recipes, and insights from the Grill Go kitchen
              </p>
            </Col>
          </Row>

          {/* Category Filter */}
          <Row className="mb-5">
            <Col lg={12}>
              <div className="blog_categories text-center">
                {categories.map((category) => (
                  <button
                    key={category}
                    className={`category_btn ${
                      selectedCategory === category ? "active" : ""
                    }`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category === "all" ? "All Posts" : category}
                  </button>
                ))}
              </div>
            </Col>
          </Row>

          {/* Featured Post */}
          {selectedCategory === "all" && (
            <Row className="mb-5">
              <Col lg={12}>
                <Card className="featured_post">
                  <Row className="g-0">
                    <Col md={6}>
                      <div className="featured_image">
                        <img
                          src={blogPosts[0].image}
                          alt={blogPosts[0].title}
                          className="img-fluid"
                        />
                        <Badge bg="danger" className="featured_badge">
                          Featured
                        </Badge>
                      </div>
                    </Col>
                    <Col md={6}>
                      <Card.Body className="featured_content">
                        <Badge bg="warning" text="dark" className="mb-3">
                          {blogPosts[0].category}
                        </Badge>
                        <h2>{blogPosts[0].title}</h2>
                        <p className="excerpt">{blogPosts[0].excerpt}</p>
                        <div className="post_meta">
                          <span>
                            <i className="bi bi-person"></i> {blogPosts[0].author}
                          </span>
                          <span>
                            <i className="bi bi-calendar"></i> {blogPosts[0].date}
                          </span>
                          <span>
                            <i className="bi bi-clock"></i> {blogPosts[0].readTime}
                          </span>
                        </div>
                        <Link to={`/blog/${blogPosts[0].id}`} className="btn btn_red mt-3">
                          Read More
                        </Link>
                      </Card.Body>
                    </Col>
                  </Row>
                </Card>
              </Col>
            </Row>
          )}

          {/* Blog Posts Grid */}
          <Row>
            {filteredPosts.slice(selectedCategory === "all" ? 1 : 0).map((post) => (
              <Col md={6} lg={4} key={post.id} className="mb-4">
                <Card className="blog_card h-100">
                  <div className="blog_card_image">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="card-img-top"
                    />
                    <Badge bg="warning" text="dark" className="category_badge">
                      {post.category}
                    </Badge>
                  </div>
                  <Card.Body>
                    <Card.Title>{post.title}</Card.Title>
                    <Card.Text>{post.excerpt}</Card.Text>
                    <div className="post_meta">
                      <div className="meta_item">
                        <i className="bi bi-person"></i>
                        <span>{post.author}</span>
                      </div>
                      <div className="meta_item">
                        <i className="bi bi-calendar"></i>
                        <span>{post.date}</span>
                      </div>
                      <div className="meta_item">
                        <i className="bi bi-clock"></i>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </Card.Body>
                  <Card.Footer>
                    <Link to={`/blog/${post.id}`} className="read_more">
                      Read Full Article <i className="bi bi-arrow-right"></i>
                    </Link>
                  </Card.Footer>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Newsletter Section */}
          <Row className="mt-5">
            <Col lg={8} className="mx-auto">
              <div className="newsletter_section text-center">
                <h3>Subscribe to Our Newsletter</h3>
                <p>
                  Get the latest recipes, stories, and exclusive offers delivered
                  to your inbox
                </p>
                <div className="newsletter_form">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="form-control"
                  />
                  <button className="btn btn_red">Subscribe</button>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </Layout>
  );
}

export default Blog;