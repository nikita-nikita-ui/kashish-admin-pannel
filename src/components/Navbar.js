import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import defaultImg from "../img/admin_profile.webp";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const [adminName, setAdminName] = useState("");
  const [profile, setProfile] = useState(null);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const loadFromStorage = () => {
      setAdminName(localStorage.getItem("adminName") || "Admin");
      setProfile(localStorage.getItem("adminImage"));
    };

    loadFromStorage();

    // Refresh navbar when profile or name updates
    const refresh = () => loadFromStorage();
    window.addEventListener("storage", refresh);

    return () => window.removeEventListener("storage", refresh);
  }, []);

  const profileSrc = profile
    ? `${process.env.REACT_APP_BASE_URL || "https://kalkideals.com"}/uploads/admin/${profile}`
    : defaultImg;

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.clear();
      navigate("/login");
    }
  };

  return (
    <header className="app-navbar">
      
      {/* LEFT — PROFILE */}
      <div className="nav-left" ref={dropdownRef}>
        <div className="profile-preview" onClick={() => setOpen(!open)}>
          <img src={profileSrc} className="profile-img" alt="Profile" />
        </div>

        {open && (
          <div className="profile-dropdown">
            <Link to="/view-profile" className="dropdown-item">View Profile</Link>
            <div className="dropdown-item logout" onClick={handleLogout}>Logout</div>
          </div>
        )}
      </div>

      {/* CENTER — NAME */}
      <div className="nav-center">
        <h2 className="admin-title">{adminName}</h2>
      </div>

      {/* RIGHT — NOTIFICATION */}
      <div className="nav-right">
        <div className="notification">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3602/3602145.png"
            className="bell-icon"
            alt="notify"
          />
          <span className="notif-count">3</span>
        </div>
      </div>
    </header>
  );
}
