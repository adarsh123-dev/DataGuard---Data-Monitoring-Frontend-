
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import Login from "../pages/Login";
import Register from "../pages/Register";

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div className="page-loading">Loading DataGuard...</div>;
    }

    return user ? children : <Navigate to="/login" replace />;
};

const AppRoutes = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div className="page-loading">Loading DataGuard...</div>;
    }

    return (
        <Routes>
            <Route
                path="/login"
                element={user ? <Navigate to="/dashboard" replace /> : <Login />}
            />

            <Route
                path="/register"
                element={user ? <Navigate to="/dashboard" replace /> : <Register />}
            />

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <div>DataGuard Dashboard Coming Soon</div>
                    </ProtectedRoute>
                }
            />

            <Route
                path="*"
                element={<Navigate to={user ? "/dashboard" : "/login"} replace />}
            />
        </Routes>
    );
};

export default AppRoutes;
