//ManageCarts.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const ManageCart = () => {
  const [allCarts, setAllCarts] = useState([]);

  const fetchAllCarts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/cart"
      );
      setAllCarts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAllCarts();
  }, []);

  return (
    <div>
      <h2>Admin - Manage Carts</h2>

      {allCarts.map((cart) => (
        <div key={cart._id}>
          <h3>User: {cart.userId}</h3>

          {cart.items.map((item) => (
            <div key={item.foodId}>
              {item.name} - ₹{item.price} - Qty: {item.quantity}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default ManageCart;