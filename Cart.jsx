import React, { useContext } from "react";
import { CartContext } from "../context/cartcontext";

export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items yet.</p>
      ) : (
        <ul>
          {cart.map((item,index) => (
            <li key={index}
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "1rem",
            borderBottom: "1px solid #ccc",
            paddingBottom: "1rem"
          }}
        >
          <img
            src={item.image}
            alt={item.name}
            style={{
              width: "80px",
              height: "80px",
              objectFit: "cover",
              borderRadius: "4px",
              marginRight: "1rem"
            }}
          />
              {item.name} – ₹{item.price}
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}