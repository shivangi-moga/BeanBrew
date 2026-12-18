
import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Coffee, ShoppingBag, Menu, X } from "lucide-react";
import "./Navbar.css";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate()

  return (
    <nav className="coffee-navbar">

      <div className="coffee-logo">
        <Coffee size={30} />
        <h2>Bean<span>Brew</span></h2>
      </div>

      <ul className={`coffee-nav-links ${menuOpen ? "active" : ""}`}>
        <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
        <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
        <li><Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link></li>
        <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
      </ul>

      <div className="coffee-nav-action">

        <button className="cart-btn">
          <ShoppingBag size={19} />
        </button>

        <button className="order-btn"
          onClick={() => navigate("/services")}
          >

          Order Now
        </button>

        <button
          className="toggle-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

    </nav>
  );
}

export default Navbar;
