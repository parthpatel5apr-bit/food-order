import React, { useState } from "react";
import "./delivery.css";

const DeliveryDashboard = ({ onLogout }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All Statuses");

  const [orders, setOrders] = useState([
    { id: "101", customer: "Rahul Sharma", items: "Burger x2, Fries x1", address: "Surat, Gujarat", status: "PREPARING" },
    { id: "102", customer: "Priya Patel", items: "Pasta x1", address: "Ahmedabad, Gujarat", status: "OUT FOR DELIVERY" },
    { id: "103", customer: "Aman Verma", items: "Salad x2", address: "Vadodara, Gujarat", status: "DELIVERED" },
  ]);

  const updateStatus = (id, newStatus) => {
    setOrders(orders.map(order => order.id === id ? { ...order, status: newStatus } : order));
  };

  return (
    <div className="delivery-page-bg">
      <div className="delivery-wrapper">
        <header className="delivery-header-modern">
          <div className="brand-title">
            <h1>🚀 Delivery <span>Portal</span></h1>
            <p>Real-time delivery management system</p>
          </div>
          <button className="modern-logout" onClick={onLogout}>Logout</button>
        </header>

        <div className="main-black-container">
          <div className="top-actions">
            <input 
              type="text" 
              placeholder="Search by ID or Name..." 
              className="modern-search"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select className="modern-filter" onChange={(e) => setFilterStatus(e.target.value)}>
              <option>All Statuses</option>
              <option>PREPARING</option>
              <option>OUT FOR DELIVERY</option>
              <option>DELIVERED</option>
            </select>
          </div>

          <div className="table-overflow">
            <table className="delivery-table">
              <thead>
                <tr>
                  <th>ORDER ID</th>
                  <th>CUSTOMER</th>
                  <th>ITEMS</th>
                  <th>ADDRESS</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {orders
                  .filter(o => filterStatus === "All Statuses" || o.status === filterStatus)
                  .filter(o => o.customer.toLowerCase().includes(searchTerm.toLowerCase()) || o.id.includes(searchTerm))
                  .map((order) => (
                  <tr key={order.id} className="order-row">
                    <td className="id-highlight">#{order.id}</td>
                    <td className="cust-name">{order.customer}</td>
                    <td className="item-txt">{order.items}</td>
                    <td className="addr-txt">📍 {order.address}</td>
                    <td>
                      <span className={`badge ${order.status.toLowerCase().replace(/ /g, '-')}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="action-btns">
                      <button className="action-icon prep" onClick={() => updateStatus(order.id, "PREPARING")}>👨‍🍳</button>
                      <button className="action-icon ship" onClick={() => updateStatus(order.id, "OUT FOR DELIVERY")}>🚚</button>
                      <button className="action-icon check" onClick={() => updateStatus(order.id, "DELIVERED")}>✅</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryDashboard;