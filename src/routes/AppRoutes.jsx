
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import DataSources from "../pages/DataSources";

import DashboardLayout from "../layouts/DashboardLayout";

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
            {/* Public Routes */}
            <Route
                path="/login"
                element={
                    user ? <Navigate to="/dashboard" replace /> : <Login />
                }
            />

            <Route
                path="/register"
                element={
                    user ? <Navigate to="/dashboard" replace /> : <Register />
                }
            />

            {/* Protected Dashboard Routes */}
            <Route
                element={
                    <ProtectedRoute>
                        <DashboardLayout />
                    </ProtectedRoute>
                }
            >
                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/data-sources" element={<DataSources />} />
            </Route>

            {/* Default Route */}
            <Route
                path="*"
                element={
                    <Navigate
                        to={user ? "/dashboard" : "/login"}
                        replace
                    />
                }
            />
        </Routes>
    );
};

export default AppRoutes;
