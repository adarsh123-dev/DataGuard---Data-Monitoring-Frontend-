
import { useEffect, useState } from "react";
import {
    Mail,
    Bell,
    ShieldCheck,
    Send,
    Save,
    LoaderCircle,
    CheckCircle,
    AlertCircle,
    ScanSearch,
    Database,
    AlertTriangle,
    Settings2
} from "lucide-react";

import {
    getNotificationPreferences,
    updateNotificationPreferences,
    sendTestEmail
} from "../services/notificationService";

function EmailNotifications() {
    const [preferences, setPreferences] = useState({
        notificationEmail: "",
        notificationsEnabled: true,
        scanCompleted: true,
        issuesDetected: true,
        cleaningCompleted: true,
        jobFailed: true
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [sending, setSending] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        loadPreferences();
    }, []);

    const loadPreferences = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getNotificationPreferences();

            setPreferences({
                notificationEmail: data.notificationEmail || "",
                notificationsEnabled: data.notificationsEnabled,
                scanCompleted: data.scanCompleted,
                issuesDetected: data.issuesDetected,
                cleaningCompleted: data.cleaningCompleted,
                jobFailed: data.jobFailed
            });
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load notification preferences."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (field, value) => {
        setPreferences(prev => ({
            ...prev,
            [field]: value
        }));

        setMessage("");
        setError("");
    };

    const handleSave = async () => {
        try {
            setSaving(true);
            setMessage("");
            setError("");

            const payload = {
                ...preferences,
                notificationEmail: preferences.notificationEmail.trim()
            };

            const data = await updateNotificationPreferences(payload);

            setPreferences({
                notificationEmail: data.notificationEmail || "",
                notificationsEnabled: data.notificationsEnabled,
                scanCompleted: data.scanCompleted,
                issuesDetected: data.issuesDetected,
                cleaningCompleted: data.cleaningCompleted,
                jobFailed: data.jobFailed
            });

            setMessage("Your notification preferences have been saved successfully.");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save notification preferences."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleTestEmail = async () => {
        try {
            setSending(true);
            setMessage("");
            setError("");

            const response = await sendTestEmail();

            setMessage(
                response.message || "Test email sent successfully."
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to send test email."
            );
        } finally {
            setSending(false);
        }
    };

    const notificationOptions = [
        {
            key: "scanCompleted",
            title: "Quality Scan Completed",
            description: "Get an email when a data quality scan finishes.",
            icon: ScanSearch
        },
        {
            key: "issuesDetected",
            title: "Quality Issues Detected",
            description: "Receive alerts when issues are found in your data.",
            icon: AlertTriangle
        },
        {
            key: "cleaningCompleted",
            title: "Data Cleaning Completed",
            description: "Get notified when cleaned data is ready.",
            icon: Database
        },
        {
            key: "jobFailed",
            title: "Background Job Failed",
            description: "Receive an alert whenever a background job fails.",
            icon: AlertCircle
        }
    ];

    if (loading) {
        return (
            <div className="email-notifications-page">
                <div className="email-loading">
                    <LoaderCircle className="spin" size={30} />
                    <p>Loading email preferences...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="email-notifications-page">

            {/* Page Header */}
            <div className="email-page-header">
                <div className="email-heading-content">
                    <div className="email-heading-icon">
                        <Mail size={25} />
                    </div>

                    <div>
                        <h1>Email Notifications</h1>
                        <p>
                            Manage how and when DataGuard sends email updates.
                        </p>
                    </div>
                </div>

                <button
                    className="email-save-button"
                    onClick={handleSave}
                    disabled={saving}
                >
                    {saving
                        ? <LoaderCircle size={17} className="spin" />
                        : <Save size={17} />
                    }
                    {saving ? "Saving..." : "Save Changes"}
                </button>
            </div>

            {/* Feedback */}
            {message && (
                <div className="email-message email-success" role="status">
                    <CheckCircle size={19} />
                    <span>{message}</span>
                </div>
            )}

            {error && (
                <div className="email-message email-error" role="alert">
                    <AlertCircle size={19} />
                    <span>{error}</span>
                </div>
            )}

            {/* General Settings */}
            <section className="email-settings-card">
                <div className="email-card-heading">
                    <div className="email-card-icon">
                        <Settings2 size={21} />
                    </div>

                    <div>
                        <h2>General Settings</h2>
                        <p>Configure your email delivery preferences.</p>
                    </div>
                </div>

                <div className="email-master-setting">
                    <div className="email-option-info">
                        <h3>Enable Email Notifications</h3>
                        <p>
                            Control all automated email notifications from DataGuard.
                        </p>
                    </div>

                    <label className="email-toggle">
                        <input
                            type="checkbox"
                            checked={preferences.notificationsEnabled}
                            onChange={e =>
                                handleChange("notificationsEnabled", e.target.checked)
                            }
                        />
                        <span className="email-toggle-slider"></span>
                    </label>
                </div>

                <div className="email-address-field">
                    <label htmlFor="notificationEmail">
                        <Mail size={16} />
                        Notification Email Address
                    </label>

                    <input
                        id="notificationEmail"
                        type="email"
                        maxLength={254}
                        placeholder="Enter your notification email"
                        value={preferences.notificationEmail}
                        onChange={e =>
                            handleChange("notificationEmail", e.target.value)
                        }
                    />

                    <small>
                        Notifications are sent to this address. Leave it blank
                        to use your registered account email.
                    </small>
                </div>
            </section>

            {/* Notification Events */}
            <section className="email-settings-card">
                <div className="email-card-heading">
                    <div className="email-card-icon">
                        <Bell size={21} />
                    </div>

                    <div>
                        <h2>Notification Events</h2>
                        <p>Select the events for which you want email alerts.</p>
                    </div>
                </div>

                <div className="email-options-list">
                    {notificationOptions.map(option => {
                        const Icon = option.icon;

                        return (
                            <div
                                className={`email-option-row ${
                                    !preferences.notificationsEnabled
                                        ? "email-option-disabled"
                                        : ""
                                }`}
                                key={option.key}
                            >
                                <div className="email-option-icon">
                                    <Icon size={21} />
                                </div>

                                <div className="email-option-info">
                                    <h3>{option.title}</h3>
                                    <p>{option.description}</p>
                                </div>

                                <label className="email-toggle">
                                    <input
                                        type="checkbox"
                                        checked={preferences[option.key]}
                                        disabled={!preferences.notificationsEnabled}
                                        onChange={e =>
                                            handleChange(option.key, e.target.checked)
                                        }
                                    />
                                    <span className="email-toggle-slider"></span>
                                </label>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Test Email */}
            <section className="email-test-card">
                <div className="email-test-content">
                    <div className="email-test-icon">
                        <ShieldCheck size={26} />
                    </div>

                    <div>
                        <h2>Test Email Configuration</h2>
                        <p>
                            Verify that your DataGuard email delivery system
                            is working by sending a test email to your configured
                            notification recipient.
                        </p>
                    </div>
                </div>

                <button
                    className="email-test-button"
                    onClick={handleTestEmail}
                    disabled={sending}
                >
                    {sending
                        ? <LoaderCircle size={17} className="spin" />
                        : <Send size={17} />
                    }
                    {sending ? "Sending..." : "Send Test Email"}
                </button>
            </section>

        </div>
    );
}

export default EmailNotifications;
