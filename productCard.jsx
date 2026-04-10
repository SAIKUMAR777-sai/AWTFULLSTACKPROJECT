import { useContext, useState } from "react";
import { WishlistContext } from "../context/WishlistContext";
import { OrderContext } from "../context/OrderContext"; // 1. Import OrderContext

export default function ProductCard({ product, addToCart }) {
  const { wishlist, addToWishlist, removeFromWishlist } = useContext(WishlistContext);
  
  // 2. Get fetchOrders from the context
  const { fetchOrders } = useContext(OrderContext);

  const [loading, setLoading] = useState(false);

  const inWishlist = wishlist.some((item) => item.id === product.id);

  const handleAdd = () => {
    addToCart(product);
  };

  const handleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

const handleBuy = async () => {
  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token"); // ✅ Get the token

  if (!userId || !token) {
    alert("Please sign in first!");
    return;
  }

  try {
    setLoading(true);

    const res = await fetch(`http://localhost:5000/orders/${userId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": token, // ✅ Show the 'ticket' to the backend guard
      },
      body: JSON.stringify({
        items: [
          {
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.image, // ✅ This is correct
            quantity: 1,
          },
        ],
      }),
    });

    if (res.status === 401 || res.status === 403) {
       throw new Error("Session expired. Please login again.");
    }

    if (!res.ok) {
      throw new Error("Failed to place order");
    }

    alert("Order placed successfully!");
    
    if (fetchOrders) {
      fetchOrders(userId); 
    }

  } catch (err) {
    alert(err.message);
  } finally {
    setLoading(false);
  }
};
  return (
    <div style={styles.card}>
      <img src={product.image} alt={product.name} style={styles.image} />

      <h3>{product.name}</h3>
      <p>₹{product.price}</p>

      <div style={styles.buttonRow}>
        <button style={styles.cartBtn} onClick={handleAdd}>
          Add to Cart
        </button>

        <button
          style={styles.buyBtn}
          onClick={handleBuy}
          disabled={loading}
        >
          {loading ? "Placing..." : "Buy"}
        </button>

        <button
          onClick={handleWishlist}
          style={{
            ...styles.wishBtn,
            color: inWishlist ? "red" : "gray",
          }}
        >
          {inWishlist ? "♥" : "♡"}
        </button>
      </div>
    </div>
  );
}

// Keep your styles exactly the same as before
const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "1rem",
    margin: "1rem",
    width: "200px",
    textAlign: "center",
    backgroundColor: "#fff",
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "6px",
    marginBottom: "0.5rem",
  },
  buttonRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "0.5rem",
    gap: "5px",
  },
  cartBtn: {
    backgroundColor: "blue",
    color: "white",
    fontSize: "0.8rem",
    padding: "0.3rem 0.6rem",
    borderRadius: "4px",
    border: "none",
    cursor: "pointer",
  },
  buyBtn: {
    backgroundColor: "orange",
    color: "white",
    fontSize: "0.9rem",
    padding: "0.4rem 0.8rem",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
  },
  wishBtn: {
    backgroundColor: "transparent",
    border: "none",
    fontSize: "1.2rem",
    cursor: "pointer",
  },
};