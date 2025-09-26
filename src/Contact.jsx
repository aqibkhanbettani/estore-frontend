import React, { useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Construct WhatsApp message
    const phoneNumber = "03330648347"; // Target number
    const text = `Name: ${name}\nEmail: ${email}\nMessage: ${message}`;

    // Open WhatsApp link
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank");

    // Clear form
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="container" style={{ marginTop: "120px" }}>
      {/* Heading */}
      <div className="text-center mb-5">
        <h2 className="fw-bold">📞 Contact Us</h2>
        <p className="text-muted">
          Have questions or need help? Reach out to us—we’d love to hear from you.
        </p>
      </div>

      <div className="row g-5">
        {/* Contact Info */}
        <div className="col-md-5">
          <h4 className="fw-bold mb-4">Get in Touch</h4>
          <p className="text-muted">
            We are here to assist you with any inquiries or support you may need. 
            Feel free to contact us via phone, email, or by visiting our office.
          </p>

          <div className="d-flex align-items-center mb-3">
            <FaMapMarkerAlt className="text-primary fs-5 me-3" />
            <span>123 E-Store Street, New York, USA</span>
          </div>

          <div className="d-flex align-items-center mb-3">
            <FaPhoneAlt className="text-primary fs-5 me-3" />
            <span>+1 234 567 890</span>
          </div>

          <div className="d-flex align-items-center">
            <FaEnvelope className="text-primary fs-5 me-3" />
            <span>support@estore.com</span>
          </div>
        </div>

        {/* Contact Form */}
        <div className="col-md-7">
          <div className="card shadow-sm border-0 rounded-3 p-4">
            <h5 className="fw-bold mb-4">Send Us a Message</h5>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label fw-semibold">
                  Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-semibold">
                  Email
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="message" className="form-label fw-semibold">
                  Message
                </label>
                <textarea
                  className="form-control"
                  id="message"
                  rows="5"
                  placeholder="Write your message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary px-4">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
