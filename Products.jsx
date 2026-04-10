import React, { useContext } from "react";
import ProductCard from  "../components/productCard";
import { CartContext } from "../context/cartcontext";
import { WishlistContext } from "../context/WishlistContext";
import { OrderContext } from "../context/OrderContext";

const sampleProducts = [
  { id: 1, name: "T-Shirt", price: 499,image: "https://th.bing.com/th/id/OIP.dLDQ5dIaYE6XjffhidU_EQHaJ3?w=186&h=248&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3" },
  { id: 2, name: "Jeans", price: 1299 ,image: "https://th.bing.com/th/id/OIP.zC5jiqBj0b1uxEyAA2G94gHaJ4?w=202&h=269&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3"},
  { id: 3, name: "Jacket", price: 2499,image: "https://th.bing.com/th/id/OIP.7JJBl_aR0va3jTByzqF3cQHaKG?w=202&h=275&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3" },
  { id: 4, name: "Trousers", price: 1499,image: "https://th.bing.com/th/id/OIP.UCUz0kP4X8wMsrLR1L8vAAHaLF?w=133&h=199&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3"},
  {id:  5,name:"Casual Shirts",price:1299,image:"https://th.bing.com/th/id/OIP.0chil3LfAV4zb3FOzJoYXwHaJ6?w=202&h=270&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3"}
];
export default function Products() {
  const { addToCart } = useContext(CartContext);
   const{ addTowishlist } = useContext(WishlistContext);
   const{ buy } = useContext(OrderContext);
   return (
    <div style={{ padding: "2rem" }}>
      <h2>Products Page</h2>
      <p>Here are some products:</p>
      <div style={{ display: "flex" }}>
        {sampleProducts.map((p) => (
          <ProductCard key={p.id} product={p} addToCart={addToCart}
          addTowishlist={addTowishlist} buy={buy} />
         
        ))}
      </div>
    </div>
  );
}