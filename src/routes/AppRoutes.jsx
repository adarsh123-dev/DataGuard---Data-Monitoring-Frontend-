
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import DataSources from "../pages/DataSources";
import QualityScans from "../pages/QualityScans";
import QualityScanDetails from "../pages/QualityScanDetails";
import DataCleaning from "../pages/DataCleaning";
import AuditLogs from "../pages/AuditLogs";
import EmailNotifications from "../pages/EmailNotifications";
import Settings from "../pages/Settings";

import ProtectedRoute from "./ProtectedRoute";
import DashboardLayout from "../layouts/DashboardLayout";

const AppRoutes = () => {
    return (
        <Routes>

            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}
            <Route
                element={
                    <ProtectedRoute>
                        <DashboardLayout />
                    </ProtectedRoute>
                }
            >
                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/data-sources" element={<DataSources />} />

                <Route path="/quality-scans" element={<QualityScans />} />

                <Route
                    path="/quality-scans/:scanId"
                    element={<QualityScanDetails />}
                />

                <Route path="/data-cleaning" element={<DataCleaning />} />

                <Route path="/audit-logs" element={<AuditLogs />} />

                <Route
                    path="/email-notifications"
                    element={<EmailNotifications />}
                />

                <Route path="/settings" element={<Settings />} />

            </Route>

            {/* Default Route */}
            <Route
                path="/"
                element={<Navigate to="/dashboard" replace />}
            />

            {/* Unknown Routes */}
            <Route
                path="*"
                element={<Navigate to="/dashboard" replace />}
            />

        </Routes>
    );
};

export default AppRoutes;
