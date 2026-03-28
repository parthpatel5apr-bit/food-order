import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../redux/cartSlice";
import axios from "axios";
import Swal from "sweetalert2";

const CartPage = ({ setTab }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);

  const [paymentMethod, setPaymentMethod] = useState("");

  const IMAGE_BASE_URL = "http://localhost:5000/uploads/";

  // ✅ TOTAL CALCULATION
  const totalAmount = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // ✅ PLACE ORDER FUNCTION
  const handleProceedToOrders = async () => {
    if (cartItems.length === 0) {
      return Swal.fire("Empty Cart", "Add food first!", "warning");
    }

    if (!paymentMethod) {
      return Swal.fire("Select Payment", "Choose payment method!", "warning");
    }

    const result = await Swal.fire({
      title: "Ready to Order?",
      text: `Pay using ${paymentMethod}`,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#ff4d4d",
      confirmButtonText: "Yes, Place Order!",
      background: "#1a1a1a",
      color: "#fff",
    });

    if (!result.isConfirmed) return;

    try {
      const storedUser = localStorage.getItem("user");
      const parsedUser = storedUser ? JSON.parse(storedUser) : null;

      if (!parsedUser?._id) {
        return Swal.fire(
          "Login Required",
          "Please login before placing order",
          "warning"
        );
      }

      const userId = parsedUser._id;

      const res = await axios.post(
        "http://localhost:5000/api/orders/create",
        {
          userId,
          items: cartItems,
          totalAmount,
          paymentMethod, // ✅ dynamic now
        }
      );

      await Swal.fire({
        title: "Success!",
        text: "Order placed successfully",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
        background: "#1a1a1a",
        color: "#fff",
      });

      dispatch(clearCart());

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

      {cartItems.length === 0 ? (
        <p style={{ textAlign: "center" }}>Your cart is empty</p>
      ) : (
        <>
          {/* CART ITEMS */}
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
              <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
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

          {/* PAYMENT OPTIONS */}
          <div
            style={{
              marginTop: "30px",
              background: "#111",
              padding: "20px",
              borderRadius: "15px",
            }}
          >
            <h3 style={{ marginBottom: "15px" }}>Select Payment Method</h3>

            <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
              {["GPay", "PhonePe", "Card", "Cash on Delivery"].map((method) => (
                <div
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  style={{
                    padding: "12px 20px",
                    borderRadius: "10px",
                    cursor: "pointer",
                    border:
                      paymentMethod === method
                        ? "2px solid #ff4d4d"
                        : "1px solid #444",
                    background:
                      paymentMethod === method ? "#1a1a1a" : "#000",
                    color:
                      paymentMethod === method ? "#ff4d4d" : "#ccc",
                    fontWeight: "bold",
                  }}
                >
                  {method}
                </div>
              ))}
            </div>
          </div>

          {/* TOTAL SECTION */}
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
              <span style={{ color: "#ff4d4d" }}>₹{totalAmount}</span>
            </h2>

            <button
              onClick={handleProceedToOrders}
              disabled={!paymentMethod}
              style={{
                width: "100%",
                padding: "18px",
                background: paymentMethod ? "#ff4d4d" : "#555",
                color: "white",
                border: "none",
                borderRadius: "12px",
                fontSize: "1.2rem",
                fontWeight: "bold",
                cursor: paymentMethod ? "pointer" : "not-allowed",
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