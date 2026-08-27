import Navbar from "../components/Navbar";
import { useCart } from "../pages/context/CartContext";
import "./Products.css";

import women1 from "../assets/women1.jpeg";
import women2 from "../assets/women2.jpeg";
import women3 from "../assets/women3.jpeg";
import women4 from "../assets/women4.jpeg";
import women5 from "../assets/women5.jpeg";
import women6 from "../assets/women6.jpeg";
import women7 from "../assets/women7.jpeg";
import women8 from "../assets/women8.jpeg";
import women9 from "../assets/women9.jpeg";
import women10 from "../assets/women10.jpeg";
import women11 from "../assets/women11.jpeg";
import women12 from "../assets/women12.jpeg";

function Women() {
  const { addToCart } = useCart();

  const products = [
    {
      id: 1,
      name: "Elegant Dress",
      price: 45,
      image: women1,
    },
    {
      id: 2,
      name: "Party Dress",
      price: 55,
      image: women2,
    },
    {
      id: 3,
      name: "Summer Dress",
      price: 40,
      image: women3,
    },
    {
      id: 4,
      name: "Casual Outfit",
      price: 38,
      image: women4,
    },
    {
      id: 5,
      name: "Luxury Gown",
      price: 75,
      image: women5,
    },
    {
      id: 6,
      name: "Floral Dress",
      price: 48,
      image: women6,
    },
    {
      id: 7,
      name: "Pink Collection",
      price: 50,
      image: women7,
    },
    {
      id: 8,
      name: "Modern Style",
      price: 60,
      image: women8,
    },
    {
      id: 9,
      name: "Black Dress",
      price: 65,
      image: women9,
    },
    {
      id: 10,
      name: "Winter Wear",
      price: 70,
      image: women10,
    },
    {
      id: 11,
      name: "Classic Dress",
      price: 58,
      image: women11,
    },
    {
      id: 12,
      name: "Premium Outfit",
      price: 85,
      image: women12,
    },
  ];

  return (
    <>
      <Navbar />

      <div className="products">
        <h2>Women's Collection</h2>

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

export default Women;