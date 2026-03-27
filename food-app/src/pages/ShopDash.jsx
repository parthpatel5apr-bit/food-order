import React from "react";
import { FaShoppingCart, FaUtensils, FaUsers, FaClock } from "react-icons/fa";
import "./ShopDash.css";

const ShopDashboard = () => {
  // Dummy data (Later you can connect backend)
  const dashboardData = {
    totalOrders: 120,
    totalMenuItems: 24,
    totalCustomers: 89,
    pendingOrders: 6
  };

  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <div className="sidebar">
        <h2>FoodieHub 🍽️</h2>
        <ul>
          <li className="active">Dashboard</li>
          <li>Manage Menu</li>
          <li>Orders</li>
          <li>Customers</li>
          <li>Logout</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="dashboard-main">
        <h1>Shop Dashboard</h1>

        <div className="card-grid">

          <div className="dashboard-card">
            <div className="card-icon orders">
              <FaShoppingCart />
            </div>
            <h3>Total Orders</h3>
            <p>{dashboardData.totalOrders}</p>
          </div>

          <div className="dashboard-card">
            <div className="card-icon menu">
              <FaUtensils />
            </div>
            <h3>Total Menu Items</h3>
            <p>{dashboardData.totalMenuItems}</p>
          </div>

          <div className="dashboard-card">
            <div className="card-icon customers">
              <FaUsers />
            </div>
            <h3>Total Customers</h3>
            <p>{dashboardData.totalCustomers}</p>
          </div>

          <div className="dashboard-card">
            <div className="card-icon pending">
              <FaClock />
            </div>
            <h3>Pending Orders</h3>
            <p>{dashboardData.pendingOrders}</p>
          </div>

        </div>
      </div>

    </div>
  );
};

export default ShopDashboard;