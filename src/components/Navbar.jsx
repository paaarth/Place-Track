import axios from "axios";
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  let navigate = useNavigate();
  let user = JSON.parse(localStorage.getItem("user") || "{}");

  let handleLogout = () => {
    if (user?.id) {
      axios.patch(`http://localhost:8080/users/${user.id}`, { isLoggedIn: false });
    }
    localStorage.removeItem("user");
    navigate("/");
  };

  const initials = user?.username
    ? user.username.slice(0, 2).toUpperCase()
    : "??";

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span>⬡</span> Place<span>Track</span>
      </div>

      <div className="navbar-links">
        <NavLink to="/home" end className={({ isActive }) => (isActive ? "active" : "")}>
          Home
        </NavLink>
        <NavLink to="/home/students" className={({ isActive }) => (isActive ? "active" : "")}>
          Students
        </NavLink>
        <NavLink to="/home/colleges" className={({ isActive }) => (isActive ? "active" : "")}>
          Colleges
        </NavLink>
        <NavLink to="/home/jobroles" className={({ isActive }) => (isActive ? "active" : "")}>
          Job Roles
        </NavLink>
        <NavLink to="/home/companies" className={({ isActive }) => (isActive ? "active" : "")}>
          Companies
        </NavLink>
        {user?.role === "admin" && (
          <NavLink to="/home/allusers" className={({ isActive }) => (isActive ? "active" : "")}>
            All Users
          </NavLink>
        )}
        <NavLink to="/home/profile" className={({ isActive }) => (isActive ? "active" : "")}>
          Profile
        </NavLink>
      </div>

      <div className="navbar-right">
        <span className="navbar-user">@{user?.username || "guest"}</span>
        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
