import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import axios from "axios";

const ProtectedLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem("token");
  const params = new URLSearchParams(location.search);
  const tokenInUrl = params.get("token");

  // --- 1. HANDLE TOKEN SAVING & REDIRECTS ---
  useEffect(() => {
    if (tokenInUrl) {
      localStorage.setItem("token", tokenInUrl);
      navigate(location.pathname, { replace: true });
    }

    if (!token && !tokenInUrl) {
      const currentPath = window.location.origin + location.pathname;
      const nextUrl = encodeURIComponent(currentPath);
      window.location.href = `http://localhost:4000/auth/login?next=${nextUrl}`;
    }
  }, [token, tokenInUrl, navigate, location.pathname]);

  // --- 2. THE HEARTBEAT (DETECT GLOBAL LOGOUT) ---
  useEffect(() => {
    const checkMasterSession = async () => {
      try {
        // Ping the Auth Server to see if sso.sid is still valid
        await axios.get("http://localhost:4000/auth/status", {
          withCredentials: true,
        });
      } catch (err) {
        // If 401, the session was destroyed on another tab/app
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          // Redirecting to Landing Page or triggering the SSO jump
          navigate("/", { replace: true });
        }
      }
    };

    // Only check if we are currently "logged in" locally
    if (token) {
      checkMasterSession();
    }
  }, [location.pathname, token, navigate]);

  // --- 3. RENDER LOGIC ---
  if (!token && !tokenInUrl) {
    return <div>Redirecting to SSO...</div>;
  }

  return <Outlet />;
};

export default ProtectedLayout;
