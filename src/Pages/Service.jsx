
import React, { useState } from "react";
import "./Service.css";

function Service() {

  const [activeCategory, setActiveCategory] = useState("All");

  const handleOrder=(product) => {

    const phoneNumber = "919106273532";
    const message = `Hello Bean Brew !

        I Want To Order:
        
          Product: ${product.name}
          price: ${product.price}

        Please Share More Details. `;

    const WhatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(WhatsappURL, "-blank");

  };

  const categories = [
    "All",
    "Hot Coffee",
    "Cold Coffee",
    "Tea",
    "Milkshakes",
    "Juices",
    "Snacks",
    "Pasta",
    "Desserts",
    "Waffles"
  ];

  const products = [
    {
      name: "Espresso",
      category: "Hot Coffee",
      price: 99,
      description: "Strong and rich classic coffee.",
      image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600"
    },
    {
      name: "Cappuccino",
      category: "Hot Coffee",
      price: 149,
      description: "Creamy milk foam with espresso.",
      image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600"
    },
    {
      name: "Cafe Latte",
      category: "Hot Coffee",
      price: 159,
      description: "Smooth coffee with steamed milk.",
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
    },
    {
      name: "Mocha",
      category: "Hot Coffee",
      price: 179,
      description: "A delicious chocolate coffee blend.",
      image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=600"
    },
    {
      name: "Classic Cold Coffee",
      category: "Cold Coffee",
      price: 149,
      description: "Chilled and refreshing coffee.",
      image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600"
    },
    {
      name: "Caramel Frappe",
      category: "Cold Coffee",
      price: 199,
      description: "Cold coffee with caramel flavour.",
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
    },
    {
      name: "Masala Tea",
      category: "Tea",
      price: 49,
      description: "Traditional Indian spiced tea.",
      image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600"
    },
    {
      name: "Green Tea",
      category: "Tea",
      price: 79,
      description: "Light and refreshing green tea.",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600"
    },
    {
      name: "Chocolate Shake",
      category: "Milkshakes",
      price: 149,
      description: "Rich and creamy chocolate shake.",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600"
    },
    {
      name: "Oreo Shake",
      category: "Milkshakes",
      price: 169,
      description: "Delicious cookies and cream shake.",
      image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=600"
    },
    {
      name: "Orange Juice",
      category: "Juices",
      price: 99,
      description: "Freshly prepared orange juice.",
      image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600"
    },
    {
      name: "Watermelon Juice",
      category: "Juices",
      price: 99,
      description: "Fresh and naturally sweet juice.",
      image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=600"
    },
    {
      name: "Veg Sandwich",
      category: "Snacks",
      price: 129,
      description: "Fresh vegetables and grilled bread.",
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600"
    },
    {
      name: "French Fries",
      category: "Snacks",
      price: 99,
      description: "Golden crispy salted fries.",
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"
    },
    {
      name: "White Sauce Pasta",
      category: "Pasta",
      price: 189,
      description: "Creamy white sauce pasta.",
      image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
    },
    {
      name: "Red Sauce Pasta",
      category: "Pasta",
      price: 179,
      description: "Italian style tomato sauce pasta.",
      image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600"
    },
    {
      name: "Chocolate Brownie",
      category: "Desserts",
      price: 99,
      description: "Soft and rich chocolate brownie.",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600"
    },
    {
      name: "Chocolate Cake",
      category: "Desserts",
      price: 149,
      description: "Delicious chocolate cake slice.",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
    },
    {
      name: "Chocolate Waffle",
      category: "Waffles",
      price: 189,
      description: "Crispy waffle with chocolate sauce.",
      image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600"
    },
    {
      name: "Strawberry Waffle",
      category: "Waffles",
      price: 199,
      description: "Sweet waffle with strawberry topping.",
      image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=600"
    }
  ];

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter(
          (item) => item.category === activeCategory
        );

  const bestSellers = [
    products[1],
    products[4],
    products[8],
    products[18]
  ];

  const combos = [
    {
      name: "Morning Combo",
      description: "Veg Sandwich + Cold Coffee",
      price: 229,
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600"
    },
    {
      name: "Sweet Combo",
      description: "Chocolate Brownie + Cappuccino",
      price: 199,
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600"
    },
    {
      name: "Foodie Combo",
      description: "White Sauce Pasta + Cold Coffee",
      price: 299,
      image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
    }
  ];

  return (
    <section className="menu-section">

      {/* MENU HEADING */}

      <div className="menu-heading">
        <span>OUR DELICIOUS MENU</span>

        <h1>
          Explore Our <em>Menu</em>
        </h1>

        <p>
          Discover delicious coffee, fresh drinks and
          tasty food made with love.
        </p>
      </div>

      {/* CATEGORY FILTER */}

      <div className="menu-categories">
        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category
                ? "category-btn active"
                : "category-btn"
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* ALL PRODUCTS */}

      <div className="menu-grid">

        {filteredProducts.map((item, index) => (
          <div
            className="menu-card"
            key={item.name}
            style={{ animationDelay: `${index * 0.07}s` }}
          >

            <div className="menu-image">
              <img src={item.image} alt={item.name} />

              <span className="menu-category-label">
                {item.category}
              </span>
            </div>

            <div className="menu-card-content">

              <h3>{item.name}</h3>

              <p>{item.description}</p>

              <div className="menu-card-bottom">
                <span className="menu-price">
                  ₹{item.price}
                </span>

                <button
                  className="menu-order-btn"
                  onClick={() => handleOrder(item)}
                >
                  Order Now
                </button>
              </div>

            </div>

          </div>
        ))}

      </div>

      {/* BEST SELLERS */}

      <div className="best-seller-section">

        <div className="extra-heading">
          <span>OUR SPECIALS</span>
          <h2>Our <em>Best Sellers</em></h2>
          <p>Customer favourites made with love.</p>
        </div>

        <div className="best-seller-grid">

          {bestSellers.map((item) => (
            <div className="best-card" key={item.name}>

              <img src={item.image} alt={item.name} />

              <span className="popular-tag">
                BEST SELLER
              </span>

              <h3>{item.name}</h3>

              <p>₹{item.price}</p>

            </div>
          ))}

        </div>

      </div>

      {/* SPECIAL COMBO OFFERS */}

      <div className="combo-section">

        <div className="extra-heading">
          <span>BEST DEALS</span>
          <h2>Special <em>Combo Offers</em></h2>
          <p>Enjoy your favourite food with delicious coffee.</p>
        </div>

        <div className="combo-grid">

          {combos.map((item) => (
            <div className="combo-card" key={item.name}>

              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>

                <p>{item.description}</p>

                <strong>₹{item.price}</strong>

                <span>Save More, Enjoy More!</span>
              </div>

            </div>
          ))}

        </div>

      </div>

      {/* WHY CHOOSE US */}

      <div className="why-section">

        <div className="extra-heading">
          <span>WHY BEAN BREW</span>
          <h2>Why Choose <em>Us?</em></h2>
          <p>We make every coffee moment special.</p>
        </div>

        <div className="why-grid">

          <div className="why-card">
            <div>☕</div>
            <h3>Fresh Coffee</h3>
            <p>
              Freshly prepared coffee with rich aroma and taste.
            </p>
          </div>

          <div className="why-card">
            <div>🌿</div>
            <h3>Quality Ingredients</h3>
            <p>
              We use quality ingredients in every preparation.
            </p>
          </div>

          <div className="why-card">
            <div>❤️</div>
            <h3>Made With Love</h3>
            <p>
              Every cup and dish is prepared with care.
            </p>
          </div>

          <div className="why-card">
            <div>⚡</div>
            <h3>Quick Service</h3>
            <p>
              Enjoy your favourite food with friendly service.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Service;
