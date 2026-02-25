import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/menu";
import Shops from "./components/shop";
import CartPage from "./components/CartPage";
import Login from "./pages/login";
import Register from "./pages/register";
import MyOrders from "./components/MyOrders";
import "./App.css";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [activeTab, setActiveTab] = useState("home");

  const cartItems = useSelector((state) => state.cart?.cartItems || []);
  // Checks if user is already logged in when the page refreshes
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsAuthenticated(false);
  };

  // 🔐 This block stops the website from showing if not logged in
  if (!isAuthenticated) {
    return showRegister ? (
      <Register
        setIsAuthenticated={setIsAuthenticated}
        goToLogin={() => setShowRegister(false)}
      />
    ) : (
      <Login
        setIsAuthenticated={setIsAuthenticated}
        goToRegister={() => setShowRegister(true)}
      />
    );
  }

  // 🍔 This only shows AFTER successful login
  return (
    <div className="app-wrapper">
      <Navbar
        setTab={setActiveTab}
        cartCount={cartItems.length}
        onLogout={handleLogout}
      />

      <main>
        {activeTab === "home" && <Hero />}
        {activeTab === "menu" && <Menu />}
        {activeTab === "shop" && <Shops setTab={setActiveTab} />}
        {activeTab === "cart" && <CartPage />}
         {activeTab === "orders" && <MyOrders />}
      </main>
    </div>
  );
}

export default App;