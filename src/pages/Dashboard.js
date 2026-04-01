import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid,
  PieChart, Pie, Cell, ResponsiveContainer
} from "recharts";
import { Loader2 } from "lucide-react"; // Import spinner icon
import Costumers from "../components/Costumers";
import AdminLayout from "../layouts/AdminLayout";
import { getSellers, getCustomers } from "../api/dashboardApi";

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
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Parallel execution for better speed
      const [buyersRes, sellersRes] = await Promise.all([
        getCustomers(),
        getSellers()
      ]);

      setTotalBuyers(buyersRes.data?.customers?.length || 0);
      setTotalSellers(sellersRes.data?.sellers?.length || 0);
    } catch (error) {
      console.error("Dashboard initialization failed:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div style={styles.spinnerContainer}>
          <Loader2 className="animate-spin" size={50} color="#004AAD" />
          <p style={{ marginTop: "15px", color: "#666", fontWeight: "500" }}>
            Synchronizing Dashboard...
          </p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      {/* Top Cards Section */}
      <div style={styles.topCards}>
        <Costumers title="Total Buyers" qty={totalBuyers} />
        <Costumers title="Total Sellers" qty={totalSellers} />
        <Costumers title="Pending Orders" qty={1192} />
        <Costumers title="Total Orders" qty={5692} />
      </div>

      {/* Charts Grid */}
      <div style={styles.chartGrid}>
        {/* Buyer Distribution */}
        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>Buyer Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart title="Active vs Inactive Buyers">
              <Pie
                data={[
                  { name: "Active Buyers", value: totalBuyers },
                  { name: "Inactive", value: Math.max(0, 100 - totalBuyers) },
                ]}
                dataKey="value" cx="50%" cy="50%" outerRadius={80} label
              >
                <Cell fill="#004AAD" />
                <Cell fill="#E5E7EB" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Seller Distribution */}
        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>Seller Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart title="Active vs Inactive Sellers">
              <Pie
                data={[
                  { name: "Active Sellers", value: totalSellers },
                  { name: "Inactive", value: Math.max(0, 100 - totalSellers) },
                ]}
                dataKey="value" cx="50%" cy="50%" outerRadius={80} label
              >
                <Cell fill="#82ca9d" />
                <Cell fill="#E5E7EB" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Performance Bar Charts */}
        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>Buyer Order Volume</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="orders" fill="#8884d8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>Seller Revenue Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="orders" fill="#82ca9d" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* City Performance Table */}
      <div style={styles.tableWrapper}>
        <table style={styles.table} title="Regional Performance Table">
          <thead>
            <tr style={styles.tableHeaderRow}>
              <th style={styles.th}>City</th>
              <th style={styles.th}>Orders</th>
              <th style={styles.th}>Pincode</th>
              <th style={styles.th}>Price</th>
            </tr>
          </thead>
          <tbody>
            <tr style={styles.tr}>
              <td style={styles.td}>Gujarat</td>
              <td style={styles.td}>562</td>
              <td style={styles.td}>326518</td>
              <td style={styles.td}>445559</td>
            </tr>
            <tr style={styles.tr}>
              <td style={styles.td}>Maharashtra</td>
              <td style={styles.td}>600</td>
              <td style={styles.td}>326519</td>
              <td style={styles.td}>245203</td>
            </tr>
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

// CSS-in-JS Styles
const styles = {
  spinnerContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "70vh",
  },
  topCards: {
    display: "flex",
    gap: "20px",
    marginBottom: "30px",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },
  chartGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
    gap: "25px",
    marginBottom: "30px",
  },
  chartCard: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },
  chartTitle: {
    fontSize: "14px",
    fontWeight: "bold",
    color: "#4B5563",
    marginBottom: "15px",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
  tableWrapper: {
    background: "#fff",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    marginTop: "20px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  tableHeaderRow: {
    background: "#F9FAFB",
    borderBottom: "1px solid #E5E7EB",
  },
  th: {
    padding: "15px",
    textAlign: "left",
    fontSize: "13px",
    color: "#374151",
    fontWeight: "600",
  },
  td: {
    padding: "15px",
    fontSize: "14px",
    color: "#4B5563",
    borderBottom: "1px solid #F3F4F6",
  },
  tr: {
    transition: "background 0.2s",
    "&:hover": { background: "#FDFDFD" },
  },
};

export default Dashboard;