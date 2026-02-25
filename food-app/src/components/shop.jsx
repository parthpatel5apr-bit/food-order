import React, { useState } from "react";
import "./shop.css";

const Shops = () => {
  const [selectedShop, setSelectedShop] = useState(null);

  const handleOrder = (item) => {
    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];

    // Check if the item is already in the cart
    const existingItemIndex = existingOrders.findIndex(order => order.name === item.name);

    let updatedOrders;
    if (existingItemIndex > -1) {
      // If it exists, increase the quantity
      updatedOrders = [...existingOrders];
      updatedOrders[existingItemIndex].quantity = (updatedOrders[existingItemIndex].quantity || 1) + 1;
    } else {
      // If it's new, add it with quantity 1
      updatedOrders = [...existingOrders, { ...item, quantity: 1 }];
    }

    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    alert(`${item.name} added to your orders!`);
  };

  const shopList = [
    {
      id: 1,
      name: "Burger King",
      rating: "4.5",
      img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500",
      type: "Fast Food",
      menu: [
        {
          name: "Classic Burger",
          price: "₹250",
          img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400",
          desc: "Juicy beef burger with fresh lettuce and cheese."
        },
        {
          name: "Cheese Burger",
          price: "₹280",
          img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
          desc: "Loaded with melted cheddar cheese."
        },
        {
          name: "Chicken Burger",
          price: "₹300",
          img: "https://images.unsplash.com/photo-1606755962773-d324e2d53f1b?w=400",
          desc: "Crispy chicken fillet burger."
        },
        {
          name: "French Fries",
          price: "₹120",
          img: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=400",
          desc: "Golden crispy fries."
        },
        {
          name: "Cold Drink",
          price: "₹90",
          img: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400",
          desc: "Refreshing chilled beverage."
        }
      ]
    },
    {
      id: 2,
      name: "Pizza Hut",
      rating: "4.2",
      img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
      type: "Italian",
      menu: [
        {
          name: "Margherita Pizza",
          price: "₹450",
          img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400",
          desc: "Classic cheese and tomato pizza."
        },
        {
          name: "Pepperoni Pizza",
          price: "₹550",
          img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400",
          desc: "Loaded with pepperoni slices."
        },
        {
          name: "Veggie Supreme",
          price: "₹500",
          img: "https://images.unsplash.com/photo-1601924582975-7e4e4f4c7f6b?w=500",
          desc: "Topped with fresh vegetables."
        },
        {
          name: "Garlic Bread",
          price: "₹200",
          img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400",
          desc: "Freshly baked garlic bread."
        },
        {
          name: "Pasta Alfredo",
          price: "₹420",
          img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400",
          desc: "Creamy white sauce pasta."
        }
      ]
    },
    {
      id: 3,
      name: "Salad Days",
      rating: "4.8",
      img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500",
      type: "Healthy",
      menu: [
        {
          name: "Greek Salad",
          price: "₹350",
          img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
          desc: "Fresh veggies with feta cheese."
        },
        {
          name: "Vegan Bowl",
          price: "₹400",
          img: "https://images.unsplash.com/photo-1505253716362-afaea6e1c3db?w=400",
          desc: "Healthy quinoa bowl."
        },
        {
          name: "Fruit Salad",
          price: "₹250",
          img: "https://images.unsplash.com/photo-1576402187878-974f70c890a5?w=400",
          desc: "Seasonal fruit mix."
        },
        {
          name: "Avocado Toast",
          price: "₹300",
          img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400",
          desc: "Creamy avocado on toast."
        },
        {
          name: "Green Smoothie",
          price: "₹200",
          img: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400",
          desc: "Detox healthy drink."
        }
      ]
    }
  ];

  if (selectedShop) {
    return (
      <div className="shops-container">
        <h1 className="shops-title">{selectedShop.name} Menu</h1>
        <button className="back-btn" onClick={() => setSelectedShop(null)}>
          ← Back to Shops
        </button>

        <div className="shops-grid">
          {selectedShop.menu.map((item, index) => (
            <div key={index} className="shop-card">
              <div className="shop-image">
                <img src={item.img} alt={item.name} />
              </div>
              <div className="shop-details">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <p><strong>{item.price}</strong></p>
                <button className="view-btn" onClick={() => handleOrder(item)}>
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="shops-container">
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
    </div>
  );
};

export default Shops;