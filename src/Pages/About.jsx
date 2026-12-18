
import React from "react";
import {
  Coffee,
  Leaf,
  Heart,
  Smile
} from "lucide-react";

import "./About.css";

function About() {
  return (
    <>
      {/* ABOUT SECTION */}

      <section className="about-section">

        <div className="about-container">

          {/* Coffee GIF */}
          <div className="aboutiimage">

            <div className="coffee-gif-frame">

              <img
                src="/coffee.gif"
                alt="Coffee Making"
              />

            </div>

          </div>

          {/* About Content */}

          <div className="about-content">

            <span className="about-tag">
              ABOUT OUR CAFE
            </span>

            <h1>
              Discover The Art
              <br />
              Of Perfect Coffee
            </h1>

            <p>
              Welcome to our coffee shop, where every cup
              is made with love and passion. We serve fresh
              and delicious coffee made from carefully
              selected coffee beans.
            </p>

            <p>
              Our cafe is a perfect place to relax, enjoy
              your favorite coffee and create beautiful
              memories with your friends and family.
            </p>

            <div className="about-info">

              <div className="info-box">
                <h2>100%</h2>
                <span>Fresh Coffee</span>
              </div>

              <div className="info-box">
                <h2>50+</h2>
                <span>Coffee Varieties</span>
              </div>

            </div>

            <button className="about-btn">
              Discover More
            </button>

          </div>

        </div>

      </section>


      {/* WHY CHOOSE US SECTION */}

      <section className="why-section">

        <div className="why-heading">

          <span>WHY CHOOSE US</span>

          <h1>
            What Makes Our Coffee Special?
          </h1>

          <p>
            More than just coffee, we serve happiness
            in every cup.
          </p>

        </div>

        <div className="why-container">

          <div className="why-card">

            <div className="why-icon">
              <Coffee />
            </div>

            <h3>Fresh Coffee</h3>

            <p>
              Enjoy freshly brewed coffee made
              with love every day.
            </p>

          </div>

          <div className="why-card">

            <div className="why-icon">
              <Leaf />
            </div>

            <h3>Quality Beans</h3>

            <p>
              We use carefully selected
              premium coffee beans.
            </p>

          </div>

          <div className="why-card">

            <div className="why-icon">
              <Heart />
            </div>

            <h3>Made With Love</h3>

            <p>
              Every cup is prepared with
              passion and care.
            </p>

          </div>

          <div className="why-card">

            <div className="why-icon">
              <Smile />
            </div>

            <h3>Happy Moments</h3>

            <p>
              A perfect place to relax and
              enjoy special moments.
            </p>

          </div>

        </div>

      </section>

    </>
  );
}

export default About;
