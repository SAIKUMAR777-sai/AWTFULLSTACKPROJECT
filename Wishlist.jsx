import React, { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";

export default function Wishlist() {
  // ✅ Get wishlist and removeFromWishlist from your context
  const { wishlist, removeFromWishlist } = useContext(WishlistContext);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>My Wishlist</h2>
      {wishlist.length === 0 ? (
        <p>Your wishlist is empty.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {wishlist.map((item, index) => (
            <li
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between", // Keeps button on the right
                marginBottom: "1rem",
                borderBottom: "1px solid #ccc",
                paddingBottom: "1rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center" }}>
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "cover",
                    borderRadius: "4px",
                    marginRight: "1rem",
                  }}
                />
                <div>
                  <span style={{ fontWeight: "bold", display: "block" }}>{item.name}</span>
                  <span>₹{item.price}</span>
                </div>
              </div>

              {/* ✅ Remove button to clear items from wishlist */}
              <button
                onClick={() => removeFromWishlist(item.id || item._id)}
                style={{
                  backgroundColor: "#ff4d4d",
                  color: "white",
                  border: "none",
                  padding: "0.5rem 1rem",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}