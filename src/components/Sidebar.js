import React from "react";
import { Link } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUsers,
  FaUserTie,
  FaShoppingCart,
  FaTicketAlt,
  FaCertificate,
  FaAd,
  FaFolderPlus,
  FaBell,
} from "react-icons/fa";

export default function Sidebar({ collapsed = false, setCollapsed, mobileOpen, setMobileOpen }) {
  // click handler: if mobile, close drawer after navigation
  const onNavClick = () => {
    if (window.innerWidth <= 768 && setMobileOpen) setMobileOpen(false);
  };

  // Sidebar CSS classes:
  // - 'collapsed' for desktop icon-only
  // - 'mobile-open' when drawer open on mobile
  const cls = `sidebar ${collapsed ? "collapsed" : ""} ${mobileOpen ? "mobile-open" : ""}`;

  return (
    <aside className={cls}>
      {/* Collapse control — hidden on very small screens (handled in CSS) */}
      <div className="sidebar-top">
        {!collapsed && <h2 className="sidebar-title">Admin Panel</h2>}
        {/* Desktop collapse toggle */}
        <button
          className="collapse-toggle"
          onClick={() => {
            // if mobile viewport, toggle mobile drawer instead
            if (window.innerWidth <= 768) {
              setMobileOpen && setMobileOpen(!mobileOpen);
            } else {
              setCollapsed && setCollapsed(!collapsed);
            }
          }}
          aria-label="Toggle sidebar"
        >
          ☰
        </button>
      </div>

      <ul>
        <li className="sidebar-item" onClick={onNavClick}>
          <FaTachometerAlt />
          {!collapsed && <Link to="/dashboard">Dashboard</Link>}
        </li>

        <li className="sidebar-item" onClick={onNavClick}>
          <FaUsers />
          {!collapsed && <Link to="/users">Customer Management</Link>}
        </li>

        <li className="sidebar-item" onClick={onNavClick}>
          <FaUserTie />
          {!collapsed && <Link to="/Seller">Seller Management</Link>}
        </li>

        <li className="sidebar-item" onClick={onNavClick}>
          <FaShoppingCart />
          {!collapsed && <Link to="/orders">Order Management</Link>}
        </li>

        <li className="sidebar-item" onClick={onNavClick}>
          <FaTicketAlt />
          {!collapsed && <Link to="/cupon-code">Cupon Management</Link>}
        </li>

        <li className="sidebar-item" onClick={onNavClick}>
          <FaCertificate />
          {!collapsed && <Link to="/kalki-certified">Kalkideals Certified Management</Link>}
        </li>

        <li className="sidebar-item" onClick={onNavClick}>
          <FaAd />
          {!collapsed && <Link to="/Advertisement">Advertisement</Link>}
        </li>

        <li className="sidebar-item" onClick={onNavClick}>
          <FaFolderPlus />
          {!collapsed && <Link to="/AddCategory">Add Category</Link>}
        </li>

        <li className="sidebar-item" onClick={onNavClick}>
          <FaBell />
          {!collapsed && <Link to="/SendNotification">Send Notification</Link>}
        </li>
      </ul>
    </aside>
  );
}
