
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const dashboardRoutes = {
    landlord: "/landlord/dashboard",
    tenant: "/tenant/dashboard",
    admin: "/admin/dashboard",
};

function RoleBasedRoute({ allowedRoles }) {
    const { user } = useAuth();

    if (!user || !allowedRoles.includes(user.user_role)) {
        const correctDashboard = dashboardRoutes[user?.user_role];

        return (
            <Navigate
                to={correctDashboard || "/login"}
                replace
            />
        );
    }

    return <Outlet />;
}

export default RoleBasedRoute;
