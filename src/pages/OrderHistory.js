import React, { useEffect, useState } from "react";
import API from "../services/api";

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      return;
    }

    API.get("/orders/history", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => {
        setOrders(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>Loading your orders...</p>
    </div>
  );

  return (
    <div className="container">
      <section className="orders-header">
        <h1>Order History</h1>
        <p>Track your purchases</p>
      </section>

      {orders.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h2>No orders yet</h2>
          <p>Start shopping to place your first order!</p>
          <a href="/" className="shop-now-btn">Shop Now</a>
        </div>
      ) : (
        <div className="orders-grid">
          {orders.map((o, index) => {
            const orderDate = new Date(o.created_at);
            const totalAmount = o.price * o.quantity;
            return (
              <div key={index} className="order-card">
                <div className="order-header-row">
                  <div className="order-id">
                    <span className="label">Order ID</span>
                    <span className="value">#{o.order_id}</span>
                  </div>
                  <div className="order-status">
                    <span className="status-badge delivered">✓ Delivered</span>
                  </div>
                </div>

                <div className="order-divider"></div>

                <div className="order-items">
                  <div className="item-row">
                    <div className="item-info">
                      <div className="item-icon">📦</div>
                      <div className="item-text">
                        <h4>{o.name}</h4>
                        <p>Quantity: {o.quantity}</p>
                      </div>
                    </div>
                    <div className="item-cost">
                      <span className="unit-price">₹{o.price}</span>
                      <span className="item-total">₹{totalAmount}</span>
                    </div>
                  </div>
                </div>

                <div className="order-divider"></div>

                <div className="order-footer">
                  <div className="order-date">
                    <span className="label">Ordered on</span>
                    <span className="value">{orderDate.toLocaleDateString()} at {orderDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div className="order-total">
                    <span className="label">Total</span>
                    <span className="total-amount">₹{totalAmount}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default OrderHistory;
