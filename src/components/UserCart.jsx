import React from "react";
import { useCart } from "./context/CartContext";

const UserCart = () => {
  const {
    cartItems,
    incrementQty,
    decrementQty,
    removeFromCart,
  } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div>
      {cartItems.map((item) => (
        <div className="cart-section" key={item.id}>

          <div className="cart-img">
            <img src={item.image} alt="" />
          </div>

          <div className="cart-details">
            <h2>{item.name}</h2>
            <h3>{item.brand}</h3>
            <h3>₹ {item.price * item.qty}</h3>

            <div className="qty-btns">
              <button onClick={() => decrementQty(item.id)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => incrementQty(item.id)}>+</button>
            </div>

            <button
              className="remove-btn"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      {cartItems.length > 0 && (
        <div className="place-order-section">
          <h2>Total: ₹ {total}</h2>
          <button className="place-order-btn">Place Order</button>
        </div>
      )}
    </div>
  );
};

export default UserCart;
