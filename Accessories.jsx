import Navbar from "../components/Navbar";
import { useCart } from "../pages/context/CartContext";
import "./Products.css";

import accessory1 from "../assets/accessory1.jpeg";
import accessory2 from "../assets/accessory2.jpeg";
import accessory3 from "../assets/accessory3.jpeg";
import accessory4 from "../assets/accessory4.jpeg";
import accessory5 from "../assets/accessory5.jpeg";
import accessory6 from "../assets/accessory6.jpeg";
import accessory7 from "../assets/accessory7.jpeg";
import accessory8 from "../assets/accessory8.jpeg";
import accessory9 from "../assets/accessory9.jpeg";

function Accessories() {
  const { addToCart } = useCart();

  const products = [
    {
      id: 301,
      name: "Ladies Handbag",
      price: 50,
      image: accessory1,
    },
    {
      id: 302,
      name: "Beautiful Necklace",
      price: 35,
      image: accessory2,
    },
    {
      id: 303,
      name: "Fashion Watch",
      price: 60,
      image: accessory3,
    },
    {
      id: 304,
      name: "Stylish Sunglasses",
      price: 40,
      image: accessory4,
    },
    {
      id: 305,
      name: "Luxury Bracelet",
      price: 30,
      image: accessory5,
    },
    {
      id: 306,
      name: "Designer Earrings",
      price: 25,
      image: accessory6,
    },
    {
      id: 307,
      name: "Hair Accessories",
      price: 20,
      image: accessory7,
    },
    {
      id: 308,
      name: "Premium Purse",
      price: 70,
      image: accessory8,
    },
    {
      id: 309,
      name: "Fashion Set",
      price: 80,
      image: accessory9,
    },
  ];

  return (
    <>
      <Navbar />

      <div className="products">
        <h2>Accessories Collection</h2>

        <div className="product-grid">
          {products.map((product) => (
            <div className="card" key={product.id}>
              <img 
                src={product.image} 
                alt={product.name} 
              />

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

export default Accessories;