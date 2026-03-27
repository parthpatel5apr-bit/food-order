//context/MenuContext.jsx
import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";

// Create Context
const MenuContext = createContext();

// Provider Component
export const MenuProvider = ({ children }) => {

  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = "http://localhost:5000/api/admin";

  // Fetch menu items from backend
  const fetchMenu = async () => {
    try {
      const res = await axios.get(`${API_URL}/all-items`);
      setMenuItems(res.data);
    } catch (err) {
      console.error("Error fetching menu:", err);
    } finally {
      setLoading(false);
    }
  };

  // Load menu when app starts
  useEffect(() => {
    fetchMenu();
  }, []);

  return (
    <MenuContext.Provider value={{ menuItems, setMenuItems, fetchMenu, loading }}>
      {children}
    </MenuContext.Provider>
  );
};

// Custom hook
export const useMenu = () => useContext(MenuContext);