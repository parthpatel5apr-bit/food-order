import React, { useState } from "react";
import "./shop.css";

const Shops = () => {
  const [selectedShop, setSelectedShop] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [pendingItem, setPendingItem] = useState(null);

  // Triggered when "Order Now" is clicked
  const initiateOrder = (item) => {
    setPendingItem(item);
    setShowModal(true);
  };

  // Triggered when "Yes" is clicked in the Modal
  const confirmOrder = () => {
    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
    
    // Create a compatible object so My Orders can read it
    // We map 'img' to 'image' and 'desc' to 'description'
    const orderToSave = {
      ...pendingItem,
      image: pendingItem.img, // Fix: Ensure My Orders sees the image
      description: pendingItem.desc, // Fix: Ensure My Orders sees description
      quantity: 1
    };

    const existingItemIndex = existingOrders.findIndex(order => order.name === orderToSave.name);

    let updatedOrders;
    if (existingItemIndex > -1) {
      updatedOrders = [...existingOrders];
      updatedOrders[existingItemIndex].quantity = (updatedOrders[existingItemIndex].quantity || 1) + 1;
    } else {
      updatedOrders = [...existingOrders, orderToSave];
    }

    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    setShowModal(false);
    setPendingItem(null);
    alert(`${orderToSave.name} added to your orders!`);
  };

  const shopList = [
    {
      id: 1,
      name: "Burger King",
      rating: "4.5",
      type: "Fast Food",
      img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500",
      menu: [
        { name: "Classic Burger", price: "250", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400", desc: "Juicy beef burger with fresh lettuce." },
        { name: "Cheese Burger", price: "280", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400", desc: "Loaded with melted cheddar cheese." },
        { name: "Chicken Burger", price: "300", img: "https://images.unsplash.com/photo-1606755962773-d324e2d53f1b?w=400", desc: "Crispy chicken fillet burger." },
        { name: "French Fries", price: "120", img: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=400", desc: "Golden crispy fries." }
      ]
    },
    {
      id: 2,
      name: "Pizza Hut",
      rating: "4.2",
      type: "Italian",
      img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
      menu: [
        { name: "Margherita Pizza", price: "450", img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400", desc: "Classic cheese and tomato pizza." },
        { name: "Pepperoni Pizza", price: "550", img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400", desc: "Loaded with pepperoni slices." },
        { name: "Veggie Supreme", price: "500", img: "https://images.unsplash.com/photo-1574071318508-1cdbad80ad50?w=400", desc: "Topped with fresh vegetables." },
        { name: "Garlic Bread", price: "200", img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400", desc: "Freshly baked garlic bread." }
      ]
    },
    {
      id: 3,
      name: "Salad Days",
      rating: "4.8",
      type: "Healthy",
      img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500",
      menu: [
        { name: "Greek Salad", price: "350", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400", desc: "Fresh veggies with feta cheese." },
        { name: "Vegan Bowl", price: "400", img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400", desc: "Healthy quinoa bowl." },
        { name: "Fruit Salad", price: "250", img: "https://images.unsplash.com/photo-1576402187878-974f70c890a5?w=400", desc: "Seasonal fruit mix." },
        { name: "Avocado Toast", price: "300", img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400", desc: "Creamy avocado on toast." }
      ]
    },
    {
      id: 4,
      name: "Tandoori Flames",
      rating: "4.6",
      type: "North Indian",
      img: "https://images.unsplash.com/photo-1585937421612-70a00d996f3a?w=500",
      menu: [
        { name: "Butter Chicken", price: "450", img: "https://images.unsplash.com/photo-1603894584202-7cc8fa9f289c?w=400", desc: "Rich, creamy tomato gravy chicken." },
        { name: "Garlic Naan", price: "60", img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400", desc: "Leavened bread with garlic and butter." },
        { name: "Paneer Tikka", price: "400", img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400", desc: "Grilled cottage cheese cubes." },
        { name: "Dal Makhani", price: "320", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400", desc: "Slow-cooked creamy black lentils." }
      ]
    },
    {
      id: 5,
      name: "Sushi House",
      rating: "4.7",
      type: "Japanese",
      img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500",
      menu: [
        { name: "Salmon Nigiri", price: "600", img: "https://images.unsplash.com/photo-1534422298391-e4f8c170db06?w=400", desc: "Fresh salmon over vinegar rice." },
        { name: "California Roll", price: "550", img: "https://images.unsplash.com/photo-1559466273-d95e72debaf8?w=400", desc: "Crab, avocado, and cucumber rolls." },
        { name: "Miso Soup", price: "180", img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400", desc: "Traditional Japanese soy soup." },
        { name: "Prawn Tempura", price: "450", img: "https://images.unsplash.com/photo-1562607374-060124900584?w=400", desc: "Crispy deep-fried prawns." }
      ]
    },
    {
      id: 6,
      name: "Pasta La Vista",
      rating: "4.4",
      type: "Italian",
      img: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=500",
      menu: [
        { name: "Penne Alfredo", price: "380", img: "https://images.unsplash.com/photo-1645112481338-30145012743e?w=400", desc: "Penne in creamy white sauce." },
        { name: "Spaghetti Bolognese", price: "420", img: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=400", desc: "Classic pasta with rich meat sauce." },
        { name: "Lasagna", price: "480", img: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400", desc: "Layers of pasta, meat, and cheese." },
        { name: "Bruschetta", price: "220", img: "https://images.unsplash.com/photo-1572691391406-c3ad04b81539?w=400", desc: "Toasted bread with tomato and basil." }
      ]
    },
    {
      id: 7,
      name: "Sweet Retreat",
      rating: "4.9",
      type: "Desserts",
      img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500",
      menu: [
        { name: "Choco Lava Cake", price: "180", img: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400", desc: "Warm cake with molten center." },
        { name: "Red Velvet Jar", price: "220", img: "https://images.unsplash.com/photo-1586788680434-30d3246718d0?w=400", desc: "Layered red velvet cake." },
        { name: "Blueberry Cheesecake", price: "250", img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400", desc: "Creamy cheesecake with berry topping." },
        { name: "Cupcakes", price: "150", img: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=400", desc: "Assorted mini cupcakes." }
      ]
    },
    {
      id: 8,
      name: "The Taco Club",
      rating: "4.3",
      type: "Mexican",
      img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500",
      menu: [
        { name: "Paneer Tacos", price: "290", img: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400", desc: "Spicy paneer in soft shells." },
        { name: "Chicken Quesadilla", price: "340", img: "https://images.unsplash.com/photo-1599974590225-21d746d86f08?w=400", desc: "Toasted tortilla with cheese and chicken." },
        { name: "Nachos Supreme", price: "310", img: "https://images.unsplash.com/photo-1513456852971-30c0b81c9d23?w=400", desc: "Crispy chips with salsa and sour cream." },
        { name: "Burrito Bowl", price: "380", img: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=400", desc: "Mexican rice bowl with beans and corn." }
      ]
    }
  ];

  return (
    <div className="shops-container">
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 className="modal-title">Confirm Your Order</h2>
            <p className="modal-text">Are you sure you want to add <span>{pendingItem?.name}</span> to your orders?</p>
            <div className="modal-actions">
              <button className="confirm-btn" onClick={confirmOrder}>Yes, Order</button>
              <button className="cancel-btn" onClick={() => setShowModal(false)}>No, Cancel</button>
            </div>
          </div>
        </div>
      )}

      {selectedShop ? (
        <>
          <button className="back-btn" onClick={() => setSelectedShop(null)}>
            ← Back to Shops
          </button>
          <h1 className="shops-title">{selectedShop.name} <span>Menu</span></h1>
          <div className="shops-grid">
            {selectedShop.menu.map((item, index) => (
              <div key={index} className="shop-card">
                <div className="shop-image">
                  <img src={item.img} alt={item.name} />
                </div>
                <div className="shop-details">
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                  <p><strong style={{color: "#f5a623", fontSize: "1.2rem"}}>₹{item.price}</strong></p>
                  <button className="view-btn" onClick={() => initiateOrder(item)}>
                    Order Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <h1 className="shops-title">Our Partner <span>Shops</span></h1>
          <div className="shops-grid">
            {shopList.map((shop) => (
              <div key={shop.id} className="shop-card">
                <div className="shop-image">
                  <img src={shop.img} alt={shop.name} />
                  <span className="shop-rating">★ {shop.rating}</span>
                </div>
                <div className="shop-details">
                  <h3>{shop.name}</h3>
                  <p>{shop.type}</p>
                  <button className="view-btn" onClick={() => setSelectedShop(shop)}>
                    View Menu
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Shops;