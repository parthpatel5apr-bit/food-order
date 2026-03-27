// Hero.jsx
import React, { useState } from "react";
import "./hero.css";
import Footer from "./Footer";   // 👈 Import Footer

const FOOD_ITEMS = [
  {
    id: 1,
    name: "Burger",
    category: "burger",
    rating: "4.5",
    price: "₹ 3.25",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    icon: "🍔"
  },
  {
    id: 2,
    name: "Cake",
    category: "cake",
    rating: "4.9",
    price: "₹ 2.25",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
    icon: "🍰"
  },
  {
    id: 3,
    name: "Salad",
    category: "salad",
    rating: "4.7",
    price: "₹ 5.25",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
    icon: "🥗"
  },
  {
    id: 5,
    name: "Pasta",
    category: "pasta",
    rating: "4.6",
    price: "₹ 4.75",
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800",
    icon: "🍝"
  },
  {
    id: 7,
    name: "Sandwich",
    category: "sandwich",
    rating: "4.4",
    price: "₹ 3.80",
    image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=800",
    icon: "🥪"
  },
  {
    id: 8,
    name: "Fries",
    category: "fries",
    rating: "4.3",
    price: "₹ 2.50",
    image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=800",
    icon: "🍟"
  }
];

const Hero = ({ setTab }) => {
  const [selectedFood, setSelectedFood] = useState(FOOD_ITEMS[2]);

  return (
    <div className="home-container">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-left">
          <h1>
            Discover Your <br />
            <span>Favourite Foods</span>
          </h1>

          <p>
            Fresh and tasty meals prepared with premium ingredients
            and unforgettable flavors.
          </p>

          {/* Go To Shop Dashboard */}
          <button
            className="primary-btn"
            onClick={() => setTab("shop-dashboard")}
          >
            Go To Shop
          </button>

          {/* FOOD OPTIONS */}
          <div className="category-boxes">
            {FOOD_ITEMS.map((food) => (
              <div
                key={food.id}
                className={`cat-box ${
                  selectedFood.id === food.id ? "active" : ""
                }`}
                onMouseEnter={() => setSelectedFood(food)}
              >
                <div className="food-icon">{food.icon}</div>
                <p>{food.name}</p>
                <span>{food.price}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-right">
          <div className="image-wrapper">
            <img src={selectedFood.image} alt={selectedFood.name} />
            <div className="badge">
              {selectedFood.name} ★ {selectedFood.rating}
            </div>
          </div>
        </div>
      </section>

      {/* WHY SECTION */}
      <section className="why-section">
        <h2>Why Choose Us</h2>
        <div className="why-cards">
          <div className="why-card">
            🚀
            <h3>Fast Delivery</h3>
            <p>Hot & fresh meals delivered quickly.</p>
          </div>
          <div className="why-card">
            🥗
            <h3>Fresh Ingredients</h3>
            <p>Premium quality ingredients everyday.</p>
          </div>
          <div className="why-card">
            💳
            <h3>Secure Payment</h3>
            <p>Safe and trusted online payments.</p>
          </div>
        </div>
      </section>

      {/* HOW SECTION */}
      <section className="how-section">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <span>1</span>
            <h3>Select Food</h3>
          </div>
          <div className="step">
            <span>2</span>
            <h3>Pay Online</h3>
          </div>
          <div className="step">
            <span>3</span>
            <h3>Enjoy Meal</h3>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL SECTION */}
      <section className="testimonial-section">
        <h2>What Customers Say</h2>
        <div className="testimonial-cards">
          <div className="testimonial">
            <p>“Amazing taste and quick service!”</p>
            <h4>— Rahul Sharma</h4>
          </div>
          <div className="testimonial">
            <p>“Best food app experience ever.”</p>
            <h4>— Priya Patel</h4>
          </div>
          <div className="testimonial">
            <p>“Highly recommended for food lovers.”</p>
            <h4>— Aman Verma</h4>
          </div>
        </div>
      </section>

      {/* FOOTER ADDED AT BOTTOM */}
      <Footer setTab={setTab} />

    </div>
  );
};

export default Hero;