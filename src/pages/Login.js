import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./BarChart/Login.css";
import { BASE_URL } from "../api/BaseUrl";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // ✅ Redirect if already logged in
  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (token) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${BASE_URL}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (res.status === 401) {
          setError("Invalid credentials — email or password wrong.");
        } else {
          setError(data.message || "Login failed. Try again later.");
        }
        setLoading(false);
        return;
      }

      // ✅ Save token and admin info
      const token = data.token || data.access_token;
      if (!token) {
        setError("Login succeeded but token not returned by API.");
        setLoading(false);
        return;
      }

      localStorage.setItem("access_token", token); // <-- matches PrivateRoute
      localStorage.setItem("admin", JSON.stringify(data.admin));

      // ✅ Redirect to dashboard
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Network error. Please check your connection.");
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {error && <h2 className="error-top-message">{error}</h2>}

      <div className="login-container">
        <div className="login-box">
          <h2>Login</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
            <a href="#">Forget Password</a>
          </form>
        </div>
      </div>
    </div>
  );
}
