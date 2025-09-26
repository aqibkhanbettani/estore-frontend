import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

// Import product images
import Praduct1 from "../src/assets/Praduct1.jpg";
import Praduct2 from "../src/assets/Praduct2.jpg";
import Praduct3 from "../src/assets/Praduct3.jpg";
import Praduct4 from "../src/assets/Praduct4.jpg";
import Praduct5 from "../src/assets/Praduct5.jpg";
import shop from "../src/assets/shop.jpg";

// Shop by Category images
import head from "../src/assets/head.jpg";
import ipone from "../src/assets/ipone.jpg";
import watch from "../src/assets/watch.webp";
import laptop from "../src/assets/laptop.jpg";

function Home() {
  // Best Seller Products
  const bestSellers = [
    { name: "Bluetooth Speaker", desc: "Enjoy powerful sound wherever you are." },
    { name: "Casual T-Shirt", desc: "Soft fabric and modern design for everyday wear." },
    { name: "Gaming Mouse", desc: "Precision and speed for pro-level gaming." },
  ];

  // Featured Products with local images
  const products = [
    { name: "Wireless Headphones", desc: "Experience crystal clear sound with comfort.", img: Praduct1 },
    { name: "Smart Watch", desc: "Track your fitness and stay connected on the go.", img: Praduct2 },
    { name: "Running Shoes", desc: "Lightweight and durable for your daily runs.", img: Praduct3 },
    { name: "Backpack", desc: "Spacious and stylish for work, travel, and more.", img: Praduct4 },
    { name: "Sunglasses", desc: "Protect your eyes with style and UV safety.", img: Praduct5 },
  ];

  // Shop by Category
  const categories = [
    { name: "Laptop", img: laptop },
    { name: "Mobile", img: ipone },
    { name: "Watch", img: watch },
    { name: "Headphone", img: head },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="back d-flex flex-column justify-content-center align-items-center text-center text-white py-5">
        <h1 style={{ fontSize: "50px", fontWeight: "bolder" }}>
          E-Store – Your One-Stop Online Shop
        </h1>
        <p className="lead mt-3">
          Discover the latest products at the best prices, with fast delivery and a seamless shopping experience.
        </p>
        <div className="mt-4">
          <Link to="/product" className="btn btn-primary btn-lg me-3 shadow">
            Shop Now
          </Link>
          <Link to="/about" className="btn btn-outline-light btn-lg shadow">
            Learn More
          </Link>
        </div>
      </div>

      {/* Featured Products Section */}
      <div className="container my-5">
        <h2 className="text-center mb-5 fw-bold">🌟 Featured Products</h2>
        <div className="row g-4 mb-4 justify-content-center">
          {products.slice(0, 3).map((item, index) => (
            <div className="col-md-4 col-sm-6" key={index}>
              <div className="card shadow-sm border-0 rounded-3 product-card">
                <img src={item.img} className="card-img-top" alt={item.name} />
                <div className="card-body text-center p-3">
                  <h6 className="card-title fw-bold mb-2">{item.name}</h6>
                  <p className="card-text text-muted small">{item.desc}</p>
                  <Link to="/product" className="btn btn-sm btn-primary shadow-sm">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row g-4 justify-content-center">
          {products.slice(3, 5).map((item, index) => (
            <div className="col-md-5 col-sm-6" key={index}>
              <div className="card shadow-sm border-0 rounded-3 product-card">
                <img src={item.img} className="card-img-top" alt={item.name} />
                <div className="card-body text-center p-3">
                  <h6 className="card-title fw-bold mb-2">{item.name}</h6>
                  <p className="card-text text-muted small">{item.desc}</p>
                  <Link to="/product" className="btn btn-sm btn-primary shadow-sm">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <Link to="/product" className="btn btn-lg btn-outline-primary shadow-sm">
            View All Products
          </Link>
        </div>
      </div>

      {/* Best Seller Section */}
      <div className="container my-5">
        <h2 className="text-center mb-5 fw-bold">🔥 Best Seller</h2>
        <div className="row g-4 justify-content-center">
          {bestSellers.map((item, index) => (
            <div className="col-md-4 col-sm-6" key={index}>
              <div className="card shadow-sm border-0 rounded-3 product-card">
                <img src={shop} className="card-img-top" alt={item.name} />
                <div className="card-body text-center p-3">
                  <h6 className="card-title fw-bold mb-2">{item.name}</h6>
                  <p className="card-text text-muted small">{item.desc}</p>
                  <Link to="/product" className="btn btn-sm btn-primary shadow-sm">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <Link to="/new-arrival" className="btn btn-lg btn-outline-success shadow-sm">
            🔥 New Arrival
          </Link>
        </div>
      </div>

      {/* Shop by Category Section */}
      <div className="shop-category py-5">
        <div className="container">
          <h2 className="text-center text-white mb-5 fw-bold">🛍️ Shop by Category</h2>
          <div className="row g-4 justify-content-center">
            {categories.map((item, index) => (
              <div className="col-md-3 col-sm-6" key={index}>
                <div className="card shadow-sm border-0 rounded-3 category-card h-100">
                  <img src={item.img} className="card-img-top" alt={item.name} />
                  <div className="card-body text-center">
                    <h6 className="card-title fw-bold mb-3">{item.name}</h6>
                    <Link to="/category" className="btn btn-sm category-btn">
                      Explore
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Customer Views Section */}
      <div className="customer-views py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">💬 What Our Customers Say</h2>
          <div className="row g-4 justify-content-center">
            {[
              {
                name: "John Doe",
                review: "Amazing quality and super fast delivery! Highly recommend.",
                img: "https://randomuser.me/api/portraits/men/32.jpg",
              },
              {
                name: "Sarah Lee",
                review: "Great shopping experience. Products are exactly as described.",
                img: "https://randomuser.me/api/portraits/women/44.jpg",
              },
              {
                name: "Michael Smith",
                review: "Customer support was very helpful and responsive. Loved it!",
                img: "https://randomuser.me/api/portraits/men/65.jpg",
              },
            ].map((item, index) => (
              <div className="col-md-4 col-sm-6" key={index}>
                <div className="card shadow-sm border-0 rounded-3 text-center p-4 h-100">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="rounded-circle mx-auto mb-3"
                    style={{ width: "80px", height: "80px", objectFit: "cover" }}
                  />
                  <p className="text-muted small">"{item.review}"</p>
                  <h6 className="fw-bold mt-3">{item.name}</h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <footer className="footer bg-dark text-light pt-5 pb-3 mt-5">
        <div className="container">
          <div className="row">
            {/* Logo & About */}
            <div className="col-md-4 mb-4">
              <h3 className="fw-bold">
                <span style={{ color: "red" }}>E</span>-Store
              </h3>
              <p className="small text-muted">
                Your one-stop online shop for the best products at unbeatable
                prices. Fast delivery and excellent customer service.
              </p>
            </div>

            {/* Quick Links */}
            <div className="col-md-4 mb-4">
              <h6 className="fw-bold mb-3">Quick Links</h6>
              <ul className="list-unstyled">
                <li><Link className="text-light text-decoration-none" to="/">Home</Link></li>
                <li><Link className="text-light text-decoration-none" to="/about">About</Link></li>
                <li><Link className="text-light text-decoration-none" to="/product">Products</Link></li>
                <li><Link className="text-light text-decoration-none" to="/contact">Contact</Link></li>
                <li><Link className="text-light text-decoration-none" to="/admin">Admin</Link></li>
              </ul>
            </div>

            {/* Contact & Social */}
            <div className="col-md-4 mb-4">
              <h6 className="fw-bold mb-3">Get in Touch</h6>
              <p className="small text-light ">📍 123 E-Store Street, New York</p>
              <p className="small text-light">📞 +1 234 567 890</p>
              <p className="small text-light">✉️ support@estore.com</p>

              <div className="d-flex gap-3 mt-3">
                <a href="https://facebook.com" className="text-light fs-5" target="_blank" rel="noreferrer"><FaFacebook /></a>
                <a href="https://twitter.com" className="text-light fs-5" target="_blank" rel="noreferrer"><FaTwitter /></a>
                <a href="https://instagram.com" className="text-light fs-5" target="_blank" rel="noreferrer"><FaInstagram /></a>
                <a href="https://linkedin.com" className="text-light fs-5" target="_blank" rel="noreferrer"><FaLinkedin /></a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <hr className="bg-secondary" />
          <div className="text-center small text-muted">
            © {new Date().getFullYear()} <span style={{ color: "red" }}>E</span>-Store. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
