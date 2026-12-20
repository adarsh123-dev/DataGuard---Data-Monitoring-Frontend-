
import { NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    Database,
    ScanSearch,
    Brush,
    History,
    Mail,
    Settings,
    ShieldCheck,
    LogOut,
    X
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const Sidebar = ({ isOpen, closeSidebar }) => {

    const { logout } = useAuth();
    const navigate = useNavigate();

    const menuItems = [
        { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
        { name: "Data Sources", path: "/data-sources", icon: Database },
        { name: "Quality Scans", path: "/quality-scans", icon: ScanSearch },
        { name: "Data Cleaning", path: "/data-cleaning", icon: Brush },
        { name: "Audit Logs", path: "/audit-logs", icon: History },
        {
            name: "Email Notifications",
            path: "/email-notifications",
            icon: Mail
        },
        { name: "Settings", path: "/settings", icon: Settings }
    ];

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <>
            {isOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={closeSidebar}
                />
            )}

            <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>

                <div className="sidebar-header">
                    <div className="sidebar-brand">
                        <div className="sidebar-logo">
                            <ShieldCheck size={23} />
                        </div>
                        <span>DataGuard</span>
                    </div>

                    <button
                        className="sidebar-close"
                        onClick={closeSidebar}
                        aria-label="Close sidebar"
                    >
                        <X size={21} />
                    </button>
                </div>

                <div className="sidebar-workspace">
                    <span className="workspace-label">WORKSPACE</span>
                    <span className="workspace-name">My Workspace</span>
                </div>

                <nav className="sidebar-nav">
                    <span className="nav-section-label">MAIN MENU</span>

                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === "/dashboard"}
                                className={({ isActive }) =>
                                    `sidebar-link ${isActive ? "active" : ""}`
                                }
                                onClick={closeSidebar}
                            >
                                <Icon size={19} />
                                <span>{item.name}</span>
                            </NavLink>
                        );
                    })}
                </nav>

                <div className="sidebar-bottom">

                    <div className="sidebar-security">
                        <ShieldCheck size={20} />
                        <div>
                            <strong>Data Protected</strong>
                            <span>Your workspace is secure</span>
                        </div>
                    </div>

                    <button
                        className="sidebar-logout"
                        onClick={handleLogout}
                    >
                        <LogOut size={19} />
                        <span>Sign Out</span>
                    </button>

                </div>

            </aside>
        </>
    );
};

export default Sidebar;
