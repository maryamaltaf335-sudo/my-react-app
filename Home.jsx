import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import { useCart } from "../pages/context/CartContext";
import women12 from "../assets/women12.jpeg";
import "./Home.css";

function Home() {
  const { addToCart } = useCart();

  const products = [
    {
      id: 1,
      name: "Elegant Dress",
      price: 60,
      image:"Women12",
    },
    {
      id: 2,
      name: "High Heels",
      price: 45,
      image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500",
    },
    {
      id: 3,
      name: "Ladies Handbag",
      price: 50,
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
    },
    {
      id: 4,
      name: "Fashion Watch",
      price: 35,
      image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500",
    },
  ];

  return (
    <>
      <Navbar />
      <Hero />

      <section className="products">
        <h2>Featured Products</h2>

        <div className="product-grid">
          {products.map((item) => (
            <div className="card" key={item.id}>
              <img src={item.image} alt={item.name} />

              <h3>{item.name}</h3>

              <p>${item.price}</p>

              <button onClick={() => addToCart(item)}>
                Add To Cart
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;