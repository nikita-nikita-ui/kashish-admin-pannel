import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import "./BarChart/Sellers.css";
import { BASE_URL } from "../api/BaseUrl";

export default function Sellers() {
const [sellers, setSellers] = useState([]);
const [loading, setLoading] = useState(true);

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

return ( <AdminLayout> <h2 className="page-title">Seller Management</h2>

  <div className="search-box">
    <input type="text" placeholder="Search sellers" />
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
        {sellers.map((s) => (
          <tr key={s.id}>
            <td>{s.id}</td>
            <td>{s.name}</td>
            <td>{s.type}</td>
            <td>{s.gender}</td>
            <td>{s.mobile}</td>
            <td>{s.email}</td>
            <td>{s.address}</td>
            <td>{s.status}</td>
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
