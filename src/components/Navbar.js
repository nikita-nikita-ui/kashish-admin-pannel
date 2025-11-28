import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import defaultImg from "../img/admin_profile.webp";
import "./Navbar.css";

export default function Navbar({ onSearch }) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [adminName, setAdminName] = useState("");
  const [profile, setProfile] = useState(null);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // load initial from localStorage then fallback to API
  useEffect(() => {
    const loadFromStorage = () => {
      const storedName = localStorage.getItem("adminName");
      const storedImage = localStorage.getItem("adminImage");
      if (storedName) setAdminName(storedName);
      if (storedImage) setProfile(storedImage);
    };

    loadFromStorage();

    // if not present, try fetch; uses authToken key you saved on login
    const token = localStorage.getItem("authToken");
    if ((!localStorage.getItem("adminName") || !localStorage.getItem("adminImage")) && token) {
      (async () => {
        try {
          const res = await fetch(`${process.env.REACT_APP_BASE_URL || "https://kalkideals.com"}/api/admin/profile`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          const json = await res.json();
          const admin = json?.admin || json?.data || null;
          if (admin) {
            setAdminName(admin.name || "");
            setProfile(admin.image || null);
            localStorage.setItem("adminName", admin.name || "");
            if (admin.image) localStorage.setItem("adminImage", admin.image);
          }
        } catch (err) {
          // silent fail - we already have defaults
          // console.error("Navbar fetch error:", err);
        }
      })();
    }

    // listen for storage changes (so navbar updates when another tab or update writes into localStorage)
    const onStorage = (e) => {
      if (e.key === "adminName") setAdminName(e.newValue || "");
      if (e.key === "adminImage") setProfile(e.newValue || null);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.clear();
      navigate("/login");
    }
  };

  const handleSearch = () => {
    if (onSearch) onSearch(searchTerm);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  // build profile image url if stored value is filename
  const profileSrc = profile
    ? profile.startsWith("http") || profile.startsWith("data:")
      ? profile
      : `${process.env.REACT_APP_BASE_URL || "https://kalkideals.com"}/uploads/admin/${profile}`
    : defaultImg;

  return (
    <header className="app-navbar">
      <div className="nav-left">
        <div className="search-wrap">
          <input
            className="nav-search"
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button className="search-btn" onClick={handleSearch}>Search</button>
        </div>
      </div>

      <div className="nav-right">
       

        <div className="profile-area" ref={dropdownRef}>
          <div className="profile-preview" onClick={() => setOpen((s) => !s)}>
            <span className="profile-name">{adminName || "Admin"}</span>
            <img src={profileSrc} alt="Profile" className="profile-img" />
          </div>

          {open && (
            <div className="profile-dropdown">
              <Link to="/view-profile" className="dropdown-item" onClick={() => setOpen(false)}>
                View Profile
              </Link>

              <div className="dropdown-item logout" onClick={handleLogout}>
                Logout
              </div>
            </div>
          )}
        </div>
         <div className="notification" title="Notifications">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1827/1827392.png"
            alt="notifications"
            className="bell-icon"
          />
          <span className="notif-count">3</span>
        </div>
      </div>
    </header>
  );
}
