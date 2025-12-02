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
  FaCog,
  FaBell,
} from "react-icons/fa";

import "./Sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Admin Panel</h2>

      <ul>
        <li className="sidebar-item">
          <FaTachometerAlt />
          <Link to="/dashboard">Dashboard</Link>
        </li>

        <li className="sidebar-item">
          <FaUsers />
          <Link to="/users">Customer Management</Link>
        </li>

        <li className="sidebar-item">
          <FaUserTie />
          <Link to="/Seller">Seller Management</Link>
        </li>

        <li className="sidebar-item">
          <FaShoppingCart />
          <Link to="/orders">Order Management</Link>
        </li>

        <li className="sidebar-item">
          <FaTicketAlt />
          <Link to="">Coupon Management</Link>
        </li>

        <li className="sidebar-item">
          <FaCertificate />
          <Link to="">Kalkideals Certified Management</Link>
        </li>

        <li className="sidebar-item">
          <FaAd />
          <Link to="/Advertisement">Advertisement</Link>
        </li>

        <li className="sidebar-item">
          <FaFolderPlus />
          <Link to="/AddCategory">Add Category</Link>
        </li>

        <li className="sidebar-item">
          <FaCog />
          <Link to="/Settings">Settings</Link>
        </li>

        <li className="sidebar-item">
          <FaBell />
          <Link to="/SendNotification">Send Notification</Link>
        </li>
        <li className="sidebar-item">
          <FaBell />
          <Link to="/cupon-code">Cupon Code</Link>
        </li>
      </ul>
    </div>
  );
}
