
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {

  // POPULAR PRODUCTS
  const products = [
    {
      name: "Cappuccino",
      price: "₹180",
      image: "photo-1572442388796-11668a67e53d"
    },
    {
      name: "Cold Coffee",
      price: "₹150",
      image: "photo-1461023058943-07fcbe16d735"
    },
    {
      name: "Chocolate Latte",
      price: "₹200",
      image: "photo-1570968915860-54d5c301fa9f"
    }
  ];

  // WHY CHOOSE US
  const whyChoose = [
    {
      icon: "☕",
      title: "Fresh Coffee",
      description:
        "Freshly brewed coffee with amazing taste and rich aroma."
    },
    {
      icon: "🌱",
      title: "Quality Beans",
      description:
        "Carefully selected premium coffee beans for every cup."
    },
    {
      icon: "❤️",
      title: "Made With Love",
      description:
        "Every cup is prepared with care, passion and perfection."
    }
  ];

  return (
    <div className="home-page">

      {/* HERO SECTION WITH VIDEO */}

      <section className="home-hero">

        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
  <source src="/coffee.mp4" type="video/mp4" />
          Your browser does not support video.
        </video>

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <span>WELCOME TO OUR COFFEE SHOP</span>

          <h1>
            Start Your Day With
            <br />
            <span>Perfect Coffee</span>
          </h1>

          <p>
            Freshly brewed coffee, delicious flavors
            and beautiful moments. Come and enjoy
            your favorite coffee with us.
          </p>

          <div className="hero-buttons">

            <Link to="/services" className="home-btn">
              Explore Menu →
            </Link>

            <Link to="/contact" className="home-btn-outline">
              Contact Us
            </Link>

          </div>

        </div>

      </section>

      {/* POPULAR MENU */}

      <section className="popular-menu">

        <div className="section-heading">

          <span>OUR SPECIAL MENU</span>

          <h2>Popular Coffee</h2>

          <p>
            Discover our most loved coffee creations.
          </p>

        </div>

        <div className="product-container">

          {products.map((product, index) => (

            <div className="product-card" key={index}>

              <img
                src={`https://images.unsplash.com/${product.image}?w=600`}
                alt={product.name}
              />

              <div className="product-details">

                <h3>{product.name}</h3>

                <p>
                  Freshly prepared with love.
                </p>

                <div className="product-bottom">

                  <span>{product.price}</span>

                  <Link to="/services">
                    Order Now →
                  </Link>

                </div>

              </div>

            </div>

          ))}

        </div>

        <Link to="/services" className="menu-btn">
          View Full Menu →
        </Link>

      </section>

      {/* WHY CHOOSE US */}

      <section className="why-section">

        <div className="section-heading">

          <span>WHY CHOOSE US</span>

          <h2>
            Why People Love <em>BeanBrew</em>
          </h2>

          <p>
            More than coffee, we serve happiness in every cup.
          </p>

        </div>

        <div className="why-container">

          {whyChoose.map((item, index) => (

            <div className="why-card" key={index}>

              <div className="why-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>

          ))}

        </div>

      </section>

      {/* SPECIAL OFFER */}

      <section className="offer-section">

        <div className="offer-content">

          <span>SPECIAL OFFER</span>

          <h2>
            Make Your Day
            <br />
            Better With Coffee!
          </h2>

          <p>
            Enjoy delicious coffee and beautiful moments.
          </p>

          <Link to="/services" className="offer-btn">
            Explore Now →
          </Link>

        </div>

      </section>

      {/* CUSTOMER REVIEWS */}

      <section className="review-section">

        <div className="section-heading">

          <span>TESTIMONIALS</span>

          <h2>What Our Customers Say</h2>

        </div>

        <div className="review-container">

          <div className="review-card">

            <div className="stars">★★★★★</div>

            <p>
              "Amazing coffee and beautiful atmosphere.
              I really love this place!"
            </p>

            <h3>Priya Sharma</h3>

            <span>Happy Customer</span>

          </div>

          <div className="review-card">

            <div className="stars">★★★★★</div>

            <p>
              "The coffee tastes wonderful. A perfect
              place to relax with friends."
            </p>

            <h3>Rahul Patel</h3>

            <span>Happy Customer</span>

          </div>

          <div className="review-card">

            <div className="stars">★★★★★</div>

            <p>
              "Lovely service, fresh coffee and
              delicious snacks. Highly recommended!"
            </p>

            <h3>Neha Mehta</h3>

            <span>Happy Customer</span>

          </div>

        </div>

      </section>

      {/* FINAL VISIT BANNER */}

      <section className="visit-section">

        <h2>Come, Sip & Stay Awhile!</h2>

        <p>
          Your perfect coffee moment is waiting for you.
        </p>

        <Link to="/contact">
          Visit Our Cafe →
        </Link>

      </section>

    </div>
  );
}

export default Home;
