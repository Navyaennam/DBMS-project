import React, { useState } from "react";
import "./AdminLogin.css";

const AdminLogin = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) return alert(data.message || "Login failed.");

      // ✅ Check if the role is actually admin
      if (data.user.role !== "admin") {
        return alert("Access denied. Not an admin account.");
      }
      //
      // if (data.user.role === "admin") {
        //   alert("✅ Admin login successful!");
        //   window.location.href = "/admin";
        // } else if (data.user.role === "volunteer") {
          //   alert("✅ Volunteer login successful!");
          //   window.location.href = "/volunteer";
          // }
          // localStorage.setItem("token", data.token);
          // localStorage.setItem("role", data.user.role);
      //
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.user.role);
      alert("✅ Admin login successful!");
      window.location.href = "/admin";
    } catch (err) {
      console.error("❌ Admin login failed:", err);
      alert("Something went wrong.");
    }
  };

  return (
    <div className="alp-root">
      <div className="alp-container">
        {/* Left: Form */}
        <div className="alp-form-col">
          <div className="alp-card">
            <h2 className="alp-title">Admin Login</h2>
            <form onSubmit={handleSubmit} className="alp-form" noValidate>
              <label className="alp-label" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                className="alp-input"
                type="email"
                name="email"
                placeholder="admin@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <label className="alp-label" htmlFor="password">
                Password
              </label>
              <div className="password-wrapper">
                <input
                  id="password"
                  className="alp-input"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="alp-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              <button type="submit" className="alp-btn">
                Login
              </button>
            </form>

            <p className="alp-signup-link">
              Need admin access?{" "}
              <a href="/admin-signup">Contact Administrator</a>
            </p>
          </div>
        </div>

        {/* Right: Image */}
        <div className="alp-image-col">
          <img src="admin-login.png" alt="Admin Login" className="alp-image" />
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
