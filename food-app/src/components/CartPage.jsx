import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../redux/cartSlice";
import axios from "axios";
import Swal from "sweetalert2";

const CartPage = ({ setTab }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);

  const IMAGE_BASE_URL = "http://localhost:5000/uploads/";

  // ✅ TOTAL CALCULATION
  const totalAmount = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // ✅ PLACE ORDER FUNCTION
  const handleProceedToOrders = async () => {
    // ❌ EMPTY CART
    if (cartItems.length === 0) {
      return Swal.fire("Empty Cart", "Add food first!", "warning");
    }

    // ✅ CONFIRM ORDER
    const result = await Swal.fire({
      title: "Ready to Order?",
      text: "Confirm your order placement",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#ff4d4d",
      confirmButtonText: "Yes, Place Order!",
      background: "#1a1a1a",
      color: "#fff",
    });

    if (!result.isConfirmed) return;

    try {
      // ✅ GET USER
      const storedUser = localStorage.getItem("user");
      const parsedUser = storedUser ? JSON.parse(storedUser) : null;

      // ❌ FORCE LOGIN (IMPORTANT FIX)
      if (!parsedUser?._id) {
        return Swal.fire(
          "Login Required",
          "Please login before placing order",
          "warning"
        );
      }

      const userId = parsedUser._id;

      console.log("Saving order for userId:", userId);

      // ✅ API CALL
      const res = await axios.post(
        "http://localhost:5000/api/orders/create",
        {
          userId,
          items: cartItems,
          totalAmount,
          paymentMethod: "GPay",
        }
      );

      console.log("Order response:", res.data);

      // ✅ SUCCESS ALERT
      await Swal.fire({
        title: "Success!",
        text: "Order placed successfully",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
        background: "#1a1a1a",
        color: "#fff",
      });

      // ✅ CLEAR CART
      dispatch(clearCart());

      // ✅ REDIRECT TO ORDERS PAGE
      if (setTab) setTab("orders");

    } catch (err) {
      console.error("Order Failed:", err);

      Swal.fire({
        icon: "error",
        title: "Order Failed",
        text: "Something went wrong. Check backend.",
        background: "#1a1a1a",
        color: "#fff",
      });
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        color: "white",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        Your Cart
      </h1>

      {/* ❌ EMPTY CART UI */}
      {cartItems.length === 0 ? (
        <p style={{ textAlign: "center" }}>Your cart is empty</p>
      ) : (
        <>
          {/* 🧾 CART ITEMS */}
          {cartItems.map((item) => (
            <div
              key={item._id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "#111",
                padding: "15px",
                borderRadius: "10px",
                marginBottom: "15px",
                border: "1px solid #222",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: "20px",
                  alignItems: "center",
                }}
              >
                <img
                  src={`${IMAGE_BASE_URL}${item.image}`}
                  alt={item.name}
                  width="80"
                  style={{ borderRadius: "10px" }}
                />

                <div>
                  <h3 style={{ margin: 0 }}>{item.name}</h3>
                  <p style={{ margin: 0, color: "#ff4d4d" }}>
                    ₹{item.price} × {item.quantity}
                  </p>
                </div>
              </div>

              {/* REMOVE BUTTON */}
              <button
                onClick={() => dispatch(removeFromCart(item._id))}
                style={{
                  background: "none",
                  border: "1px solid #ff4d4d",
                  color: "#ff4d4d",
                  padding: "6px 15px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </div>
          ))}

          {/* 💰 TOTAL SECTION */}
          <div
            style={{
              textAlign: "center",
              marginTop: "40px",
              padding: "20px",
              background: "#111",
              borderRadius: "15px",
            }}
          >
            <h2>
              Grand Total:{" "}
              <span style={{ color: "#ff4d4d" }}>
                ₹{totalAmount}
              </span>
            </h2>

            {/* 🚀 ORDER BUTTON */}
            <button
              onClick={handleProceedToOrders}
              style={{
                width: "100%",
                padding: "18px",
                background: "#ff4d4d",
                color: "white",
                border: "none",
                borderRadius: "12px",
                fontSize: "1.2rem",
                fontWeight: "bold",
                cursor: "pointer",
                marginTop: "15px",
              }}
            >
              Proceed to Order
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;