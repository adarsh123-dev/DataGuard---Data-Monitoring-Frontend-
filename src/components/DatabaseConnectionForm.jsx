
import { useState } from "react";
import {
    Database,
    Eye,
    EyeOff,
    Server,
    ShieldCheck,
    AlertCircle,
    CheckCircle2,
    LoaderCircle,
    XCircle,
    RefreshCw,
    LockKeyhole,
    Check
} from "lucide-react";

import dataSourceService from "../services/dataSourceService";

const DatabaseConnectionForm = ({ onClose, onSuccess }) => {
    const [formData, setFormData] = useState({
        name: "",
        host: "",
        port: "3306",
        databaseName: "",
        username: "",
        password: "",
        description: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [testing, setTesting] = useState(false);
    const [error, setError] = useState("");
    const [savedSourceId, setSavedSourceId] = useState(null);
    const [connectionResult, setConnectionResult] = useState(null);

    const busy = loading || testing;

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));

        setError("");
        setConnectionResult(null);
    };

    const handleSaveConnection = async (event) => {
        event.preventDefault();

        setError("");
        setConnectionResult(null);

        if (
            !formData.name.trim() ||
            !formData.host.trim() ||
            !formData.databaseName.trim() ||
            !formData.username.trim() ||
            !formData.password
        ) {
            setError("Please complete all required fields.");
            return;
        }

        const port = Number(formData.port);

        if (!Number.isInteger(port) || port < 1 || port > 65535) {
            setError("Please enter a valid port between 1 and 65535.");
            return;
        }

        const host = formData.host.trim();

        if (
            host.includes("/") ||
            host.includes("@") ||
            host.includes("://") ||
            /[\s?#]/.test(host)
        ) {
            setError("Please enter a valid database host.");
            return;
        }

        const databaseName = formData.databaseName.trim();

        if (/[/?#]/.test(databaseName)) {
            setError("Please enter a valid database name.");
            return;
        }

        const connectionUrl =
            `jdbc:mysql://${host}:${port}/${encodeURIComponent(databaseName)}`;

        setLoading(true);

        try {
            const response = await dataSourceService.createDataSource({
                name: formData.name.trim(),
                type: "MYSQL",
                description: formData.description.trim(),
                connectionUrl,
                username: formData.username.trim(),
                password: formData.password
            });

            if (!response?.id) {
                throw new Error(
                    "The saved connection did not return a source ID."
                );
            }

            setSavedSourceId(response.id);

            if (onSuccess) {
                await onSuccess();
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to save database connection."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleTestConnection = async () => {
        if (!savedSourceId) {
            setError("Please save the connection before testing.");
            return;
        }

        setError("");
        setConnectionResult(null);
        setTesting(true);

        try {
            const response =
                await dataSourceService.testConnection(savedSourceId);

            setConnectionResult(response);

            if (onSuccess) {
                await onSuccess();
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to test database connection."
            );
        } finally {
            setTesting(false);
        }
    };

    return (
        <form
            className="database-form redesigned-database-form"
            onSubmit={handleSaveConnection}
        >

            {/* Header */}
            <div className="database-form-info redesigned-database-header">
                <div className="database-form-info-icon">
                    <Database size={24} />
                </div>

                <div>
                    <span className="database-form-eyebrow">
                        DATABASE INTEGRATION
                    </span>

                    <h3>Connect MySQL Database</h3>

                    <p>
                        Configure a secure connection to monitor your
                        database quality.
                    </p>
                </div>
            </div>

            {/* Progress */}
            <div className="database-steps">
                <div className={`database-step ${savedSourceId ? "completed" : "active"}`}>
                    <span className="database-step-number">
                        {savedSourceId ? <Check size={14} /> : "01"}
                    </span>
                    <span>Connection details</span>
                </div>

                <div className="database-step-line" />

                <div className={`database-step ${connectionResult?.success ? "completed" : savedSourceId ? "active" : ""}`}>
                    <span className="database-step-number">
                        {connectionResult?.success ? <Check size={14} /> : "02"}
                    </span>
                    <span>Test connection</span>
                </div>
            </div>

            {!savedSourceId && (
                <>
                    {/* Basic information */}
                    <div className="database-section-heading">
                        <div className="database-section-icon">
                            <Database size={17} />
                        </div>

                        <div>
                            <h4>Basic Information</h4>
                            <p>Identify your database connection.</p>
                        </div>
                    </div>

                    <div className="database-form-grid">
                        <div className="form-group full-width">
                            <label htmlFor="mysql-name">
                                Connection Name <span>*</span>
                            </label>

                            <input
                                id="mysql-name"
                                type="text"
                                name="name"
                                placeholder="e.g. Production Database"
                                value={formData.name}
                                onChange={handleChange}
                                maxLength={150}
                                disabled={busy}
                            />
                        </div>

                        <div className="form-group full-width">
                            <label htmlFor="mysql-description">
                                Description
                                <span className="database-optional-label">
                                    (Optional)
                                </span>
                            </label>

                            <textarea
                                id="mysql-description"
                                name="description"
                                placeholder="Describe your database..."
                                value={formData.description}
                                onChange={handleChange}
                                maxLength={500}
                                rows={3}
                                disabled={busy}
                            />
                        </div>
                    </div>

                    {/* Connection details */}
                    <div className="database-section-heading">
                        <div className="database-section-icon">
                            <Server size={17} />
                        </div>

                        <div>
                            <h4>Connection Details</h4>
                            <p>Enter your MySQL server credentials.</p>
                        </div>
                    </div>

                    <div className="database-form-grid">
                        <div className="form-group">
                            <label htmlFor="mysql-host">
                                Host <span>*</span>
                            </label>

                            <input
                                id="mysql-host"
                                type="text"
                                name="host"
                                placeholder="localhost"
                                value={formData.host}
                                onChange={handleChange}
                                disabled={busy}
                                autoComplete="off"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="mysql-port">
                                Port <span>*</span>
                            </label>

                            <input
                                id="mysql-port"
                                type="number"
                                name="port"
                                placeholder="3306"
                                min="1"
                                max="65535"
                                value={formData.port}
                                onChange={handleChange}
                                disabled={busy}
                            />
                        </div>

                        <div className="form-group full-width">
                            <label htmlFor="mysql-database">
                                Database Name <span>*</span>
                            </label>

                            <input
                                id="mysql-database"
                                type="text"
                                name="databaseName"
                                placeholder="Enter database name"
                                value={formData.databaseName}
                                onChange={handleChange}
                                disabled={busy}
                                autoComplete="off"
                            />
                        </div>

                        <div className="form-group full-width">
                            <label htmlFor="mysql-username">
                                Username <span>*</span>
                            </label>

                            <input
                                id="mysql-username"
                                type="text"
                                name="username"
                                placeholder="Enter database username"
                                value={formData.username}
                                onChange={handleChange}
                                disabled={busy}
                                autoComplete="username"
                            />
                        </div>

                        <div className="form-group full-width">
                            <label htmlFor="mysql-password">
                                Password <span>*</span>
                            </label>

                            <div className="password-input-wrapper">
                                <input
                                    id="mysql-password"
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Enter database password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    disabled={busy}
                                    autoComplete="new-password"
                                />

                                <button
                                    type="button"
                                    className="password-toggle-button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={
                                        showPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                    disabled={busy}
                                >
                                    {showPassword
                                        ? <EyeOff size={18} />
                                        : <Eye size={18} />}
                                </button>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* Saved state */}
            {savedSourceId && (
                <div className="database-saved-card">
                    <div className="database-saved-icon">
                        <CheckCircle2 size={24} />
                    </div>

                    <div>
                        <h4>Connection details saved</h4>
                        <p>
                            Your MySQL configuration has been saved.
                            You can now test the connection.
                        </p>
                    </div>
                </div>
            )}

            {/* Error */}
            {error && (
                <div className="form-message form-message-error" role="alert">
                    <AlertCircle size={18} />
                    <span>{error}</span>
                </div>
            )}

            {/* Connection result */}
            {connectionResult && (
                <div className={`connection-result ${
                    connectionResult.success
                        ? "connection-result-success"
                        : "connection-result-failed"
                }`}>
                    <div className="connection-result-icon">
                        {connectionResult.success
                            ? <CheckCircle2 size={28} />
                            : <XCircle size={28} />}
                    </div>

                    <div>
                        <h3>
                            {connectionResult.success
                                ? "Connection Successful"
                                : "Connection Failed"}
                        </h3>

                        <p>
                            {connectionResult.message ||
                                "The connection test has completed."}
                        </p>
                    </div>
                </div>
            )}

            {/* Security note */}
            <div className="database-security-note">
                <LockKeyhole size={18} />

                <span>
                    Database credentials are encrypted by the backend
                    before being stored.
                </span>
            </div>

            {/* Actions */}
            <div className="database-form-actions">

                {!savedSourceId ? (
                    <>
                        <button
                            type="button"
                            className="secondary-button"
                            onClick={onClose}
                            disabled={busy}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="primary-action-button"
                            disabled={busy}
                        >
                            {loading
                                ? <LoaderCircle size={18} className="refresh-spinning" />
                                : <Database size={18} />}

                            {loading ? "Saving..." : "Save Connection"}
                        </button>
                    </>
                ) : connectionResult?.success ? (
                    <button
                        type="button"
                        className="primary-action-button"
                        onClick={onClose}
                    >
                        <CheckCircle2 size={18} />
                        Done
                    </button>
                ) : (
                    <>
                        <button
                            type="button"
                            className="secondary-button"
                            onClick={onClose}
                            disabled={busy}
                        >
                            Close
                        </button>

                        <button
                            type="button"
                            className="primary-action-button"
                            onClick={handleTestConnection}
                            disabled={busy}
                        >
                            {testing
                                ? <LoaderCircle size={18} className="refresh-spinning" />
                                : connectionResult
                                    ? <RefreshCw size={18} />
                                    : <ShieldCheck size={18} />}

                            {testing
                                ? "Testing..."
                                : connectionResult
                                    ? "Retry Connection"
                                    : "Test Connection"}
                        </button>
                    </>
                )}

            </div>

        </form>
    );
};

export default DatabaseConnectionForm;
