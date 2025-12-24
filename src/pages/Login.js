import React, { useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const login = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      
      // Notify parent component of successful login
      if (onLoginSuccess) {
        onLoginSuccess();
      }
      
      // Redirect to products page
      window.location.href = "/";
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <h1>Welcome Back!</h1>
          <p>Sign in to your ShopHub account</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={login} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="login-footer">
          <p>
            Don't have an account?{" "}
            <Link to="/register" className="register-link">
              Create one here
            </Link>
          </p>
        </div>

        <div className="login-demo">
          <p><strong>Demo Credentials:</strong></p>
          <p>Email: test@test.com</p>
          <p>Password: password</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
