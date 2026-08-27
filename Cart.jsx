import Navbar from "../components/Navbar";
import { useCart } from "../pages/context/CartContext";
import "./Cart.css";

function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    totalPrice,
  } = useCart();

  return (
    <>
      <Navbar />

      <div className="cart-page">

        <h2>Your Shopping Cart</h2>

        {cart.length === 0 ? (
          <h3 className="empty">
            Your cart is empty
          </h3>
        ) : (
          <>
            <div className="cart-items">

              {cart.map((item) => (
                <div className="cart-card" key={item.id}>

                  <img 
                    src={item.image} 
                    alt={item.name} 
                  />

                  <div className="cart-info">
                    <h3>{item.name}</h3>
                    <p>${item.price}</p>

                    <div className="quantity">
                      <button onClick={() => decreaseQty(item.id)}>
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button onClick={() => increaseQty(item.id)}>
                        +
                      </button>
                    </div>

                    <button
                      className="remove"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>

                  </div>

                </div>
              ))}

            </div>

            <div className="total">
              <h2>
                Total: ${totalPrice}
              </h2>

              <button>
                Checkout
              </button>
            </div>

          </>
        )}

      </div>
    </>
  );
}

export default Cart;