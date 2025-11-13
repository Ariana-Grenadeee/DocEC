import React from "react";
import "./AboutUs.css";

import docabout from "./assets/docabout.png";
import abouteye from "./assets/abouteye.png";
import opteme from "./assets/opteme.png";
import recep from "./assets/recep.png";
import sales from "./assets/sales.png";
import clean from "./assets/clean.png";
import loc from "./assets/loc.png";

const AboutUs = () => {
  return (
    <div className="about-container">
      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="about-hero-text">
          <h1>Welcome to Doctor EC Optical Clinic!</h1>
          <p>
            Learn more about our story, our mission, and our commitment to
            providing exceptional eye care for every patient.
          </p>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section">
        <h2>About Us</h2>
        <div className="about-content">
          <div className="about-item">
            <img src={docabout} alt="Our Mission" />
            <div>
              <h3>OUR MISSION</h3>
              <p>
                Our mission at Doctor EC Optical Clinic is to provide
                exceptional and compassionate eye care that enhances vision and
                improves quality of life. We are dedicated to delivering
                accurate eye examinations, personalized treatment, and
                high-quality eyewear to help every patient see clearly and
                confidently.
              </p>
            </div>
          </div>

          <div className="about-item reverse">
            <div>
              <h3>OUR VISION</h3>
              <p>
                Our vision is to be a trusted leader in eye care, recognized for
                excellence, innovation, and patient-centered service. We strive
                to promote healthy vision for every individual and to make
                quality eye care accessible to our community.
              </p>
            </div>
            <img src={abouteye} alt="Our Vision" />
          </div>
        </div>
      </section>

      {/* STAFF SECTION */}
      <section className="staff-section">
        <h2>STAFFS</h2>
        <div className="staff-grid">
          <div className="staff-card">
            <img src={opteme} alt="Optometrist" />
            <div>
              <h4>Optometrist/Owner</h4>
              <p>
                A licensed optometrist dedicated to providing quality eye care
                and personalized vision solutions.
              </p>
            </div>
          </div>

          <div className="staff-card">
            <img src={recep} alt="Receptionist" />
            <div>
              <h4>Receptionist</h4>
              <p>
                Welcomes patients, manages appointments, and ensures a smooth
                and friendly clinic experience.
              </p>
            </div>
          </div>

          <div className="staff-card">
            <img src={sales} alt="Sales Assistant" />
            <div>
              <h4>Sales Assistant</h4>
              <p>
                Assists patients in selecting eyewear, provides product
                information, and ensures excellent customer service.
              </p>
            </div>
          </div>

          <div className="staff-card">
            <img src={clean} alt="Cleaning Staff" />
            <div>
              <h4>Cleaning Staff</h4>
              <p>
                Maintains cleanliness and ensures a safe, hygienic, and
                comfortable clinic environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION SECTION */}
      <section className="location-section">
        <div className="location-content">
          <img src={loc} alt="Map" />
          <div className="location-text">
            <h3>LOCATION DETAILS</h3>
            <p>
              Strong Republic Nautical Highway, Roxas, Oriental Mindoro,
              Philippines
            </p>
            <h4>Visit Us in our Socials</h4>
            <p>
              doctorecopticalclinic@gmail.com <br />
              facebook.com/doctorecopticalclinic <br />
              0912 345 6789
            </p>
          </div>
        </div>
      </section>

      {/* MESSAGE SECTION */}
      <section className="message-section">
        <h2>Message Us</h2>
        <form className="message-form">
          <div className="form-row">
            <input type="text" placeholder="Name:" />
            <input type="email" placeholder="Email:" />
          </div>
          <textarea placeholder="Message:" rows="5"></textarea>
          <button type="submit">Send</button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="footer-section">
        <p>© 2025 Doctor EC Optical Clinic. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default AboutUs;
