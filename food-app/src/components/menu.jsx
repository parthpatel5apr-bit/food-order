import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import axios from "axios";
import { useMenu } from "../context/MenuContext";
import { FaShoppingCart } from "react-icons/fa";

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

  const filteredItems = menuItems.filter(
    (item) => item.category === activeCategory
  );

  const handleAddToCart = async (item) => {
    dispatch(addToCart(item));

    const finalUser = user || parsedUser;

    try {
      await axios.post("http://localhost:5000/api/cart/add", {
        userId: finalUser?._id || finalUser?.id || guestId,
        foodId: item._id,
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
    <>
      {/* 🔥 INLINE CSS */}
      <style>{`
        body {
          margin: 0;
          font-family: 'Poppins', sans-serif;
          background: #0f1011;
          color: white;
        }

        .menu-container {
          padding: 40px 20px;
        }

        .menu-title {
          text-align: center;
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 30px;
        }

        .category-buttons {
          display: flex;
          justify-content: center;
          gap: 15px;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }

        .category-btn {
          padding: 10px 18px;
          border-radius: 20px;
          border: none;
          cursor: pointer;
          background: #222;
          color: white;
          transition: 0.3s;
        }

        .category-btn:hover {
          background: #ff4d4d;
        }

        .active-category {
          background: #ff0000;
        }

        .menu-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 25px;
        }

        .food-card {
          background: #1a1c1e;
          border-radius: 20px;
          overflow: hidden;
          transition: 0.3s;
        }

        .food-card:hover {
          transform: translateY(-5px);
        }

        .image-container img {
          width: 100%;
          height: 180px;
          object-fit: cover;
        }

        .food-card-content {
          padding: 15px;
        }

        .food-card h3 {
          margin: 0;
          font-size: 1.2rem;
        }

        .desc {
          font-size: 0.9rem;
          color: #aaa;
          margin: 10px 0;
        }

        .food-card-footer {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .price-tag {
          font-size: 1.4rem;
          font-weight: bold;
          color: #ff4d4d;
        }

        /* 🔥 BUTTON */
        .add-to-cart-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px;
          border-radius: 15px;
          border: none;
          cursor: pointer;

          background: linear-gradient(135deg, #ff2e2e, #ff0000, #b30000);
          color: white;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;

          transition: 0.3s;
          position: relative;
          overflow: hidden;
        }

        .add-to-cart-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(255,0,0,0.6);
        }

        .add-to-cart-btn:active {
          transform: scale(0.95);
        }

        .trolley-wrapper {
          background: rgba(255,255,255,0.2);
          padding: 6px;
          border-radius: 10px;
          display: flex;
          align-items: center;
        }

        .no-items {
          text-align: center;
          margin-top: 20px;
        }
      `}</style>

      {/* UI */}
      <div className="menu-container">
        <h1 className="menu-title">🍽️ Explore Our Delicious Menu</h1>

        <div className="category-buttons">
          {["Starters", "Main Course", "Veg", "Non-Veg"].map((cat) => (
            <button
              key={cat}
              className={`category-btn ${
                activeCategory === cat ? "active-category" : ""
              }`}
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
                <div className="image-container">
                  <img
                    src={`${IMAGE_BASE_URL}${item.image}`}
                    alt={item.name}
                  />
                </div>

                <div className="food-card-content">
                  <h3>{item.name}</h3>
                  <p className="desc">{item.description}</p>

                  <div className="food-card-footer">
                    <span className="price-tag">₹{item.price}</span>

                    <button
                      className="add-to-cart-btn"
                      onClick={() => handleAddToCart(item)}
                    >
                      <div className="trolley-wrapper">
                        <FaShoppingCart />
                      </div>
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="no-items">No items found</p>
          )}
        </div>
      </div>
    </>
  );
};

export default Menu;