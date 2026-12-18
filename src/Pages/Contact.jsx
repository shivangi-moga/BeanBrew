
import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">

      {/* Hero Section */}
      <section className="contact-hero">
        <div>
          <span>WE'D LOVE TO HEAR FROM YOU</span>
          <h1>Get In Touch</h1>
          <p>
            Have a question or want to enjoy a perfect cup
            of coffee? We are always here for you.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">

        <div className="contact-info">
          <span className="contact-tag">CONTACT US</span>
          <h2>Let's Talk Coffee!</h2>
          <p>
            Visit us, call us or simply send us a message.
            We would love to connect with you.
          </p>

          <div className="info-item">
            <div className="info-icon">📍</div>
            <div>
              <h3>Our Location</h3>
              <p>123 Coffee Street, Your City</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">📞</div>
            <div>
              <h3>Phone Number</h3>
              <p>81288 40055</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">✉️</div>
            <div>
              <h3>Email Address</h3>
              <p>techstrota@gmail.com</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">🕒</div>
            <div>
              <h3>Opening Hours</h3>
              <p>Monday - Sunday: 9 AM - 10 PM</p>
            </div>
          </div>

        </div>

        {/* Contact Form */}
        <div className="contact-form">
          <h2>Send Us A Message</h2>
          <p>We would love to hear from you!</p>

          <form>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                placeholder="Enter your phone number"
              />
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input
                type="text"
                placeholder="Enter subject"
              />
            </div>

            <div className="form-group">
              <label>Your Message</label>
              <textarea
                rows="5"
                placeholder="Write your message here..."
                required
              ></textarea>
            </div>

            <button type="submit">Send Message →</button>
          </form>
        </div>

      </section>

      {/* Map Section */}
      <section className="map-section">
        <h2>Visit Our Coffee Shop</h2>
        <p>We are waiting to serve you a perfect cup of coffee.</p>

        <iframe
          title="Coffee Shop Location"
          src="https://www.google.com/maps?q=Vadodara,Gujarat&output=embed"
          loading="lazy"
          allowFullScreen
        ></iframe>
      </section>

    </div>
  );
}

export default Contact;
