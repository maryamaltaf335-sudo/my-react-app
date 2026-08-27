import { Link } from "react-router-dom";
import { useCart } from "../pages/context/CartContext";
import "./Navbar.css";

function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="navbar">
      <div className="logo">
        <h2>StyleNest</h2>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/women">Women</Link></li>
        <li><Link to="/shoes">Shoes</Link></li>
        <li><Link to="/accessories">Accessories</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      <div className="cart">
        <Link to="/cart">
          🛒 Cart ({cart.length})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;