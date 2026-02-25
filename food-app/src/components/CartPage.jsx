import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../redux/cartSlice";
import "./cartpage.css";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 0 ? 50 : 0;

  return (
    <div className="cart-page-wrapper">
      <h1 className="cart-heading">Your Food Basket</h1>
      
      <div className="cart-flex-container">
        {/* LEFT: Items List */}
        <div className="cart-items-list">
          {cartItems.length === 0 ? (
            <div className="empty-msg">Your cart is empty. Start adding some treats!</div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item-card">
                <img src={item.image} alt={item.name} className="cart-img" />
                <div className="item-info">
                  <h3>{item.name}</h3>
                  <p className="item-price">₹{item.price} × {item.quantity}</p>
                </div>
                <button className="remove-btn" onClick={() => dispatch(removeFromCart(item.id))}>
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {/* RIGHT: Order Summary */}
        <div className="cart-summary-card">
          <h3>Order Summary</h3>
          <div className="summary-line">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>
          <div className="summary-line">
            <span>Delivery Fee</span>
            <span>₹{deliveryFee}</span>
          </div>
          <hr />
          <div className="summary-line total">
            <span>Grand Total</span>
            <span>₹{subtotal + deliveryFee}</span>
          </div>
          <button className="checkout-btn" disabled={cartItems.length === 0}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;