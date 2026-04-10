import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  let navigate = useNavigate();
  const [user, setuser] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    role: "",
    isLoggedIn: false,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  let handleChange = (e) => {
    setuser({ ...user, [e.target.name]: e.target.value });
    setError("");
  };

  let handleSubmit = (e) => {
    e.preventDefault();
    if (!user.username || !user.password || !user.role) {
      setError("All fields are required.");
      return;
    }
    if (user.password !== user.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    postUser();
  };

  let postUser = () => {
    const obj = {
      username: user.username,
      password: user.password,
      role: user.role,
      isLoggedIn: false,
    };
    axios.get("http://localhost:8080/users").then((res) => {
      const existingUser = res.data.find((v) => v.username === obj.username);
      if (existingUser) {
        setError("Username already taken.");
        setLoading(false);
      } else {
        axios.post("http://localhost:8080/users", obj).then(() => {
          navigate("/");
        });
      }
    });
  };

  return (
    <div className="form-wrapper">
      <div className="form-box">
        <div className="form-logo">⬡ Place<span>Track</span></div>
        <p className="form-subtitle">Create a new account to get started</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              className="form-input"
              type="text"
              name="username"
              value={user.username}
              onChange={handleChange}
              placeholder="Choose a username"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              className="form-input"
              type="password"
              name="password"
              value={user.password}
              onChange={handleChange}
              placeholder="Create a password"
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              className="form-input"
              type="password"
              name="confirmPassword"
              value={user.confirmPassword}
              onChange={handleChange}
              placeholder="Repeat your password"
            />
          </div>

          <div className="form-group">
            <label>Role</label>
            <select
              className="form-select"
              name="role"
              value={user.role}
              onChange={handleChange}
            >
              <option value="" disabled>Select a role</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>
          </div>

          {error && (
            <p style={{ color: "var(--danger)", fontSize: "0.82rem", marginBottom: "10px" }}>
              ⚠ {error}
            </p>
          )}

          <button className="form-btn" disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <div className="form-footer">
          Already have an account?{" "}
          <Link to="/" style={{ fontWeight: 600 }}>Sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
