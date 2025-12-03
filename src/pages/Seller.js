import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import "./BarChart/Sellers.css";
import { BASE_URL } from "../api/BaseUrl";

export default function Sellers() {
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(`${BASE_URL}/api/admin/Sellers`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status && data.sellers) {
          const formatted = data.sellers.map((s) => ({
            id: s.id,
            name: s.name || "N/A",
            type: s.business_type || "N/A",
            gender: s.gender || "N/A",
            mobile: s.phone || "N/A",
            email: s.email || "N/A",
            address: s.address || "N/A",
            status: s.status === "1" ? "Active" : "Inactive",
          }));
          setSellers(formatted);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("error :", err);
        setLoading(false);
      });
  }, []);

  // 🔍 FILTER SEARCH
  const filteredSellers = sellers.filter((s) => {
    const text = search.toLowerCase();
    return (
      s.name.toLowerCase().includes(text) ||
      s.type.toLowerCase().includes(text) ||
      s.gender.toLowerCase().includes(text) ||
      s.mobile.toLowerCase().includes(text) ||
      s.email.toLowerCase().includes(text) ||
      s.address.toLowerCase().includes(text) ||
      s.status.toLowerCase().includes(text) ||
      s.id.toString().includes(text)
    );
  });

  // ======================================================
  //   BUTTON FUNCTIONALITIES
  // ======================================================

  // 📌 DELETE SELLER
  const deleteSeller = async (id) => {
    if (!window.confirm("Are you sure you want to delete this seller?")) return;

    try {
      const res = await fetch(`${BASE_URL}/api/admin/DeleteSeller/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (data.status) {
        alert("Seller deleted successfully");
        setSellers(sellers.filter((s) => s.id !== id));
      } else {
        alert("Failed to delete seller");
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete seller");
    }
  };

  // 📌 LISTED PRODUCTS
  const viewListedProducts = (id) => {
    alert(`Fetching listed products for Seller ID: ${id}`);
    // Example:
    // fetch(`${BASE_URL}/api/admin/seller/products/${id}`)
  };

  // 📌 ORDER MANAGEMENT
  const viewOrderManagement = (id) => {
    alert(`Fetching order management for Seller ID: ${id}`);
    // Example:
    // fetch(`${BASE_URL}/api/admin/seller/orders/${id}`)
  };

  // 📌 PENDING REQUESTS
  const viewPendingRequests = (id) => {
    alert(`Fetching pending requests for Seller ID: ${id}`);
    // Example:
    // fetch(`${BASE_URL}/api/admin/seller/pending/${id}`)
  };

  return (
    <AdminLayout>
      <h2 className="page-title">Seller Management</h2>

      {/* 🔍 SEARCH BOX */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search sellers"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <p>Loading sellers...</p>
      ) : (
        <table className="sellers-table">
          <thead>
            <tr>
              <th>Seller ID</th>
              <th>Seller Name</th>
              <th>Type of Business</th>
              <th>Gender</th>
              <th>Mob. No.</th>
              <th>Email</th>
              <th>Address</th>
              <th>Status</th>
              <th>Listed Products</th>
              <th>Order Management</th>
              <th>Pending</th>
              <th>Delete Account</th>
            </tr>
          </thead>

          <tbody>
            {filteredSellers.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.type}</td>
                <td>{s.gender}</td>
                <td>{s.mobile}</td>
                <td>{s.email}</td>
                <td>{s.address}</td>
                <td>{s.status}</td>

                {/* Listed Products */}
                <td>
                  <button
                    className="btn save"
                    onClick={() => viewListedProducts(s.id)}
                  >
                    View
                  </button>
                </td>

                {/* Order Management */}
                <td>
                  <button
                    className="btn save"
                    onClick={() => viewOrderManagement(s.id)}
                  >
                    View
                  </button>
                </td>

                {/* Pending */}
                <td>
                  <button
                    className="btn save"
                    onClick={() => viewPendingRequests(s.id)}
                  >
                    View
                  </button>
                </td>

                {/* Delete */}
                <td>
                  <button
                    className="btn delete"
                    onClick={() => deleteSeller(s.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </AdminLayout>
  );
}
