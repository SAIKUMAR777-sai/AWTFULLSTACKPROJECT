import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/cartcontext";
import { WishlistContext } from "../context/WishlistContext";
import { OrderContext } from "../context/OrderContext";

export default function Navbar() {
  const { cart } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext); 
  const { orders } = useContext(OrderContext);

  return (
    <nav style={{ padding: "1rem", background: "#eee" }}>
      <Link to="/">Home</Link> |{" "}
      <Link to="/products">Products</Link> |{" "}
      <Link to="/cart">
        Cart <span style={{ fontWeight: "bold" }}>({cart.length})</span>
      </Link> |{" "}
      <Link to="/wishlist">
        Wishlist <span style={{ fontWeight: "bold" }}>({wishlist.length})</span>
      </Link> |{" "}
      <Link to="/orders">
        Orders <span style={{ fontWeight: "bold" }}>({orders.length})</span>
      </Link> |{" "}
      <Link to="/account">Account</Link>
    </nav>
  );
}
