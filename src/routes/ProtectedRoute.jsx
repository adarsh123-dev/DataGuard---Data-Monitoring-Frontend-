
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = ({ children }) => {

    const token = sessionStorage.getItem("accessToken");

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return children ? children : <Outlet />;
};

export default ProtectedRoute;
