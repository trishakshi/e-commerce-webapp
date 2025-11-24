import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const PublicRoute = () => {
  const { user, loading } = useSelector(state => state.auth);

  if (loading) return null; // or loader

  // If user is logged in → redirect to dashboard/products
  if (user) return <Navigate to="/products" replace />;

  return <Outlet />;
};

export default PublicRoute;
