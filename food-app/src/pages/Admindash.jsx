import React, { useState } from "react";
import "./admindash.css";
import AdminMenu from "../components/AdminMenu";
import ManageOrders from "./ManageOrders";
import Reports from "./Reports";
import Users from "./Users"; // ✅ Added import for Users component
import { toast } from "react-toastify";

import {
  FaTachometerAlt,
  FaLayerGroup,
  FaTags,
  FaShoppingCart,
  FaFileAlt,
  FaUsers,
  FaCog,
  FaSignOutAlt
} from "react-icons/fa";

const Admindash = ({ setUser, setTab }) => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const [dashboardData] = useState({
    activeCarts: 12,
    todayOrders: 125,
    todayRevenue: 12540,
    totalMenuItems: 34
  });

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setTab("login");
    toast.info("Admin logged out successfully");
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="modern-dashboard-grid">
            <div className="modern-glass-card hover-lift">
              <FaLayerGroup className="card-accent-icon" />
              <div>
                <h3>Active Carts</h3>
                <p>{dashboardData.activeCarts}</p>
                <span className="card-subtext">Carts with active sessions.</span>
              </div>
            </div>
            <div className="modern-glass-card hover-lift">
              <FaShoppingCart className="card-accent-icon" />
              <div>
                <h3>Today's Orders</h3>
                <p>{dashboardData.todayOrders}</p>
                <span className="card-subtext">Processed today.</span>
              </div>
            </div>
            <div className="modern-glass-card hover-lift">
              <span className="currency-symbol">₹</span>
              <div>
                <h3>Revenue</h3>
                <p>{dashboardData.todayRevenue.toLocaleString()}</p>
                <span className="card-subtext">Gross revenue for today.</span>
              </div>
            </div>
            <div className="modern-glass-card hover-lift">
              <FaTags className="card-accent-icon" />
              <div>
                <h3>Menu Items</h3>
                <p>{dashboardData.totalMenuItems}</p>
                <span className="card-subtext">Active on the menu.</span>
              </div>
            </div>
          </div>
        );
      case "manage-menu":
        return <AdminMenu activeSidebarTab={activeTab} />;
      case "manage-orders":
        return <ManageOrders />;
      case "reports":
        return <Reports />;
      case "users": // ✅ Added case to render the Users component
        return <Users />;
      default:
        return (
          <div className="modern-glass-card full-width">
            <h2>Section: {activeTab.replace("-", " ").toUpperCase()}</h2>
            <p>Content loading...</p>
          </div>
        );
    }
  };

  return (
    <div className="modern-admin-wrapper">
      <div className="modern-sidebar-left">
        <h2 className="admin-logo">AdminPanel</h2>
        <nav>
          <ul>
            {[
              { id: "dashboard", label: "Dashboard", icon: <FaTachometerAlt /> },
              { id: "manage-orders", label: "Manage Orders", icon: <FaShoppingCart /> },
              { id: "manage-menu", label: "Manage Menu", icon: <FaTags /> },
              { id: "reports", label: "Reports", icon: <FaFileAlt /> },
              { id: "users", label: "Users", icon: <FaUsers /> },
              { id: "settings", label: "Settings", icon: <FaCog /> }
            ].map((item) => (
              <li
                key={item.id}
                className={activeTab === item.id ? "active-modern" : ""}
                onClick={() => setActiveTab(item.id)}
              >
                {item.icon} {item.label}
              </li>
            ))}
          </ul>
        </nav>
        <button className="modern-logout" onClick={handleLogout}>
          <FaSignOutAlt /> Logout Admin
        </button>
      </div>

      <div className="modern-main-stage">
        <div className="modern-header">
          <h1>
            {activeTab === "dashboard"
              ? "Welcome back, Admin"
              : activeTab.replace("-", " ").toUpperCase()}
          </h1>
          <p className="modern-date">{new Date().toDateString()}</p>
        </div>
        <div className="modern-content-wrapper">{renderContent()}</div>
      </div>
    </div>
  );
};

export default Admindash;