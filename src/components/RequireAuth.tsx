import { Spinner } from "react-bootstrap";
import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../hooks/useAuth.ts";


function RequireAuth() {
    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return <Spinner animation="border" role="status" />;
    }

    if (!user) {
        return <Navigate to="/login" replace state={{ from: location }} />;
    }

    return <Outlet />;
}

export default RequireAuth;