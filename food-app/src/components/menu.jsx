//menu.jsx
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import axios from "axios";
import { useMenu } from "../context/MenuContext";
import "../menu.css";

const Menu = () => {
  const { menuItems } = useMenu();
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth?.user);
  const storedUser = localStorage.getItem("user");
  const parsedUser = storedUser ? JSON.parse(storedUser) : null;

  const [activeCategory, setActiveCategory] = useState("Veg");
  const [guestId, setGuestId] = useState("");

  const IMAGE_BASE_URL = "http://localhost:5000/uploads/";

  useEffect(() => {
    const existingGuestId = localStorage.getItem("guestId");
    if (existingGuestId) {
      setGuestId(existingGuestId);
    } else {
      const newGuestId = `guest_${Date.now()}`;
      localStorage.setItem("guestId", newGuestId);
      setGuestId(newGuestId);
    }
  }, []);

  const filteredItems = menuItems.filter((item) => item.category === activeCategory);

  const handleAddToCart = async (item) => {
    const itemId = item._id; 
    dispatch(
      addToCart({
        _id: itemId,
        name: item.name,
        price: item.price,
        image: item.image,
        description: item.description,
      })
    );

    const finalUser = user || parsedUser;

    try {
      await axios.post("http://localhost:5000/api/cart/add", {
        userId: finalUser?._id || finalUser?.id || guestId,
        foodId: itemId,
        name: item.name,
        price: item.price,
        quantity: 1,
      });
      console.log("Item synced to database cart ✅");
    } catch (err) {
      console.error("Failed to sync cart:", err.message);
    }
  };

  return (
    <div className="menu-container">
      <h1 className="menu-title">Explore Our Delicious Menu</h1>

      <div className="category-buttons">
        {["Starters", "Main Course", "Veg", "Non-Veg"].map((cat) => (
          <button
            key={cat}
            className={`category-btn ${activeCategory === cat ? "active-category" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <div className="food-card" key={item._id}>
              {/* Image Section */}
              <div className="image-container">
                <img
                  src={`${IMAGE_BASE_URL}${item.image}`}
                  alt={item.name}
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/300x200?text=Image+Not+Found";
                  }}
                />
              </div>

              {/* Content Section */}
              <div className="food-card-content">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                
                {/* Modern Footer Concept */}
                <div className="food-card-footer">
                  <span className="price-tag">₹{item.price}</span>
                  <button 
                    className="add-to-cart-btn" 
                    onClick={() => handleAddToCart(item)}
                  >
                    <span>+</span> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="no-items" style={{ color: "white", textAlign: "center", gridColumn: "1/-1" }}>
            No items found in this category.
          </p>
        )}
      </div>
    </div>
  );
};

export default Menu;