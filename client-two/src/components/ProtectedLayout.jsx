import { Navigate, Outlet, useLocation } from "react-router-dom";

const ProtectedLayout = () => {
  const token = localStorage.getItem("token");
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const tokenInUrl = params.get("token");

  // If there's no token in storage AND no token in the URL, kick them out
  if (!token && !tokenInUrl) {
    return <Navigate to="/" replace />;
  }

  return (
    <div>
      {/* You can add a shared Navbar here later */}
      <Outlet /> 
    </div>
  );
};

export default ProtectedLayout;