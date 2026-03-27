import React from "react";
import "./footer.css";

const Footer = ({ setTab }) => {

  const handleDeliveryClick = () => {
    const user = localStorage.getItem("user"); // check login

    if (!user) {
      alert("Please login first to access Delivery Dashboard");
      setTab("login");  // redirect to login page
    } else {
      setTab("delivery-dashboard"); // go to delivery page
    }
  };

  return (
    <footer className="footer">
      <div className="footer-top"></div>

      <div className="footer-content">

        {/* LEFT */}
        <div className="footer-col">
          <h2>FoodieHub 🍽️</h2>
          <p>
            Serving happiness with every meal.
            Fresh ingredients, fast delivery,
            and unforgettable taste.
          </p>
        </div>

        {/* CENTER */}
        <div className="footer-col">
          <h3>Quick Links</h3>

          <span onClick={() => setTab("home")} className="footer-link">
            Home
          </span>

          <span onClick={() => setTab("shop-dashboard")} className="footer-link">
            Go To Shop
          </span>

          {/* 🔥 UPDATED */}
          <span onClick={handleDeliveryClick} className="footer-link">
            Manage Deliveries
          </span>

          <span onClick={() => setTab("cart")} className="footer-link">
            Manage Cart
          </span>
        </div>

        {/* RIGHT */}
        <div className="footer-col">
          <h3>Contact Us</h3>
          <p>📍 Surat, India</p>
          <p>📞 +91 9876543210</p>
          <p>📧 support@foodiehub.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 FoodieHub. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;