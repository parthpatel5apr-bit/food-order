import React, { useEffect, useState } from "react";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(savedOrders);
  }, []);

  const updateQuantity = (index, delta) => {
    const updatedOrders = [...orders];
    const currentQty = updatedOrders[index].quantity || 1;
    const newQty = currentQty + delta;

    if (newQty > 0) {
      updatedOrders[index].quantity = newQty;
      setOrders(updatedOrders);
      localStorage.setItem("orders", JSON.stringify(updatedOrders));
    } else {
      removeOrder(index);
    }
  };

  const removeOrder = (indexToRemove) => {
    const updatedOrders = orders.filter((_, index) => index !== indexToRemove);
    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>My Orders</h1>
          <div style={styles.countBadge}>{orders.length} Items</div>
        </header>

        {orders.length === 0 ? (
          <div style={styles.empty}>Your cart is lonely. Let's add some food!</div>
        ) : (
          <div style={styles.list}>
            {orders.map((item, index) => (
              <div key={index} style={styles.card}>
                <div style={styles.imgWrapper}>
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    style={styles.img} 
                    onError={(e) => e.target.src = "https://via.placeholder.com/150?text=Food"}
                  />
                </div>
                
                <div style={styles.info}>
                  <h3 style={styles.name}>{item.name}</h3>
                  <p style={styles.desc}>{item.desc}</p>
                  <p style={styles.price}>{item.price}</p>
                </div>

                <div style={styles.actions}>
                  <div style={styles.qtyControls}>
                    <button onClick={() => updateQuantity(index, -1)} style={styles.qtyBtn}>-</button>
                    <span style={styles.qtyVal}>{item.quantity || 1}</span>
                    <button onClick={() => updateQuantity(index, 1)} style={styles.qtyBtn}>+</button>
                  </div>
                  <button onClick={() => removeOrder(index)} style={styles.removeBtn}>REMOVE</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  page: { backgroundColor: "#0f0f0f", minHeight: "100vh", padding: "40px 20px", color: "white", fontFamily: "sans-serif" },
  container: { maxWidth: "800px", margin: "0 auto" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" },
  title: { fontSize: "2rem", color: "#ff4d4d", margin: 0 },
  countBadge: { background: "#222", padding: "5px 15px", borderRadius: "20px", fontSize: "0.9rem", border: "1px solid #333" },
  list: { display: "flex", flexDirection: "column", gap: "15px" },
  card: { display: "flex", backgroundColor: "#1a1a1a", borderRadius: "12px", padding: "15px", alignItems: "center", border: "1px solid #2a2a2a" },
  imgWrapper: { width: "100px", height: "100px", borderRadius: "8px", overflow: "hidden", marginRight: "20px", flexShrink: 0 },
  img: { width: "100%", height: "100%", objectFit: "cover" },
  info: { flex: 1 },
  name: { margin: "0 0 5px 0", fontSize: "1.2rem" },
  desc: { color: "#888", fontSize: "0.85rem", margin: "0 0 10px 0" },
  price: { color: "#ff4d4d", fontWeight: "bold", fontSize: "1.1rem" },
  actions: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "12px" },
  qtyControls: { display: "flex", alignItems: "center", background: "#000", borderRadius: "6px", border: "1px solid #333" },
  qtyBtn: { background: "none", border: "none", color: "white", padding: "5px 12px", cursor: "pointer", fontSize: "1.1rem" },
  qtyVal: { padding: "0 5px", minWidth: "20px", textAlign: "center", fontWeight: "bold" },
  removeBtn: { background: "none", border: "none", color: "#ff4d4d", cursor: "pointer", fontSize: "0.75rem", fontWeight: "bold", letterSpacing: "1px" },
  empty: { textAlign: "center", marginTop: "100px", color: "#555", fontSize: "1.2rem" }
};

export default MyOrders;