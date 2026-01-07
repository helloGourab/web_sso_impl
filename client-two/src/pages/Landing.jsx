import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = () => {
    // Redirect the whole browser window to the Auth Server
    const nextUrl = encodeURIComponent("http://localhost:5173/home");
    window.location.href = `http://localhost:4000/auth/login?next=${nextUrl}`;
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Landing Page</h1>
      {location.state?.message && (
        <p style={{ color: "green" }}>{location.state.message}</p>
      )}

      <button onClick={() => navigate("/auth/register")}>Register</button>
      <button onClick={handleLogin}>Login with SSO</button>
    </div>
  );
};

export default Landing;
