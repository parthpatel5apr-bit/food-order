import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./ManageOrders.css";

const STATUS_STEPS = [
  "Placed",
  "Preparing",
  "Out for Delivery",
  "Delivered",
];

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);

  // ✅ FETCH ALL ORDERS
  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/orders/all");
      setOrders(res.data || []);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchOrders();

    // 🔄 Auto refresh every 5 sec
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  // ✅ UPDATE STATUS
  const updateStatus = async (orderId, newStatus) => {
    try {
      await axios.put(
        `http://localhost:5000/api/orders/update-status/${orderId}`,
        { status: newStatus }
      );

      // UI update
      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId ? { ...order, status: newStatus } : order
        )
      );

      Swal.fire({
        title: "Updated!",
        text: `Order is now ${newStatus}`,
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });

    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Failed to update status", "error");
    }
  };

  return (
    <div className="manage-orders-container">
      <h2 className="page-title">Manage Orders</h2>

      {orders.length === 0 && (
        <p className="no-orders">No orders available</p>
      )}

      <div className="orders-list">
        {orders.map((order) => {
          const currentStep = STATUS_STEPS.indexOf(order.status);

          return (
            <div key={order._id} className="order-card">

              {/* 🔹 HEADER */}
              <div className="order-header">
                <div>
                  <p><strong>Order ID:</strong></p>
                  <p className="order-id">{order._id}</p>
                  <p>Total: ₹{order.totalAmount}</p>
                  <p>Payment: {order.paymentMethod}</p>
                </div>

                <span className="status-badge">
                  {order.status}
                </span>
              </div>

              <hr />

              {/* 🔹 ITEMS */}
              <div className="items-section">
                <h4>Items</h4>
                {(order.items || []).map((item, i) => (
                  <div key={i} className="item-row">
                    <span>{item.name}</span>
                    <span>
                      {item.quantity} × ₹{item.price}
                    </span>
                  </div>
                ))}
              </div>

              {/* 🔥 STATUS TRACKER */}
              <div className="tracker">
                {STATUS_STEPS.map((step, index) => (
                  <div key={index} className="step">
                    <div
                      className={`circle ${
                        index <= currentStep ? "active" : ""
                      }`}
                    >
                      ✔
                    </div>
                    <p
                      className={
                        index <= currentStep ? "active-text" : ""
                      }
                    >
                      {step}
                    </p>
                  </div>
                ))}
              </div>

              {/* 🔹 ACTION BUTTONS */}
              <div className="order-actions">
                <button
                  className="btn preparing"
                  onClick={() =>
                    updateStatus(order._id, "Preparing")
                  }
                >
                  Preparing
                </button>

                <button
                  className="btn delivery"
                  onClick={() =>
                    updateStatus(order._id, "Out for Delivery")
                  }
                >
                  Out for Delivery
                </button>

                <button
                  className="btn delivered"
                  onClick={() =>
                    updateStatus(order._id, "Delivered")
                  }
                >
                  Delivered
                </button>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ManageOrders;