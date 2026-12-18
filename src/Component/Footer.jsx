
import React from "react";
import { Link } from "react-router-dom";

import {
  Coffee,
  MapPin,
  Phone,
  Mail
} from "lucide-react";

import "./Footer.css";

function Footer() {
  return (
    <footer className="coffee-footer">

      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-brand">

          <div className="footer-logo">
            <Coffee size={32} />
            <h2>Bean<span>Brew</span></h2>
          </div>

          <p>
            Freshly brewed coffee, warm moments,
            and unforgettable experiences.
            Your perfect coffee destination.
          </p>

        </div>

        {/* QUICK LINKS */}
        <div className="footer-links">

          <h3>Quick Links</h3>

          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>

        </div>

        {/* OPENING HOURS */}
        <div className="footer-hours">

          <h3>Opening Hours</h3>

          <p>Monday - Friday</p>
          <span>8:00 AM - 10:00 PM</span>

          <p>Saturday - Sunday</p>
          <span>9:00 AM - 11:00 PM</span>

        </div>

        {/* CONTACT */}
        <div className="footer-contact">

          <h3>Get In Touch</h3>

          <p>
            <MapPin size={18} />
            <span>123 Coffee Street, India</span>
          </p>

          <p>
            <Phone size={18} />
            <span>+91 9033476660</span>
          </p>

          <p>
            <Mail size={18} />
            <span>techstrota@gmail.com</span>
          </p>

        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">

        <p>
          © 2026 Techstrota. All Rights Reserved.
        </p>

        <p>
          Crafted with ♥ for Coffee Lovers
        </p>

      </div>

    </footer>
  );
}

export default Footer;
