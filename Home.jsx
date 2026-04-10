import React from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="homepage-layout">
  <div className="offers-panel">
    <h2>Special Offers</h2>
    <ul>
      <li>Summer Sale – Flat 20% Off</li>
      <li>Festive Deal – Buy 1 Get 1 Free</li>
      <li>Weekend Flash Sale – Save ₹500</li>
    </ul>
  </div>

  <div className="info-panel">
    <h1>01</h1>
    <p>
      Look with confidence. Our comprehensive guide to men’s fashion covers
      everything from timeless classics to the latest trends. Whether you’re
      dressing for work or a night out, we’ve got you covered.
    </p>
  </div>
</div>

  );
}
