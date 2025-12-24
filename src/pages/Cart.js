import React, { useEffect, useState } from "react";
import API from "../services/api";

function Cart() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;

    API.get("/cart", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        setItems(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, [token]);

  const checkout = async () => {
    setCheckoutLoading(true);
    try {
      await API.post(
        "/orders/place",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setSuccess("✓ Order placed successfully!");
      setItems([]);
      setTimeout(() => {
        window.location.href = "/orders";
      }, 1500);
    } catch (err) {
      console.log(err);
      alert("Checkout failed");
      setCheckoutLoading(false);
    }
  };

  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  if (loading) return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>Loading your cart...</p>
    </div>
  );

  return (
    <div className="container">
      <section className="cart-header">
        <h1>Shopping Cart</h1>
        <p>{totalItems} item{totalItems !== 1 ? "s" : ""}</p>
      </section>

      {success && <div className="success-message">{success}</div>}

      {items.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Start shopping to add items to your cart!</p>
          <a href="/" className="continue-shopping-btn">Continue Shopping</a>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {items.map(i => (
              <div key={i.id} className="cart-item-card">
                <div className="item-icon">📦</div>
                <div className="item-details">
                  <h3>{i.name}</h3>
                  <p className="item-quantity">Qty: {i.quantity}</p>
                </div>
                <div className="item-price">
                  <span className="unit-price">₹{i.price}</span>
                  <span className="total-price">₹{i.price * i.quantity}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{totalPrice}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span className="free">FREE</span>
            </div>
            <div className="summary-row">
              <span>Tax</span>
              <span>₹{Math.round(totalPrice * 0.18)}</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-total">
              <span>Total</span>
              <span>₹{totalPrice + Math.round(totalPrice * 0.18)}</span>
            </div>
            <button 
              onClick={checkout} 
              className="checkout-btn"
              disabled={checkoutLoading}
            >
              {checkoutLoading ? "Processing..." : "Proceed to Checkout"}
            </button>
            <a href="/" className="continue-shopping-link">Continue Shopping</a>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
