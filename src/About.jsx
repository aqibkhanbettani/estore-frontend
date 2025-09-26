import React from "react";
import { Link } from "react-router-dom";
import { FaUsers, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

function About() {
  return (
    <div>
      {/* About Us Section */}
      <div className="about-us py-5 bg-light">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">
            ✨ <FaUsers className="text-primary me-2" />
            About Us
          </h2>
          <p
            className="text-muted mx-auto"
            style={{ maxWidth: "700px", lineHeight: "1.8" }}
          >
            Welcome to <strong>E-Store</strong>, your trusted online destination
            for quality shopping. We specialize in delivering top-notch products
            across fashion, electronics, and lifestyle at affordable prices. Our
            mission is to create a seamless and secure shopping experience for
            every customer. At <strong>E-Store</strong>, shopping is simple,
            exciting, and accessible for everyone.
          </p>
        </div>
      </div>

      {/* Our Story */}
      <div className="container-fluid py-5 bg-white">
        <h2 className="fw-bold">📖 Our Story</h2>
        <p className="text-muted">
          Founded with a passion for innovation, <strong>E-Store</strong> began
          its journey to make shopping smarter and easier for everyone. Our
          story is about bringing quality products, trusted service, and
          unmatched convenience together, ensuring customers enjoy a seamless
          experience every time they shop with us.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="container my-5">
        <div className="d-flex flex-wrap justify-content-between">
          {/* Mission */}
          <div
            className="card shadow-sm border-0 rounded-3 mb-4"
            style={{ width: "48%" }}
          >
            <div className="card-body text-center p-4">
              <h4 className="fw-bold mb-3">🎯 Our Mission</h4>
              <p className="text-muted">
                Our mission is to provide customers with the highest quality
                products at affordable prices while ensuring exceptional
                customer service and a seamless online shopping experience.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div
            className="card shadow-sm border-0 rounded-3 mb-4"
            style={{ width: "48%" }}
          >
            <div className="card-body text-center p-4">
              <h4 className="fw-bold mb-3">🌟 Our Vision</h4>
              <p className="text-muted">
                Our vision is to become a global leader in e-commerce by setting
                benchmarks in quality, innovation, and reliability. We strive to
                build long-term relationships with customers worldwide.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="container my-5">
        <h2 className="fw-bold mb-4 text-start">💎 Our Core Values</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow-sm border-0 rounded-3 h-100">
              <div className="card-body">
                <h5 className="fw-bold mb-3">🤝 Integrity</h5>
                <p className="text-muted small">
                  We uphold the highest standards of honesty and transparency in
                  all our actions, ensuring trust and reliability.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 rounded-3 h-100">
              <div className="card-body">
                <h5 className="fw-bold mb-3">🙌 Customer First</h5>
                <p className="text-muted small">
                  Customers are at the heart of everything we do. We listen,
                  understand, and provide solutions that enhance their shopping
                  experience.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 rounded-3 h-100">
              <div className="card-body">
                <h5 className="fw-bold mb-3">🚀 Innovation</h5>
                <p className="text-muted small">
                  We embrace creativity and technology to deliver modern
                  solutions, staying ahead of trends in e-commerce.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Meet Our Team */}
      <div className="customer-views py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">👨‍💼 Meet Our Team</h2>
          <div className="row g-4 justify-content-center">
            {[
              {
                name: "John Doe",
                review:
                  "Amazing quality and super fast delivery! Highly recommend.",
                img: "https://randomuser.me/api/portraits/men/32.jpg",
              },
              {
                name: "Sarah Lee",
                review:
                  "Great shopping experience. Products are exactly as described.",
                img: "https://randomuser.me/api/portraits/women/44.jpg",
              },
              {
                name: "Michael Smith",
                review:
                  "Customer support was very helpful and responsive. Loved it!",
                img: "https://randomuser.me/api/portraits/men/65.jpg",
              },
            ].map((item, index) => (
              <div className="col-md-4 col-sm-6" key={index}>
                <div className="card shadow-sm border-0 rounded-3 text-center p-4 h-100">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="rounded-circle mx-auto mb-3"
                    style={{
                      width: "80px",
                      height: "80px",
                      objectFit: "cover",
                    }}
                  />
                  <p className="text-muted small">"{item.review}"</p>
                  <h6 className="fw-bold mt-3">{item.name}</h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="container my-5">
        <h2 className="fw-bold text-center mb-5">🌟 Why Choose Us</h2>
        <div className="row g-4 justify-content-center">
          {[
            {
              icon: "✅",
              title: "Quality Products",
              desc: "Every product meets the highest quality standards before it reaches you.",
            },
            {
              icon: "💲",
              title: "Affordable Prices",
              desc: "Get the best deals without compromising on quality or service.",
            },
            {
              icon: "⚡",
              title: "Fast Delivery",
              desc: "Quick and reliable delivery service right to your doorstep.",
            },
            {
              icon: "🤝",
              title: "24/7 Support",
              desc: "Our customer support team is always available to assist you anytime.",
            },
          ].map((card, index) => (
            <div className="col-md-6" key={index}>
              <div className="card shadow-sm border-0 rounded-3 h-100 p-4">
                <h5 className="fw-bold mb-2">
                  {card.icon} {card.title}
                </h5>
                <p className="text-muted small mb-0">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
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
                <li>
                  <Link className="text-light text-decoration-none" to="/">
                    Home
                  </Link>
                </li>
                <li>
                  <Link className="text-light text-decoration-none" to="/about">
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-light text-decoration-none"
                    to="/product"
                  >
                    Products
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-light text-decoration-none"
                    to="/contact"
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-light text-decoration-none"
                    to="/admin"
                  >
                    Admin
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact & Social */}
            <div className="col-md-4 mb-4">
              <h6 className="fw-bold mb-3">Get in Touch</h6>
              <p className="small text-light">📍 123 E-Store Street, New York</p>
              <p className="small text-light">📞 +1 234 567 890</p>
              <p className="small text-light">✉️ support@estore.com</p>

              <div className="d-flex gap-3 mt-3">
                <a
                  href="https://facebook.com"
                  className="text-light fs-5"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaFacebook />
                </a>
                <a
                  href="https://twitter.com"
                  className="text-light fs-5"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaTwitter />
                </a>
                <a
                  href="https://instagram.com"
                  className="text-light fs-5"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaInstagram />
                </a>
                <a
                  href="https://linkedin.com"
                  className="text-light fs-5"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaLinkedin />
                </a>
              </div>
            </div>
          </div>

          <hr className="bg-secondary" />
          <div className="text-center small text-muted">
            © {new Date().getFullYear()}{" "}
            <span style={{ color: "red" }}>E</span>-Store. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default About;
