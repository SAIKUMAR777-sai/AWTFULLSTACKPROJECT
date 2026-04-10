import React, { useContext } from "react";
import { OrderContext } from "../context/OrderContext";
export default function Orders() {
  const { orders, userId, fetchOrders } = useContext(OrderContext);

  const handleCancel = async (orderId) => {
    // Confirmation dialog before deleting
    if (!window.confirm("Are you sure you want to cancel this order?")) return;

    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`http://localhost:5000/orders/${orderId}`, {
        method: "DELETE",
        headers: { 
          "Authorization": token // ✅ Token is sent for security
        }
      });

      if (res.ok) {
        alert("Order cancelled successfully!");
        fetchOrders(userId); // ✅ Refresh the list from database immediately
      } else {
        const errorData = await res.json();
        alert("Failed to cancel: " + (errorData.error || "Unauthorized"));
      }
    } catch (err) {
      console.error("Cancel Error:", err);
      alert("Error: Could not connect to the server.");
    }
  };

  // If not logged in, show this
  if (!userId) return <p style={{ padding: "2rem", color: "white", textAlign: "center" }}>Please login to view your orders.</p>;
  return (
    <div style={{ padding: "2rem", color: "white" }}>
      <h2>My Orders ({orders.length})</h2>
      {orders.length === 0 ? <p>No orders yet.</p> : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {orders.map((order) => (
            <li key={order._id} style={styles.li}>
              <p style={{ fontSize: "0.7rem", color: "#ccc" }}>ID: {order._id}</p>
              
              {order.items.map((item, index) => (
                <div key={index} style={styles.itemRow}>
                  {/* ✅ Image is now styled exactly like Cart */}
                  <img src={item.image} alt={item.name} style={styles.img} />
                  
                  <div style={{ flex: 1 }}>
                    {item.name} – ₹{item.price}
                  </div>

                  {/* Cancel button on the right */}
                  {index === 0 && (
                    <button onClick={() => handleCancel(order._id)} style={styles.cancelBtn}>
                      Cancel
                    </button>
                  )}
                </div>
              ))}
              <div style={{ textAlign: "right", fontWeight: "bold" }}>Total: ₹{order.totalAmount}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const styles = {
  li: { borderBottom: "1px solid #ccc", paddingBottom: "1rem", marginBottom: "1rem" },
  itemRow: { display: "flex", alignItems: "center", marginBottom: "0.5rem" },
  img: {
    width: "80px",
    height: "80px",
    objectFit: "cover",
    borderRadius: "4px",
    marginRight: "1rem",
    backgroundColor: "#fff"
  },
  cancelBtn: {
    backgroundColor: "#ff4d4d",
    color: "white",
    border: "none",
    padding: "5px 12px",
    borderRadius: "4px",
    cursor: "pointer"
  }
};