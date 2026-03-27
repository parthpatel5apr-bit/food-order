//App.jsx
import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { MenuProvider } from "./context/MenuContext";

// Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/menu";
import Shops from "./components/shop";
import CartPage from "./components/CartPage";
import MyOrders from "./components/MyOrders";
import About from "./components/About";
import Contact from "./components/contact";

// Pages
import Login from "./pages/login";
import Register from "./pages/register";
import AdminDashboard from "./pages/Admindash"; 
import DeliveryDashboard from "./pages/DeliveryDash";
import "./App.css";

function App() {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const [activePage, setActivePage] = useState("login");
  const [user, setUser] = useState(null);

  // Synchronize user and activePage on login
  const handleSetUser = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    
    const role = userData.role?.toLowerCase().trim();
    if (role === "admin") {
      setActivePage("admin-dashboard");
    } else if (role === "delivery") {
      setActivePage("delivery-dashboard");
    } else {
      setActivePage("home");
    }
  };

  // Check localStorage on refresh
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);

      const role = parsedUser.role?.toLowerCase().trim();
      if (role === "admin") setActivePage("admin-dashboard");
      else if (role === "delivery") setActivePage("delivery-dashboard");
      else setActivePage("home");
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setActivePage("login");
  };

  const renderView = () => {
    // 1. Auth Logic: If no user, show Login/Register
    if (!user) {
      if (activePage === "register") return <Register goToLogin={() => setActivePage("login")} />;
      return <Login setUser={handleSetUser} setTab={setActivePage} goToRegister={() => setActivePage("register")} />;
    }

    // 2. Role-Based Logic: Normalize role from DB
    const role = user.role?.toLowerCase().trim();

    if (role === "admin") {
      return <AdminDashboard setUser={setUser} setTab={setActivePage} />;
    }

    if (role === "delivery") {
      return <DeliveryDashboard setUser={setUser} setTab={setActivePage} />;
    }

    // 3. Customer View: Standard Layout with Navbar
    return (
      <div className="app-wrapper">
        <Navbar setTab={setActivePage} cartCount={cartItems.length} onLogout={logout} />
        <main style={{ minHeight: "100vh" }}>
          {activePage === "home" && <Hero setTab={setActivePage} />}
          {activePage === "menu" && <Menu />}
          {activePage === "shop" && <Shops setTab={setActivePage} />}
          {activePage === "cart" && <CartPage setTab={setActivePage} />}
          {activePage === "orders" && <MyOrders />}
          {activePage === "about" && <About />}
          {activePage === "contact" && <Contact />}
        </main>
      </div>
    );
  };

  return (
    <MenuProvider>
      {renderView()}
    </MenuProvider>
  );
}

export default App;