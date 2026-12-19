
import { useState } from "react";
import {
    Menu,
    Search,
    Bell,
    ChevronDown,
    UserCircle
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Topbar = ({ onMenuClick }) => {
    const { user } = useAuth();
    const [showProfileMenu, setShowProfileMenu] = useState(false);

    const userName = user?.name || "User";
    const userInitial = userName.charAt(0).toUpperCase();

    return (
        <header className="topbar">
            <div className="topbar-left">
                <button
                    className="menu-toggle"
                    onClick={onMenuClick}
                    aria-label="Open navigation"
                >
                    <Menu size={23} />
                </button>

                <div className="topbar-search">
                    <Search size={19} />
                    <input
                        type="search"
                        placeholder="Search your workspace..."
                        aria-label="Search workspace"
                    />
                    <span className="search-shortcut">⌘ K</span>
                </div>
            </div>

            <div className="topbar-right">
                <button
                    className="topbar-icon-button"
                    aria-label="Notifications"
                    title="Notifications"
                >
                    <Bell size={20} />
                    <span className="notification-dot"></span>
                </button>

                <div className="topbar-divider"></div>

                <div className="profile-container">
                    <button
                        className="profile-button"
                        onClick={() => setShowProfileMenu(!showProfileMenu)}
                    >
                        <div className="profile-avatar">{userInitial}</div>

                        <div className="profile-info">
                            <strong>{userName}</strong>
                            <span>Workspace Member</span>
                        </div>

                        <ChevronDown size={17} />
                    </button>

                    {showProfileMenu && (
                        <div className="profile-dropdown">
                            <div className="profile-dropdown-user">
                                <UserCircle size={20} />
                                <span>{user?.email || "Account"}</span>
                            </div>
                            <button
                                onClick={() => setShowProfileMenu(false)}
                            >
                                Close menu
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Topbar;
