import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import "./BarChart/Users.css";
import { BASE_URL } from "../api/BaseUrl";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${BASE_URL}/api/admin/Customers`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status && Array.isArray(data.customers)) {
          const formatted = data.customers.map((u, i) => ({
            id: u.id,
            name: u.name || "N/A",
            dob: u.dob || "N/A",
            gender: u.gender || (i % 2 === 0 ? "M" : "F"),
            mobile: u.phone || "N/A",
            email: u.email || "N/A",
            address: u.address || "N/A",
            status: u.status === "1" ? "Active" : "Inactive",
          }));
          setUsers(formatted);
        } else {
          setUsers([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch users:", err);
        setLoading(false);
      });
  }, []);

  return (
    <AdminLayout>
      <h2 className="page-title">Customer Management</h2>

      <div className="search-box">
        <input type="text" placeholder="Search customers" />
      </div>

      {loading ? (
        <p>Loading users...</p>
      ) : (
        <table className="users-table">
          <thead>
            <tr>
              <th>Buyer ID</th>
              <th>Buyer Name</th>
              <th>DOB</th>
              <th>Gender</th>
              <th>Mob. No.</th>
              <th>Email</th>
              <th>Address</th>
              <th>Search History</th>
              <th>Return History</th>
              <th>Order History</th>
              <th>Delete Account</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.dob}</td>
                <td>{u.gender}</td>
                <td>{u.mobile}</td>
                <td>{u.email}</td>
                <td>{u.address}</td>
                <td><button className="btn save">Save</button></td>
                <td><button className="btn save">Save</button></td>
                <td><button className="btn save">Save</button></td>
                <td><button className="btn delete">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </AdminLayout>
  );
}
