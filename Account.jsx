import React, { useState, useContext } from "react";
import { OrderContext } from "../context/OrderContext";
import { useNavigate } from "react-router-dom"; // Useful for redirecting

export default function Account() {
  const [isSignIn, setIsSignIn] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  
  // We use fetchOrders and setUserId from context to refresh the app state
  const { setUserId, fetchOrders } = useContext(OrderContext);
  const navigate = useNavigate();

const API_URL = "http://127.0.0.1:5000";

  const handleSignup = async () => {
    try {
      const res = await fetch(`${API_URL}/users/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });
      
      const data = await res.json();
      if (res.ok) {
        alert("Sign up successful! Now please Sign In.");
        setIsSignIn(true); // Move them to the sign-in screen
      } else {
        alert("Sign up failed: " + (data.error || "Unknown error"));
      }
    } catch (err) {
      alert("Error: Server is offline.");
    }
  };

 const handleSignin = async () => {
  try {
    // 127.0.0.1 is more stable than 'localhost' on some systems
    const res = await fetch("http://127.0.0.1:5000/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("token", data.token); 
      localStorage.setItem("userId", data.userId);
      
      setUserId(data.userId); 
      alert("Sign in successful!");
      window.location.href = "/products"; // Use this to force a refresh
    } else {
      alert("Login failed: " + data.error);
    }
  } catch (err) {
    console.error("Request Error:", err);
    alert("Check terminal: Server is not responding.");
  }
};

  return (
    <div style={styles.container}>
      <h2>My Account</h2>
      <div style={{ marginBottom: "2rem" }}>
        <button 
          onClick={() => setIsSignIn(true)} 
          style={isSignIn ? styles.activeTab : styles.tab}
        >Sign In</button>
        <button 
          onClick={() => setIsSignIn(false)} 
          style={!isSignIn ? styles.activeTab : styles.tab}
        >Sign Up</button>
      </div>

      <div style={styles.card}>
        {isSignIn ? (
          <div>
            <h3>Welcome Back</h3>
            <input style={styles.input} type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <input style={styles.input} type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
            <button style={styles.mainBtn} onClick={handleSignin}>Sign In</button>
          </div>
        ) : (
          <div>
            <h3>Create Account</h3>
            <input style={styles.input} type="text" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} />
            <input style={styles.input} type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <input style={styles.input} type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
            <button style={styles.mainBtn} onClick={handleSignup}>Sign Up</button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "2rem", color: "white", textAlign: "center", maxWidth: "400px", margin: "0 auto" },
  card: { backgroundColor: "#fff", padding: "2rem", borderRadius: "10px", color: "#333" },
  input: { width: "100%", padding: "10px", marginBottom: "1rem", borderRadius: "5px", border: "1px solid #ccc" },
  tab: { padding: "10px 20px", cursor: "pointer", backgroundColor: "transparent", color: "white", border: "1px solid white", borderRadius: "5px", marginRight: "10px" },
  activeTab: { padding: "10px 20px", cursor: "pointer", backgroundColor: "white", color: "#333", border: "1px solid white", borderRadius: "5px", marginRight: "10px" },
  mainBtn: { width: "100%", padding: "10px", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }
};