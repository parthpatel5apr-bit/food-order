import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const FoodCard = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="food-card">
      <img src={item.image} alt={item.name} />

      <h2>{item.name}</h2>
      <p>{item.description}</p>

      <h4>₹{item.price}</h4>

      <button onClick={() => dispatch(addToCart(item))}>
        ADD TO CART
      </button>
    </div>
  );
};

export default FoodCard;
