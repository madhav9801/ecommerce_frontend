import React, { useEffect, useState } from "react";
import API from "../services/api";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addedMsg, setAddedMsg] = useState("");

  const addToCart = async (productId, productName) => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      return;
    }

    try {
      await API.post(
        "/cart/add",
        { product_id: productId, quantity: 1 },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setAddedMsg(productName);
      setTimeout(() => setAddedMsg(""), 2000);
    } catch (err) {
      console.log(err);
      alert("Failed to add to cart");
    }
  };

  useEffect(() => {
    API.get("/products")
      .then(res => {
        setProducts(res.data);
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
      <p>Loading amazing products...</p>
    </div>
  );

  return (
    <div className="container">
      <section className="products-header">
        <h1>Our Products</h1>
        <p>Discover our amazing collection</p>
      </section>

      {addedMsg && (
        <div className="toast-notification">
          ✓ {addedMsg} added to cart!
        </div>
      )}

      <div className="products-grid">
        {products.map(p => (
          <div key={p.id} className="product-card">
            <div className="product-image-placeholder">
              📦
            </div>
            <div className="product-info">
              <h3>{p.name}</h3>
              <p className="product-description">Premium quality product</p>
              <div className="product-footer">
                <div className="price-stock">
                  <span className="price">₹{p.price}</span>
                  <span className={`stock ${p.stock > 0 ? "in-stock" : "out-of-stock"}`}>
                    {p.stock > 0 ? `${p.stock} in stock` : "Out of stock"}
                  </span>
                </div>
                <button 
                  className="add-to-cart-btn" 
                  onClick={() => addToCart(p.id, p.name)}
                  disabled={p.stock === 0}
                >
                  🛒 Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
