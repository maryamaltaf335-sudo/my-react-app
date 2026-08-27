import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="overlay">
        <div className="hero-content">
          <h1>Elegant Ladies Collection</h1>

          <p>
            Discover trendy fashion, stylish shoes and premium accessories
            specially designed for women.
          </p>

          <Link to="/women">
            <button>Shop Now</button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;