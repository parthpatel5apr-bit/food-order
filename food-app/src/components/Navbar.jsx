import React from "react";
import "./navbar.css";

const Navbar = ({ setTab, cartCount, onLogout }) => {
  return (
    <nav className="navbar">
      {/* LOGO */}
      <div className="logo" onClick={() => setTab("home")}>
        Foodies<span>.</span>
      </div>

      {/* NAV LINKS */}
      <ul className="nav-links">
        <li onClick={() => setTab("home")}>Home</li>
        <li onClick={() => setTab("menu")}>Menu</li>
        <li onClick={() => setTab("shop")}>Shop</li>
        
        <li onClick={() => setTab("orders")}>My Orders</li> 
      </ul>

      {/* RIGHT SIDE */}
      <div className="nav-actions">
        {/* Cart */}
        <div onClick={() => setTab("cart")} className="cart-icon">
          🛒
          {cartCount > 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
        </div>

        {/* Attractive Logout Button */}
        <button onClick={onLogout} className="logout-btn">
          <span className="logout-icon">🚪</span>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;