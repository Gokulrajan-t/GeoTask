import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div
      style={{
        width: "220px",
        minHeight: "100vh",
        background: "#2c3e50",
        color: "white",
        padding: "20px",
      }}
    >
      <h2 style={{ textAlign: "center" }}>
        GeoTask
      </h2>

      <hr />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          marginTop: "30px",
        }}
      >
        <Link
          to="/dashboard"
          style={{ textDecoration: "none" }}
        >
          <button
            style={{
              width: "100%",
              padding: "10px",
              cursor: "pointer",
            }}
          >
            🏠 Dashboard
          </button>
        </Link>

        <Link
          to="/create"
          style={{ textDecoration: "none" }}
        >
          <button
            style={{
              width: "100%",
              padding: "10px",
              cursor: "pointer",
            }}
          >
            ➕ Create Reminder
          </button>
        </Link>

        <Link
          to="/profile"
          style={{ textDecoration: "none" }}
        >
          <button
            style={{
              width: "100%",
              padding: "10px",
              cursor: "pointer",
            }}
          >
            👤 Profile
          </button>
        </Link>

        <button
          onClick={logout}
          style={{
            width: "100%",
            padding: "10px",
            cursor: "pointer",
            background: "#e74c3c",
            color: "white",
            border: "none",
          }}
        >
          🚪 Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;