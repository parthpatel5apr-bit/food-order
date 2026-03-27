import React, { useEffect, useState } from "react";
import axios from "axios";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ GET USER ID SAFELY
  const getUserId = () => {
    try {
      const storedUser = localStorage.getItem("user");
      const parsedUser = storedUser ? JSON.parse(storedUser) : null;

      return (
        parsedUser?._id ||
        parsedUser?.id ||
        localStorage.getItem("guestId") ||
        null
      );
    } catch (error) {
      console.error("User parse error:", error);
      return null;
    }
  };

  const userId = getUserId();

  // ✅ FETCH ORDERS
  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const fetchOrders = async () => {
      try {
        console.log("Fetching orders for:", userId);

        const res = await axios.get(
          `http://localhost:5000/api/orders/user/${userId}`
        );

        console.log("Orders received:", res.data);

        setOrders(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [userId]);

  // ✅ LOADING
  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "50px", color: "white" }}>
        Loading...
      </div>
    );
  }

  // ❌ NO USER
  if (!userId) {
    return (
      <div style={{ textAlign: "center", padding: "50px", color: "white" }}>
        Please login to view your orders.
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "40px",
        background: "#0f1011",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#ff4d4d" }}>
        My Orders
      </h2>

      {/* ❌ NO ORDERS */}
      {orders.length === 0 ? (
        <p style={{ textAlign: "center" }}>
          No orders found.
        </p>
      ) : (
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          {orders.map((order) => (
            <div
              key={order._id}
              style={{
                background: "#1a1a1a",
                padding: "20px",
                borderRadius: "10px",
                marginBottom: "20px",
                border: "1px solid #333",
              }}
            >
              {/* HEADER */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "10px",
                }}
              >
                <span>
                  Order ID: {order._id?.slice(-6).toUpperCase()}
                </span>

                {/* STATUS */}
                <span
                  style={{
                    fontWeight: "bold",
                    color: getStatusColor(order.status),
                  }}
                >
                  {order.status || "Placed"}
                </span>
              </div>

              <hr />

              {/* ITEMS */}
              {(order.items || []).map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    margin: "5px 0",
                    color: "#ccc",
                  }}
                >
                  <span>
                    {item.name} x {item.quantity}
                  </span>
                  <span>
                    ₹{(item.price || 0) * (item.quantity || 0)}
                  </span>
                </div>
              ))}

              {/* TOTAL */}
              <div style={{ marginTop: "10px", textAlign: "right" }}>
                <strong>Total: ₹{order.totalAmount || 0}</strong>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ✅ STATUS COLOR FUNCTION (clean & reusable)
const getStatusColor = (status) => {
  switch (status) {
    case "Delivered":
      return "lightgreen";
    case "Preparing":
      return "orange";
    case "Out for Delivery":
      return "skyblue";
    default:
      return "#ff4d4d";
  }
};

export default MyOrders;