import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Reports.css";

const Reports = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ FETCH DATA FROM API
  const fetchReportData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/orders/all");
      setOrders(res.data || []);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching report data:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReportData();

    // 🔄 Auto-refresh to keep stats synced with Manage Orders
    const interval = setInterval(fetchReportData, 5000);
    return () => clearInterval(interval);
  }, []);

  // ✅ DYNAMIC CALCULATION LOGIC
  const today = new Date().toDateString();
  const ordersToday = orders.filter(
    (order) => new Date(order.createdAt).toDateString() === today
  ).length;

  return (
    <div className="reports-container">
      <div className="reports-header">
        <h2>Business Analytics</h2>
      </div>

      {loading ? (
        <div className="loading-box">
          <p className="loading-text">Analyzing Data...</p>
        </div>
      ) : (
        <>
          <div className="stats-grid">
            {/* 🎯 DYNAMIC ORDERS TODAY */}
            <div className="stat-card">
              <span>Orders Today</span>
              <h3>{ordersToday}</h3>
              <p className="stat-trend trend-up">Synced with Live Orders</p>
            </div>

            <div className="stat-card">
              <span>Active Users</span>
              <h3>142</h3>
              <p className="stat-trend">Currently Online</p>
            </div>
          </div>

          <div className="recent-orders-section">
            <h4>Recent Transactions Overview</h4>
            <div className="table-wrapper">
              <table className="reports-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Status</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.length > 0 ? (
                    orders.slice(0, 5).map((order) => (
                      <tr key={order._id}>
                        <td>#{order._id.slice(-6)}</td>
                        <td>{order.customerName || "Customer"}</td>
                        <td>
                          <span className={`status-badge status-${order.status.toLowerCase().replace(/\s+/g, '-')}`}>
                            {order.status}
                          </span>
                        </td>
                        <td>₹{order.totalAmount}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" style={{ textAlign: "center", padding: "40px", color: "#888" }}>
                        No transactions found for the current period.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Reports;