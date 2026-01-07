import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

function Home() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tokenFromUrl = params.get("token");

    if (tokenFromUrl) {
      localStorage.setItem("token", tokenFromUrl);
      navigate("/home", { replace: true });
    }
  }, [location, navigate]);

  const handleLogout = async () => {
    try {
      // 1. Tell the Auth Server to nuke the MySQL session
      await axios.post(
        "http://localhost:4000/auth/logout",
        {},
        { withCredentials: true }
      );
    } catch (err) {
      console.error("SSO Global Logout failed", err);
    } finally {
      // 2. Clear local storage regardless of whether the server call succeeded
      localStorage.removeItem("token");

      // 3. Bounce to landing
      navigate("/");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome Home client 2 (Authenticated)</h1>
      <div
        style={{ background: "#f4f4f4", padding: "10px", borderRadius: "5px" }}
      >
        <p>
          <strong>Status:</strong> Success!
        </p>
        <p>
          <strong>Your Token:</strong>{" "}
          {localStorage.getItem("token")?.substring(0, 20)}...
        </p>
      </div>
      <br />
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Home;
