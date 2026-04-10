import axios from "axios";
import React, { useState } from "react";
import { Link, useLoaderData, useNavigate } from "react-router-dom";

const Login = () => {
  let users = useLoaderData();
  let navigate = useNavigate();
  const [cred, setcred] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  let handleChange = (e) => {
    setcred({ ...cred, [e.target.name]: e.target.value });
    setError("");
  };

  let handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    let existingUser = users.find(
      (user) => user.username === cred.username && user.password === cred.password
    );
    setTimeout(() => {
      setLoading(false);
      existingUser ? confirmLogin(existingUser) : setError("Invalid username or password.");
    }, 400);
  };

  let confirmLogin = (user) => {
    localStorage.setItem("user", JSON.stringify({ ...user, isLoggedIn: true }));
    axios.patch(`http://localhost:8080/users/${user.id}`, { isLoggedIn: true });
    navigate("/home");
  };

  return (
    <div className="form-wrapper">
      <div className="form-box">
        <div className="form-logo">⬡ Place<span>Track</span></div>
        <p className="form-subtitle">Sign in to your account to continue</p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              className="form-input"
              type="text"
              name="username"
              value={cred.username}
              onChange={handleChange}
              placeholder="Enter your username"
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              className="form-input"
              type="password"
              name="password"
              value={cred.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete="current-password"
            />
          </div>

          {error && (
            <p style={{ color: "var(--danger)", fontSize: "0.82rem", marginBottom: "10px" }}>
              ⚠ {error}
            </p>
          )}

          <button className="form-btn" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="form-footer">
          Don't have an account?{" "}
          <Link to="/signup" style={{ fontWeight: 600 }}>Create one</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
