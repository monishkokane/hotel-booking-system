import React, { useState } from "react";
import Swal from "sweetalert2";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    Swal.fire({
      icon: "success",
      title: "Message Sent",
      text: "Thank you for contacting us! We’ll get back to you soon.",
      confirmButtonColor: "#a1744a",
    });

    // Clear form
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <div className="contact-hero text-center">
        <h1 className="heading">Contact Us</h1>
      </div>

      <div className="container py-5 mt-3 mb-5">
        <div className="row g-4">
          {/* Contact Info */}
          <div className="col-md-4">
            <div className="contact-card text-center p-4 shadow-sm">
              <i className="fas fa-phone-alt contact-icon"></i>
              <h5 className="fw-bold mt-3">Call Us</h5>
              <p>+91 95456 78903</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="contact-card text-center p-4 shadow-sm">
              <i className="fas fa-envelope contact-icon"></i>
              <h5 className="fw-bold mt-3">Email Us</h5>
              <p>info@royalhotel.com</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="contact-card text-center p-4 shadow-sm">
              <i className="fas fa-map-marker-alt contact-icon"></i>
              <h5 className="fw-bold mt-3">Visit Us</h5>
              <p>123 Royal Street, Mumbai, India</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="row mt-5 mb-5">
          <div className="col-md-6">
            <form
              className="contact-form p-4 shadow-sm"
              onSubmit={handleSubmit}
            >
              <h4 className="fw-bold mb-4">Send Us a Message</h4>
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Your Message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>
              </div>
              <button type="submit" className="btn btn-dark w-100">
                Send Message
              </button>
            </form>
          </div>

          <div className="col-md-6 contact-img">
            <img
              src="public\contact1.jpg"
              alt="contact"
              width="640px"
              height="400px"

              style={{cursor:"pointer"}}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
