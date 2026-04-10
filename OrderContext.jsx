import React, { createContext, useState, useEffect } from "react";

export const OrderContext = createContext();
const API = "http://localhost:5000";

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const [userId, setUserId] = useState(localStorage.getItem("userId"));

  // ✅ Updated to include Authorization Header
  const fetchOrders = async (id) => {
    const targetId = id || userId;
    const token = localStorage.getItem("token"); // Get the token from storage

    if (!targetId || !token) return;
    
    try {
      const res = await fetch(`${API}/users/${targetId}/orders`, {
        headers: {
          "Content-Type": "application/json",
          "Authorization": token // 🔥 MUST SEND THE TOKEN
        }
      });
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (err) { 
      console.error("Error fetching orders:", err); 
    }
  };

  useEffect(() => {
    if (userId) fetchOrders(userId);
  }, [userId]);

  const signIn = async (email, password) => {
    try {
      const res = await fetch(`${API}/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      
      const data = await res.json();
      
      if (res.ok) {
        // ✅ Store both Token and UserId
        localStorage.setItem("token", data.token); 
        localStorage.setItem("userId", data.userId);
        
        setUserId(data.userId);
        fetchOrders(data.userId); 
        alert("Login successful");
      } else { 
        alert(data.error); 
      }
    } catch (err) { 
      console.error(err); 
    }
  };

  return (
    <OrderContext.Provider value={{ orders, signIn, userId, setOrders, fetchOrders }}>
      {children}
    </OrderContext.Provider>
  );
}