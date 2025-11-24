import { useSelector } from "react-redux"
import Loader from "./Loader";
import { Navigate, Outlet } from "react-router-dom";

const AdminRoute = () => {
    const { user, loading } = useSelector(state => state.auth);

    if (loading) return <Loader />
    if (!user) return <Navigate to='/' replace />
    if (user.role !== 'admin') return <Navigate to='/' replace />

    return <Outlet />
}

export default AdminRoute