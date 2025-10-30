import React from "react";
import Footer from "./Footer";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <div className="hero-section">
        <div className="container text-center text-white fw-bold heading d-flex flex-column justify-content-center h-100">
          <h1 className="display-1 fw-semibold ">Welcome To Royal Hotel !</h1>
          {/* <p className="lead">
            Explore the world's best hotels with ease. Discover exclusive deals,
            compare top-rated stays, and book your ideal getaway. Luxury,
            comfort, and unforgettable experiences are just a click away.
          </p> */}
          <h3 className="ms-auto mt-4">~ Come In As Guests, Leave As Family</h3>
        </div>
      </div>
      <section className="features-section py-5">
        <div className="container mt-5 mb-5">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Our Premium Amenities</h2>
            <p className="text-muted">
              Experience world-class services designed for your comfort
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-3">
              <div className="card feature-card text-center p-4 shadow-sm">
                <div className="icon-circle mx-auto mb-3">
                  <i className="bi bi-water"></i>
                </div>
                <h6 className="fw-bold">Infinity Pool</h6>
                <p>
                  Relax in our rooftop infinity pool with breathtaking views.
                </p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card feature-card text-center p-4 shadow-sm">
                <div className="icon-circle mx-auto mb-3">
                  <i className="bi bi-flower1"></i>
                </div>
                <h6 className="fw-bold">Spa & Wellness</h6>
                <p>Rejuvenate your mind and body with luxury spa treatments.</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card feature-card text-center p-4 shadow-sm">
                <div className="icon-circle mx-auto mb-3">
                  <i className="bi bi-building-check"></i>
                </div>
                <h6 className="fw-bold">Event Halls</h6>
                <p>Perfect venues for business meetings and celebrations.</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card feature-card text-center p-4 shadow-sm">
                <div className="icon-circle mx-auto mb-3">
                  <i className="bi bi-cup-hot"></i>
                </div>
                <h6 className="fw-bold">Fine Dining</h6>
                <p>Enjoy gourmet meals prepared by world-class chefs.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="luxury-intro-section py-5">
        <div className="container mt-5 mb-5">
          <div className="row align-items-center">
            {/* Left side images */}
            <div className="col-md-6">
              <div className="row g-3">
                <div className="col-12">
                  <img
                    src="public\hr3.jpg"
                    alt="Luxury Room"
                    className="img-fluid rounded shadow"
                  />
                </div>
                <div className="col-6">
                  <img
                    src="public\hr6.webp"
                    alt="Hotel Lobby"
                    className="img-fluid rounded shadow"
                  />
                </div>
                <div className="col-6">
                  <img
                    src="public\hr10.jpg"
                    alt="Lounge Area"
                    className="img-fluid rounded shadow"
                  />
                </div>
              </div>
            </div>

            {/* Right side content */}
            <div className="col-md-6 p-5">
              <h6 className="text-uppercase text-brown fw-bold">
                Welcome To Royal Luxury
              </h6>
              <h2 className="fw-bold mb-3">Your Gateway To Luxurious Stays</h2>
              <p className="text-muted">
                Welcome to Royal Hotel, your sanctuary in the heart of the city.
                We believe every journey deserves a unique and comfortable stay,
                and we’re here to provide you with the perfect balance of
                luxury, relaxation, and modern amenities. With beautifully
                designed rooms and suites, exceptional dining, and attentive
                service, Royal Hotel is a home away from home for both business
                and leisure travelers.
              </p>

              {/* Feature icons */}
              <div className="d-flex align-items-center mb-3">
                <div className="feature-icon mx-3">
                  <i className="bi bi-wifi"></i>
                </div>
                <span className="fw-bold">Free High-Speed Wi‑Fi</span>
              </div>

              <div className="d-flex align-items-center mb-4">
                <div className="feature-icon mx-3">
                  <i className="bi bi-headset"></i>
                </div>
                <span className="fw-bold">24/7 Support</span>
              </div>

              {/* Learn More Button */}
              <a
                href="/about"
                className="btn btn-brown fw-bold px-4 py-2 btn-lg"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
