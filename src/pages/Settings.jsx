
import { useAuth } from "../context/AuthContext";

import {
    User,
    Mail,
    ShieldCheck,
    CheckCircle2,
    XCircle,
    Settings as SettingsIcon,
    LockKeyhole,
    Fingerprint
} from "lucide-react";

const Settings = () => {
    const { user } = useAuth();

    if (!user) {
        return (
            <div className="settings-loading">
                Loading account information...
            </div>
        );
    }

    const isActive = user.enabled;

    return (
        <div className="settings-page">

            {/* Page Header */}
            <div className="settings-page-header">
                <div>
                    <div className="settings-header-title">
                        <SettingsIcon size={23} />
                        <h1>Settings</h1>
                    </div>

                    <p>
                        Manage your profile, account information and security.
                    </p>
                </div>
            </div>

            {/* Main Settings Layout */}
            <div className="settings-layout">

                {/* Left Profile Overview */}
                <section className="settings-profile-panel">

                    <div className="settings-profile-cover">
                        <div className="settings-profile-avatar">
                            {user.name?.charAt(0).toUpperCase()}
                        </div>
                    </div>

                    <div className="settings-profile-main">
                        <h2>{user.name}</h2>
                        <p>{user.email}</p>

                        <span className="settings-role-badge">
                            <ShieldCheck size={14} />
                            {user.role}
                        </span>
                    </div>

                    <div className="settings-profile-divider" />

                    <div className="settings-profile-status">
                        <span className="settings-status-label">
                            Account Status
                        </span>

                        <span className={`settings-status-badge ${isActive ? "active" : "inactive"}`}>
                            {isActive
                                ? <CheckCircle2 size={15} />
                                : <XCircle size={15} />
                            }

                            {isActive ? "Active" : "Disabled"}
                        </span>
                    </div>

                    <div className="settings-profile-note">
                        <ShieldCheck size={17} />
                        <span>
                            Your account information is securely managed
                            by DataGuard.
                        </span>
                    </div>

                </section>

                {/* Right Content */}
                <div className="settings-content">

                    {/* Account Information */}
                    <section className="settings-section">

                        <div className="settings-section-heading">
                            <div className="settings-section-icon">
                                <User size={20} />
                            </div>

                            <div>
                                <h2>Account Information</h2>
                                <p>
                                    Your registered account details.
                                </p>
                            </div>
                        </div>

                        <div className="settings-details-grid">

                            <div className="settings-detail-item">
                                <div className="settings-detail-icon">
                                    <Fingerprint size={19} />
                                </div>

                                <div>
                                    <label>Account ID</label>
                                    <p>#{user.id}</p>
                                </div>
                            </div>

                            <div className="settings-detail-item">
                                <div className="settings-detail-icon">
                                    <User size={19} />
                                </div>

                                <div>
                                    <label>Full Name</label>
                                    <p>{user.name}</p>
                                </div>
                            </div>

                            <div className="settings-detail-item">
                                <div className="settings-detail-icon">
                                    <Mail size={19} />
                                </div>

                                <div>
                                    <label>Email Address</label>
                                    <p>{user.email}</p>
                                </div>
                            </div>

                            <div className="settings-detail-item">
                                <div className="settings-detail-icon">
                                    <ShieldCheck size={19} />
                                </div>

                                <div>
                                    <label>Account Role</label>
                                    <p>{user.role}</p>
                                </div>
                            </div>

                        </div>
                    </section>

                    {/* Security Overview */}
                    <section className="settings-section">

                        <div className="settings-section-heading">
                            <div className="settings-section-icon security">
                                <LockKeyhole size={20} />
                            </div>

                            <div>
                                <h2>Security Overview</h2>
                                <p>
                                    Your account protection information.
                                </p>
                            </div>
                        </div>

                        <div className="settings-security-card">

                            <div className="settings-security-icon">
                                <ShieldCheck size={24} />
                            </div>

                            <div className="settings-security-info">
                                <h3>Account Authentication</h3>
                                <p>
                                    Your account uses DataGuard authentication
                                    to protect access to your workspace.
                                </p>
                            </div>

                            <span className="settings-security-status">
                                Protected
                            </span>

                        </div>

                    </section>

                </div>
            </div>

        </div>
    );
};

export default Settings;
