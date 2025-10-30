import React from "react";
import Footer from "./Footer";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="about-hero ">
        <h1 className="fw-bold heading">About Royal Hotel</h1>
      </div>

      {/* Our Story */}
      <div className="container about-section">
        <div className="row align-items-center">
          <div className="col-md-6">
            <img
              src="public/about.jpeg"
              alt="Hotel"
              className="img-fluid rounded"
            />
          </div>
          <div className="col-md-6 p-5">
            <h2>Our Story</h2>
            <p>
              Welcome to Royal Hotel — where luxury meets comfort. For over a
              decade, we have been offering an unforgettable hospitality
              experience for travelers around the globe. Our mission is simple:
              to make every guest feel at home while enjoying world-class
              amenities.
            </p>
            <p>
              Whether you are here for business or leisure, Royal Hotel offers
              premium rooms, fine dining, and top-notch service to make your
              stay memorable.
            </p>
          </div>
        </div>
      </div>

      {/* for testimonal */}
   <div className="container testimonial-section my-5">
  <h2 className="text-center mb-5">Guest Testimonials</h2>
  <div className="row g-4">

    <div className="col-md-4">
      <div className="testimonial-card text-center p-4 shadow-lg">
        <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Guest" className="testimonial-img"/>
        <h5 className="mt-3">Sophia Williams</h5>
        <div className="stars mb-2">★★★★★</div>
        <p className="testimonial-text">"Royal Hotel exceeded my expectations! Luxurious rooms, delicious food, and excellent service."</p>
      </div>
    </div>

    <div className="col-md-4">
      <div className="testimonial-card text-center p-4 shadow-lg">
        <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Guest" className="testimonial-img"/>
        <h5 className="mt-3">James Anderson</h5>
        <div className="stars mb-2">★★★★★</div>
        <p className="testimonial-text">"The rooftop pool and spa were my favorite part! Truly a luxury getaway."</p>
      </div>
    </div>

    <div className="col-md-4">
      <div className="testimonial-card text-center p-4 shadow-lg">
        <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="Guest" className="testimonial-img"/>
        <h5 className="mt-3">Olivia Brown</h5>
        <div className="stars mb-2">★★★★★</div>
        <p className="testimonial-text">"An unforgettable experience! The staff made me feel like royalty from the moment I arrived."</p>
      </div>
    </div>

  </div>
</div>


      {/* Why Choose Us */}
      <div className="container about-section py-5">
        <h2 className="text-center mb-4 fw-bold">Why Choose Us</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="feature-card text-center p-4 shadow-sm">
              <div className="feature-icon">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <h5 className="fw-bold">Prime Location</h5>
              <p className="text-muted">
                Stay in the heart of the city with quick access to attractions,
                shopping, and dining.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card text-center p-4 shadow-sm">
              <div className="feature-icon">
                <i className="fas fa-user-check"></i>
              </div>
              <h5 className="fw-bold">Personalized Experience</h5>
              <p className="text-muted">
                We provide tailor-made stays with custom setups and curated
                recommendations.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card text-center p-4 shadow-sm">
              <div className="feature-icon">
                <i className="fas fa-leaf"></i>
              </div>
              <h5 className="fw-bold">Eco-Friendly Commitment</h5>
              <p className="text-muted">
                Enjoy luxury while supporting our green initiatives for a
                sustainable future.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center mb-5 my-2">
        <a href="/rooms" className="btn btn-brown fw-bold px-4 py-2 btn-lg">
          Book Your Stay
        </a>
      </div>
    </>
  );
};

export default About;
