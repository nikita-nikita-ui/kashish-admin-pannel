import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  PieChart,
  Pie,
} from "recharts";
import Costumers from "../components/Costumers";
import AdminLayout from "../layouts/AdminLayout";
import axios from "axios";

// Dummy bar data (unchanged)
const barData = [
  { name: "Jan", orders: 400 },
  { name: "Feb", orders: 300 },
  { name: "Mar", orders: 500 },
  { name: "Apr", orders: 200 },
  { name: "May", orders: 700 },
];

const Dashboard = () => {
  const [totalBuyers, setTotalBuyers] = useState(0);
  const [totalSellers, setTotalSellers] = useState(0);

  const token = localStorage.getItem("access_token");
  const baseURL = "https://kalkideals.com";

  useEffect(() => {
    fetchBuyers();
    fetchSellers();
  }, []);

  // ---------------------- BUYERS API ----------------------
  const fetchBuyers = async () => {
    try {
      const res = await axios.get(
        `https://kalkideals.com/api/admin/Customers`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTotalBuyers(res.data?.customers?.length || 0);
    } catch (error) {
      console.error("Buyers API Error:", error);
    }
  };

  // ---------------------- SELLERS API ----------------------
  const fetchSellers = async () => {
    try {
      const res = await axios.get(
        `${baseURL}/api/admin/Sellers`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTotalSellers(res.data?.sellers?.length || 0);
    } catch (error) {
      console.error("Sellers API Error:", error);
    }
  };

  return (
    <AdminLayout>
      {/* Top Cards */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "20px",
          justifyContent: "space-around",
        }}
      >
        <Costumers title={"Total Buyers"} qty={totalBuyers} />
        <Costumers title={"Total Sellers"} qty={totalSellers} />
        <Costumers title={"Pending Orders"} qty={1192} />
        <Costumers title={"Total Orders"} qty={5692} />
      </div>

      {/* PieCharts */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <PieChart width={400} height={300}>
          <Pie
            data={[
              { name: "Active Buyers", value: totalBuyers },
              { name: "Inactive Buyers", value: 100 - totalBuyers },
            ]}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            fill="#004AAD"
            label
          />
          <Tooltip />
        </PieChart>

        <PieChart width={400} height={300}>
          <Pie
            data={[
              { name: "Active Sellers", value: totalSellers },
              { name: "Inactive Sellers", value: 100 - totalSellers },
            ]}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            fill="#82ca9d"
            label
          />
          <Tooltip />
        </PieChart>
      </div>

      {/* Bar Charts */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <BarChart width={400} height={300} data={barData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
          <Bar dataKey="orders" fill="#8884d8" barSize={30} />
        </BarChart>

        <BarChart width={400} height={300} data={barData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
          <Bar dataKey="orders" fill="#82ca9d" barSize={30} />
        </BarChart>
      </div>

      {/* Table */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",
        }}
      >
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>City</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Orders</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Pincode</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Price</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>Gujarat</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>562</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>326518</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>445559</td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>Maharashtra</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>600</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>326519</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>245203</td>
          </tr>
        </tbody>
      </table>
    </AdminLayout>
  );
};

export default Dashboard;
