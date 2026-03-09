import { Navigate, Outlet } from "react-router-dom";
import { getAuthUser } from "../utils/auth";

export default function ProtectedRoute() {
    const user = getAuthUser();

    // If no user, redirect to login
    if (!user) {
        return <Navigate to="/signin" replace />;
    }

    // If logged in, render the route
    return <Outlet />;
}
