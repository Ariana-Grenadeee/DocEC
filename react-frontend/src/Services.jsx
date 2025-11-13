import React from "react";
import "./Services.css";

import inPerson from "./assets/inperson.png";
import phoneCall from "./assets/phonecall.png";
import videoConf from "./assets/videocall.png";
import clinic from "./assets/clinic.jpg";

function Services() {
  return (
    <div className="services-container">
      {/* HERO SECTION */}
      <section className="services-hero">
        <div className="services-hero-text">
          <h2>Welcome to Doctor EC Optical Clinic!</h2>
          <p>
            Choose the appointment type that fits your schedule and experience
            quality eye care made just for you.
          </p>
        </div>
      </section>

      {/* CONSULTATION SECTION */}
      <section className="consultation-section">
        <h3>Consultation Appointment</h3>

        {/* Service Card 1 */}
        <div className="service-card">
          <img src={inPerson} alt="In-person Appointment" />
          <div className="service-text">
            <h4>In-person Appointment</h4>
            <p>
              Experience personalized eye care with our in-person consultations
              at Doctor EC Optical Clinic. Our licensed optometrists provide
              thorough eye examinations, accurate prescriptions, and professional
              advice tailored to your vision needs. Visit us for a complete and
              comfortable eye check-up, eyewear fitting, or treatment in a safe
              and welcoming environment.
            </p>
            <button className="book-btn">Book Now</button>
          </div>
        </div>

        {/* Service Card 2 */}
        <div className="service-card">
          <img src={phoneCall} alt="Phone Call Appointment" />
          <div className="service-text">
            <h4>Phone Call Appointment</h4>
            <p>
              Book your eye-check easily through a phone call with Doctor EC Optical
              Clinic. Our friendly staff will assist you in scheduling your appointment,
              answering inquiries, and providing information about our services.
              Enjoy a quick and convenient way to plan your visit with just one call.
            </p>
            <button className="book-btn">Book Now</button>
          </div>
        </div>

        {/* Service Card 3 */}
        <div className="service-card">
          <img src={videoConf} alt="Video Conference Appointment" />
          <div className="service-text">
            <h4>Video Conference Appointment</h4>
            <p>
              Doctor EC Optical Clinic offers convenient video consultations for
              patients who prefer remote eye care. Through a secure online platform,
              our optometrists can discuss your eye concerns, provide professional
              advice, and guide you on proper eye care or follow-up treatments—all
              from the comfort of your home.
            </p>
            <button className="book-btn">Book Now</button>
          </div>
        </div>
      </section>

      {/* ABOUT SERVICES SECTION */}
      <section className="about-services-section">
        <div className="about-services-img">
          <img src={clinic} alt="Clinic Interior" />
        </div>
        <div className="about-services-text">
          <h3>Our Services</h3>
          <p>
            Doctor EC Optical Clinic provides comprehensive optical and eye care
            solutions for all ages. Our services include eye exams, prescription
            glasses and contact lenses, and treatments for eye conditions such as
            astigmatism or myopia.
          </p>
          <p>
            We also offer frame adjustments, eye disease screening, and personalized
            optical advice from our professional optometrists—ensuring your eyes
            get the best care possible.
          </p>
        </div>
      </section>

      {/* BEST DEALS SECTION */}
      <section className="deals-section">
        <h3>Best Deals for Week</h3>
        <button className="order-btn">Order</button>
      </section>

      {/* FOOTER SECTION */}
      <footer className="footer-section">
        <p>© 2025 Doctor EC Optical Clinic. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Services;
