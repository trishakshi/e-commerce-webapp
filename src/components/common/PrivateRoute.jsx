import { useSelector } from "react-redux";
import Loader from "./Loader";
import { Navigate, Outlet } from "react-router-dom";
import { useEffect } from "react";
import { toast } from "react-toastify";

const PrivateRoute = () => {
  const { user, loading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    // Show toast ONLY if there is a real error
    if (!user && error) {
      toast.error(error);
    }
  }, [user, error]);

  if (loading) return <Loader />;

  if (!user) return <Navigate to="/" replace />;

  return <Outlet />;
};

export default PrivateRoute;