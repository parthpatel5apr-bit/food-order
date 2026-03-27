import React from "react";
import "./navbar.css";

const Navbar = ({ setTab, cartCount, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="logo" onClick={() => setTab("home")}>
        Foodies<span>.</span>
      </div>

      <ul className="nav-links">
        <li onClick={() => setTab("home")}>Home</li>
        <li onClick={() => setTab("menu")}>Menu</li>
        <li onClick={() => setTab("orders")}>My Orders</li>
        {/* New Navigation Links */}
        <li onClick={() => setTab("about")}>About Us</li>
        <li onClick={() => setTab("contact")}>Contact Us</li>
      </ul>

      <div className="nav-actions">
        <div onClick={() => setTab("cart")} className="cart-icon">
          🛒
          {cartCount > 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
        </div>

        <button onClick={onLogout} className="logout-btn">
          <span className="logout-icon">🚪</span>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;