
import { useState } from "react";

import {
    Globe,
    Link,
    ShieldCheck,
    AlertCircle,
    CheckCircle,
    XCircle,
    LoaderCircle,
    RefreshCw,
    LockKeyhole,
    Eye,
    EyeOff,
    KeyRound,
    Server,
    FileText
} from "lucide-react";

import dataSourceService from "../services/dataSourceService";

const RestApiConnectionForm = ({ onClose, onSuccess }) => {

    const [formData, setFormData] = useState({
        name: "",
        apiEndpoint: "",
        description: "",
        apiAuthType: "NONE",
        apiAuthKey: "",
        apiAuthValue: ""
    });

    const [loading, setLoading] = useState(false);
    const [testing, setTesting] = useState(false);
    const [showSecret, setShowSecret] = useState(false);

    const [error, setError] = useState("");
    const [savedSourceId, setSavedSourceId] = useState(null);
    const [connectionResult, setConnectionResult] = useState(null);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));

        setError("");
        setConnectionResult(null);
    };

    const handleAuthTypeChange = (event) => {
        setFormData((previous) => ({
            ...previous,
            apiAuthType: event.target.value,
            apiAuthKey: "",
            apiAuthValue: ""
        }));

        setShowSecret(false);
        setError("");
        setConnectionResult(null);
    };

    // Save REST API connection
    const handleSaveConnection = async (event) => {

        event.preventDefault();

        setError("");
        setConnectionResult(null);

        if (!formData.name.trim() || !formData.apiEndpoint.trim()) {
            setError("Please complete all required fields.");
            return;
        }

        if (
            formData.apiAuthType === "API_KEY" &&
            (
                !formData.apiAuthKey.trim() ||
                !formData.apiAuthValue.trim()
            )
        ) {
            setError("Please enter both API key header name and value.");
            return;
        }

        if (
            formData.apiAuthType === "BEARER_TOKEN" &&
            !formData.apiAuthValue.trim()
        ) {
            setError("Please enter your bearer token.");
            return;
        }

        let parsedUrl;

        try {
            parsedUrl = new URL(formData.apiEndpoint.trim());

            if (
                parsedUrl.protocol !== "https:" ||
                !parsedUrl.hostname ||
                parsedUrl.username ||
                parsedUrl.password ||
                parsedUrl.hash
            ) {
                throw new Error("Invalid URL");
            }

        } catch {
            setError("Please enter a valid HTTPS API endpoint URL.");
            return;
        }

        setLoading(true);

        try {

            const requestData = {
                name: formData.name.trim(),
                type: "REST_API",
                description: formData.description.trim(),
                apiEndpoint: parsedUrl.toString(),
                apiAuthType: formData.apiAuthType
            };

            if (formData.apiAuthType === "API_KEY") {
                requestData.apiAuthKey = formData.apiAuthKey.trim();
                requestData.apiAuthValue = formData.apiAuthValue;
            }

            if (formData.apiAuthType === "BEARER_TOKEN") {
                requestData.apiAuthValue = formData.apiAuthValue;
            }

            const response =
                await dataSourceService.createDataSource(requestData);

            if (!response?.id) {
                throw new Error(
                    "Data source was saved but its ID was not returned."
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
                "Unable to save REST API connection."
            );

        } finally {
            setLoading(false);
        }
    };

    // Test saved REST API connection
    const handleTestConnection = async () => {

        if (!savedSourceId) {
            setError("Please save the API connection before testing.");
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
                "Unable to test REST API connection."
            );

        } finally {
            setTesting(false);
        }
    };

    return (
        <form
            className="redesigned-database-form redesigned-rest-form"
            onSubmit={handleSaveConnection}
        >

            {/* Header */}
            <div className="database-form-info">

                <div className="database-form-info-icon">
                    <Globe size={23} />
                </div>

                <div>
                    <h3>REST API Connection</h3>
                    <p>
                        Connect and monitor data from an external REST API.
                    </p>
                </div>

            </div>

            {/* Progress */}
            <div className="database-form-progress">

                <div className="database-progress-step active">
                    <span>1</span>
                    <p>Configuration</p>
                </div>

                <div className={`database-progress-line ${
                    savedSourceId ? "completed" : ""
                }`} />

                <div className={`database-progress-step ${
                    savedSourceId ? "active" : ""
                }`}>
                    <span>2</span>
                    <p>Connection Test</p>
                </div>

            </div>

            {!savedSourceId && (
                <>

                    {/* Basic Information */}
                    <div className="database-form-section-title">
                        <FileText size={18} />
                        Basic Information
                    </div>

                    <div className="form-group">
                        <label>Connection Name *</label>

                        <input
                            type="text"
                            name="name"
                            placeholder="e.g. Customer Management API"
                            value={formData.name}
                            onChange={handleChange}
                            maxLength={150}
                            required
                            disabled={loading}
                        />
                    </div>

                    <div className="form-group">
                        <label>Description</label>

                        <textarea
                            name="description"
                            placeholder="Describe the purpose of this API connection..."
                            value={formData.description}
                            onChange={handleChange}
                            rows={3}
                            maxLength={500}
                            disabled={loading}
                        />
                    </div>

                    {/* API Configuration */}
                    <div className="database-form-section-title">
                        <Server size={18} />
                        API Configuration
                    </div>

                    <div className="form-group">
                        <label>API Endpoint URL *</label>

                        <div className="rest-endpoint-input">
                            <Link size={17} />

                            <input
                                type="url"
                                name="apiEndpoint"
                                placeholder="https://api.example.com/v1/users"
                                value={formData.apiEndpoint}
                                onChange={handleChange}
                                required
                                disabled={loading}
                            />
                        </div>

                        <small>
                            Enter the complete HTTPS endpoint of your API.
                        </small>
                    </div>

                    {/* Authentication */}
                    <div className="database-form-section-title">
                        <LockKeyhole size={18} />
                        Authentication Configuration
                    </div>

                    <div className="form-group">
                        <label>Authentication Method *</label>

                        <select
                            name="apiAuthType"
                            value={formData.apiAuthType}
                            onChange={handleAuthTypeChange}
                            disabled={loading}
                        >
                            <option value="NONE">
                                No Authentication
                            </option>

                            <option value="API_KEY">
                                API Key Authentication
                            </option>

                            <option value="BEARER_TOKEN">
                                Bearer Token Authentication
                            </option>
                        </select>

                        <small>
                            Select the authentication method required by your API.
                        </small>
                    </div>

                    {/* API Key */}
                    {formData.apiAuthType === "API_KEY" && (
                        <div className="rest-auth-fields">

                            <div className="form-group">
                                <label>API Key Header Name *</label>

                                <input
                                    type="text"
                                    name="apiAuthKey"
                                    placeholder="e.g. x-api-key"
                                    value={formData.apiAuthKey}
                                    onChange={handleChange}
                                    maxLength={255}
                                    required
                                    disabled={loading}
                                />

                                <small>
                                    The HTTP header name expected by your API.
                                </small>
                            </div>

                            <div className="form-group">
                                <label>API Key Value *</label>

                                <div className="rest-secret-input">
                                    <KeyRound size={17} />

                                    <input
                                        type={showSecret ? "text" : "password"}
                                        name="apiAuthValue"
                                        placeholder="Enter your API key"
                                        value={formData.apiAuthValue}
                                        onChange={handleChange}
                                        autoComplete="new-password"
                                        required
                                        disabled={loading}
                                    />

                                    <button
                                        type="button"
                                        className="rest-secret-toggle"
                                        onClick={() =>
                                            setShowSecret(!showSecret)
                                        }
                                        disabled={loading}
                                        aria-label={
                                            showSecret
                                                ? "Hide API key"
                                                : "Show API key"
                                        }
                                    >
                                        {showSecret
                                            ? <EyeOff size={18} />
                                            : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                        </div>
                    )}

                    {/* Bearer Token */}
                    {formData.apiAuthType === "BEARER_TOKEN" && (
                        <div className="form-group">
                            <label>Bearer Token *</label>

                            <div className="rest-secret-input">
                                <KeyRound size={17} />

                                <input
                                    type={showSecret ? "text" : "password"}
                                    name="apiAuthValue"
                                    placeholder="Enter your bearer token"
                                    value={formData.apiAuthValue}
                                    onChange={handleChange}
                                    autoComplete="new-password"
                                    required
                                    disabled={loading}
                                />

                                <button
                                    type="button"
                                    className="rest-secret-toggle"
                                    onClick={() =>
                                        setShowSecret(!showSecret)
                                    }
                                    disabled={loading}
                                    aria-label={
                                        showSecret
                                            ? "Hide bearer token"
                                            : "Show bearer token"
                                    }
                                >
                                    {showSecret
                                        ? <EyeOff size={18} />
                                        : <Eye size={18} />}
                                </button>
                            </div>

                            <small>
                                DataGuard sends this token in the Authorization header.
                            </small>
                        </div>
                    )}

                </>
            )}

            {/* Saved State */}
            {savedSourceId && (
                <div className="rest-saved-card">

                    <div className="rest-saved-icon">
                        <CheckCircle size={23} />
                    </div>

                    <div>
                        <h4>API Connection Saved</h4>
                        <p>
                            Your API configuration has been saved.
                            Now test the connection to verify accessibility.
                        </p>
                        <small>Source ID: {savedSourceId}</small>
                    </div>

                </div>
            )}

            {/* Error */}
            {error && (
                <div className="form-message form-message-error">
                    <AlertCircle size={19} />
                    <span>{error}</span>
                </div>
            )}

            {/* Connection Result */}
            {connectionResult && (
                <div
                    className={`connection-result ${
                        connectionResult.success
                            ? "connection-result-success"
                            : "connection-result-failed"
                    }`}
                >

                    <div className="connection-result-icon">
                        {connectionResult.success
                            ? <CheckCircle size={30} />
                            : <XCircle size={30} />}
                    </div>

                    <div>
                        <h3>
                            {connectionResult.success
                                ? "Connection Successful"
                                : "Connection Failed"}
                        </h3>

                        <p>{connectionResult.message}</p>
                    </div>

                </div>
            )}

            {/* Security Note */}
            <div className="database-security-note">
                <ShieldCheck size={20} />

                <span>
                    API authentication credentials are encrypted before
                    storage. Secret values are never returned by the API.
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
                            disabled={loading}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="primary-action-button"
                            disabled={loading}
                        >
                            {loading
                                ? <LoaderCircle
                                    size={18}
                                    className="refresh-spinning"
                                />
                                : <Globe size={18} />}

                            {loading ? "Saving..." : "Save Connection"}
                        </button>
                    </>
                ) : connectionResult?.success ? (
                    <button
                        type="button"
                        className="primary-action-button"
                        onClick={onClose}
                    >
                        <CheckCircle size={18} />
                        Done
                    </button>
                ) : (
                    <>
                        <button
                            type="button"
                            className="secondary-button"
                            onClick={onClose}
                            disabled={testing}
                        >
                            Close
                        </button>

                        <button
                            type="button"
                            className="primary-action-button"
                            onClick={handleTestConnection}
                            disabled={testing}
                        >
                            {testing
                                ? <LoaderCircle
                                    size={18}
                                    className="refresh-spinning"
                                />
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

export default RestApiConnectionForm;
