import Navbar from "../components/Navbar";
import { useCart } from "../pages/context/CartContext";
import "./Products.css";

import shoe1 from "../assets/shoe1.jpeg";
import shoe2 from "../assets/shoe2.jpeg";
import shoe3 from "../assets/shoe3.jpeg";
import shoe4 from "../assets/shoe4.jpeg";
import shoe5 from "../assets/shoe5.jpeg";
import shoe6 from "../assets/shoe6.jpeg";
import shoe7 from "../assets/shoe7.jpeg";
import shoe8 from "../assets/shoe8.jpeg";
import shoe9 from "../assets/shoe9.jpeg";

function Shoes() {
  const { addToCart } = useCart();

  const products = [
    { id: 201, name: "Elegant Heels", price: 45, image: shoe1 },
    { id: 202, name: "Party Shoes", price: 55, image: shoe2 },
    { id: 203, name: "Classic Sandals", price: 35, image: shoe3 },
    { id: 204, name: "Ladies Sneakers", price: 60, image: shoe4 },
    { id: 205, name: "Fashion Shoes", price: 70, image: shoe5 },
    { id: 206, name: "Luxury Footwear", price: 80, image: shoe6 },
    { id: 207, name: "Trendy Shoes", price: 65, image: shoe7 },
    { id: 208, name: "Modern Heels", price: 75, image: shoe8 },
    { id: 209, name: "Premium Shoes", price: 90, image: shoe9 },
  ];

  return (
    <>
      <Navbar />

      <div className="products">
        <h2>Shoes Collection</h2>

        <div className="product-grid">
          {products.map((product) => (
            <div className="card" key={product.id}>
              <img src={product.image} alt={product.name} />

              <h3>{product.name}</h3>

              <p>${product.price}</p>

              <button onClick={() => addToCart(product)}>
                Add To Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Shoes;