import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import "../menu.css";

const foodItems = [
  // ---------- STARTERS ----------
  {
    id: 1,
    category: "Starters",
    name: "Truffle Fries",
    price: 450,
    image: "/menu/truffle.jpg",
    description: "Crispy golden fries tossed in aromatic truffle oil and topped with parmesan cheese."
  },
  {
    id: 2,
    category: "Starters",
    name: "Garlic Bread",
    price: 300,
    image: "/menu/garlic.jpg",
    description: "Freshly baked bread brushed with garlic butter and herbs, served warm and crispy."
  },
  {
    id: 3,
    category: "Starters",
    name: "Bruschetta",
    price: 380,
    image: "/menu/bruschetta.jpg",
    description: "Toasted baguette topped with fresh tomatoes, basil, olive oil, and mozzarella."
  },
  {
    id: 4,
    category: "Starters",
    name: "Spring Rolls",
    price: 420,
    image: "/menu/spring.jpg",
    description: "Crispy rolls stuffed with seasoned vegetables and served with sweet chili sauce."
  },
  {
    id: 5,
    category: "Starters",
    name: "Cheese Balls",
    price: 500,
    image: "/menu/cheese balls.jpg",
    description: "Golden fried cheese balls with a gooey center and crunchy outer layer."
  },
  {
    id: 6,
    category: "Starters",
    name: "Chicken Wings",
    price: 650,
    image: "/menu/chicken w.jpg",
    description: "Spicy and juicy chicken wings glazed with BBQ sauce."
  },
  {
    id: 7,
    category: "Starters",
    name: "Nachos",
    price: 480,
    image: "/menu/nachos.jpg",
    description: "Crunchy tortilla chips topped with cheese, salsa, jalapenos, and sour cream."
  },
  {
    id: 8,
    category: "Starters",
    name: "Onion Rings",
    price: 350,
    image: "/menu/onion.jpg",
    description: "Crispy battered onion rings served with tangy dipping sauce."
  },

  // ---------- MAIN COURSE ----------
  {
    id: 9,
    category: "Main Course",
    name: "Butter Chicken",
    price: 950,
    image: "/menu/butter chicken.jpg",
    description: "Tender chicken cooked in rich creamy tomato gravy with aromatic spices."
  },
  {
    id: 10,
    category: "Main Course",
    name: "Paneer Tikka Masala",
    price: 850,
    image: "/menu/paneer2.jpg",
    description: "Grilled paneer cubes simmered in flavorful spiced curry."
  },
  {
    id: 11,
    category: "Main Course",
    name: "Veg Biryani",
    price: 700,
    image: "/menu/veg biryani.jpg",
    description: "Fragrant basmati rice cooked with fresh vegetables and traditional spices."
  },
  {
    id: 12,
    category: "Main Course",
    name: "Chicken Biryani",
    price: 900,
    image: "/menu/chicken biryani.jpg",
    description: "Aromatic rice layered with juicy chicken and flavorful spices."
  },
  {
    id: 13,
    category: "Main Course",
    name: "Grilled Salmon",
    price: 1200,
    image: "/menu/grilled.jpg",
    description: "Perfectly grilled salmon fillet served with lemon butter sauce."
  },
  {
    id: 14,
    category: "Main Course",
    name: "Pasta Alfredo",
    price: 780,
    image: "/menu/pasta.jpg",
    description: "Creamy Alfredo pasta tossed with herbs and parmesan."
  },
  {
    id: 15,
    category: "Main Course",
    name: "Lamb Curry",
    price: 1300,
    image: "/menu/lamb.jpg",
    description: "Slow-cooked lamb in a rich and spicy traditional curry."
  },
  {
    id: 16,
    category: "Main Course",
    name: "Steak",
    price: 1500,
    image: "/menu/steak.jpg",
    description: "Juicy grilled steak cooked to perfection with herb butter."
  },

  // ---------- VEG ----------
  {
    id: 17,
    category: "Veg",
    name: "Veg Pizza",
    price: 650,
    image: "/menu/veg pizza.jpg",
    description: "Cheesy pizza topped with fresh vegetables and flavorful herbs."
  },
  {
    id: 18,
    category: "Veg",
    name: "Veg Burger",
    price: 450,
    image: "/menu/veg burger.jpg",
    description: "Crispy veggie patty with fresh lettuce and creamy sauce."
  },
  {
    id: 19,
    category: "Veg",
    name: "Vegan Bowl",
    price: 600,
    image: "/menu/vegan bowl.jpg",
    description: "Healthy bowl packed with quinoa, veggies, and plant-based protein."
  },
  {
    id: 20,
    category: "Veg",
    name: "Paneer Wrap",
    price: 500,
    image: "/menu/paneer wrap.jpg",
    description: "Soft wrap filled with spicy paneer and fresh vegetables."
  },
  {
    id: 21,
    category: "Veg",
    name: "Falafel Plate",
    price: 550,
    image: "/menu/falafel plate.jpg",
    description: "Crispy falafel served with hummus and pita bread."
  },
  {
    id: 22,
    category: "Veg",
    name: "Veg Momos",
    price: 400,
    image: "/menu/veg momos.jpg",
    description: "Steamed dumplings stuffed with seasoned vegetables."
  },
  {
    id: 23,
    category: "Veg",
    name: "Palak Paneer",
    price: 780,
    image: "/menu/palak paneer.jpg",
    description: "Paneer cubes cooked in creamy spinach gravy."
  },
  {
    id: 24,
    category: "Veg",
    name: "Veg Fried Rice",
    price: 600,
    image: "/menu/veg fried rice.jpg",
    description: "Stir-fried rice tossed with vegetables and soy sauce."
  },

  // ---------- NON VEG ----------
  {
    id: 25,
    category: "Non-Veg",
    name: "Chicken Burger",
    price: 550,
    image: "/menu/chicken burger.jpg",
    description: "Juicy chicken patty layered with fresh veggies and special sauce."
  },
  {
    id: 26,
    category: "Non-Veg",
    name: "Fish Curry",
    price: 900,
    image: "/menu/fish curry.jpg",
    description: "Fresh fish cooked in traditional spicy curry gravy."
  },
  {
    id: 27,
    category: "Non-Veg",
    name: "Mutton Biryani",
    price: 1200,
    image: "/menu/mutton biryani.jpg",
    description: "Flavorful basmati rice layered with tender mutton pieces."
  },
  {
    id: 28,
    category: "Non-Veg",
    name: "Chicken Tikka",
    price: 800,
    image: "/menu/chicken tikka.jpg",
    description: "Marinated chicken grilled to perfection with smoky flavor."
  },
  {
    id: 29,
    category: "Non-Veg",
    name: "Prawns Masala",
    price: 1100,
    image: "/menu/prawn masala.jpg",
    description: "Juicy prawns cooked in rich and spicy masala gravy."
  },
  {
    id: 30,
    category: "Non-Veg",
    name: "BBQ Ribs",
    price: 1400,
    image: "/menu/bbq ribs.jpg",
    description: "Slow-cooked ribs glazed with smoky barbecue sauce."
  },
  {
    id: 31,
    category: "Non-Veg",
    name: "Grilled Chicken",
    price: 850,
    image: "/menu/grilled chicken.jpg",
    description: "Tender grilled chicken served with herbs and lemon."
  },
  {
    id: 32,
    category: "Non-Veg",
    name: "Chicken Fried Rice",
    price: 750,
    image: "/menu/chicken fried rice.jpg",
    description: "Flavorful fried rice tossed with chicken and vegetables."
  }
];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("Starters");
  const dispatch = useDispatch();

  const filteredItems = foodItems.filter(
    (item) => item.category === activeCategory
  );

  return (
    <div className="menu-container">
      <h1 className="menu-title">Explore Our Delicious Menu</h1>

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
        {filteredItems.map((item) => (
          <div className="food-card" key={item.id}>
            <div className="food-image-wrapper">
              <img src={item.image} alt={item.name} />
            </div>

            <div className="food-content">
              <h3>{item.name}</h3>
              <p className="food-description">{item.description}</p>

              <div className="food-footer">
                <span className="price">₹{item.price}</span>
                <button onClick={() => dispatch(addToCart(item))}>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;