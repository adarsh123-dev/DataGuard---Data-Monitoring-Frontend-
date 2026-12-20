
import { useEffect, useState } from "react";
import {
    getAuditLogs,
    getAuditLogCount,
    searchAuditLogs,
} from "../services/auditLogService";

const AuditLogs = () => {
    const [logs, setLogs] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [page, setPage] = useState(0);
    const [size] = useState(10);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [totalPages, setTotalPages] = useState(0);

    useEffect(() => {
        const fetchLogs = async () => {
            try {
                setLoading(true);
                setError("");

                const response = search.trim()
                    ? await searchAuditLogs(search.trim(), page, size)
                    : await getAuditLogs(page, size);

                setLogs(response.content || []);
                setTotalPages(response.totalPages || 0);
            } catch (err) {
                setLogs([]);
                setError(
                    err.response?.data?.message ||
                    "Unable to load audit logs. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchLogs();
    }, [page, search, size]);

    useEffect(() => {
        const fetchCount = async () => {
            try {
                const count = await getAuditLogCount();
                setTotalCount(count);
            } catch (err) {
                console.error("Unable to load audit log count:", err);
            }
        };

        fetchCount();
    }, []);

    const handleSearch = (value) => {
        setSearch(value);
        setPage(0);
    };

    const formatDate = (date) => {
        if (!date) return "-";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) return "-";

        return parsedDate.toLocaleString();
    };

    const getActionClass = (action) => {
        if (!action) return "audit-action-default";

        const normalized = action.toUpperCase();

        if (normalized.includes("COMPLETED") || normalized.includes("SUCCESS")) {
            return "audit-action-success";
        }

        if (normalized.includes("FAILED") || normalized.includes("ERROR")) {
            return "audit-action-danger";
        }

        if (normalized.includes("STARTED")) {
            return "audit-action-info";
        }

        return "audit-action-default";
    };

    return (
        <div className="audit-logs-page">

            {/* Page Header */}
            <div className="audit-page-header">
                <div className="audit-header-content">
                    <h1>Audit Logs</h1>
                    <p>
                        Monitor and track all activities performed
                        in your DataGuard workspace.
                    </p>
                </div>
            </div>

            {/* Statistics */}
            <div className="audit-stats-grid">

                <div className="audit-stat-card">
                    <div className="audit-stat-info">
                        <span>Total Activities</span>
                        <h2>{totalCount}</h2>
                        <p>All recorded activities</p>
                    </div>
                    <div className="audit-stat-icon audit-icon-blue">
                        <span>↗</span>
                    </div>
                </div>

                <div className="audit-stat-card">
                    <div className="audit-stat-info">
                        <span>Activities Loaded</span>
                        <h2>{logs.length}</h2>
                        <p>Activities on this page</p>
                    </div>
                    <div className="audit-stat-icon audit-icon-green">
                        <span>✓</span>
                    </div>
                </div>

                <div className="audit-stat-card">
                    <div className="audit-stat-info">
                        <span>Total Pages</span>
                        <h2>{totalPages}</h2>
                        <p>Available result pages</p>
                    </div>
                    <div className="audit-stat-icon audit-icon-purple">
                        <span>▤</span>
                    </div>
                </div>

            </div>

            {/* Audit Logs Content */}
            <div className="audit-content-card">

                <div className="audit-content-header">
                    <div>
                        <h2>Activity History</h2>
                        <p>Review recent actions and system events.</p>
                    </div>

                    <div className="audit-search-box">
                        <span>⌕</span>
                        <input
                            type="text"
                            placeholder="Search by action..."
                            value={search}
                            onChange={(e) => handleSearch(e.target.value)}
                        />

                        {search && (
                            <button
                                type="button"
                                className="audit-clear-search"
                                onClick={() => handleSearch("")}
                                aria-label="Clear search"
                            >
                                ×
                            </button>
                        )}
                    </div>
                </div>

                {/* Table */}
                <div className="audit-table-container">

                    {loading ? (
                        <div className="audit-state-message">
                            <div className="audit-loader"></div>
                            <p>Loading audit activities...</p>
                        </div>
                    ) : error ? (
                        <div className="audit-state-message audit-error">
                            <h3>Unable to load activities</h3>
                            <p>{error}</p>
                        </div>
                    ) : logs.length === 0 ? (
                        <div className="audit-state-message">
                            <h3>No audit activities found</h3>
                            <p>
                                {search
                                    ? "Try searching with a different action."
                                    : "Activities will appear here when actions are recorded."}
                            </p>
                        </div>
                    ) : (
                        <table className="audit-table">
                            <thead>
                                <tr>
                                    <th>Action</th>
                                    <th>Description</th>
                                    <th>Entity</th>
                                    <th>IP Address</th>
                                    <th>Date & Time</th>
                                </tr>
                            </thead>

                            <tbody>
                                {logs.map((log) => (
                                    <tr key={log.id}>
                                        <td>
                                            <span
                                                className={`audit-action-badge ${getActionClass(log.action)}`}
                                            >
                                                {log.action || "UNKNOWN"}
                                            </span>
                                        </td>

                                        <td>
                                            <div
                                                className="audit-description"
                                                title={log.description || ""}
                                            >
                                                {log.description || "-"}
                                            </div>
                                        </td>

                                        <td>
                                            <span className="audit-entity">
                                                {log.entityType || "-"}
                                                {log.entityId
                                                    ? ` #${log.entityId}`
                                                    : ""}
                                            </span>
                                        </td>

                                        <td>
                                            <span className="audit-ip">
                                                {log.ipAddress || "-"}
                                            </span>
                                        </td>

                                        <td>
                                            <span className="audit-date">
                                                {formatDate(log.createdAt)}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}

                </div>

                {/* Pagination */}
                <div className="audit-pagination">

                    <div className="audit-pagination-info">
                        Showing {logs.length} activities
                        {totalCount > 0 && ` of ${totalCount}`}
                    </div>

                    <div className="audit-pagination-controls">
                        <button
                            type="button"
                            disabled={page === 0 || loading}
                            onClick={() => setPage((prev) => prev - 1)}
                        >
                            Previous
                        </button>

                        <span>
                            Page {totalPages === 0 ? 0 : page + 1} of {totalPages}
                        </span>

                        <button
                            type="button"
                            disabled={page + 1 >= totalPages || loading}
                            onClick={() => setPage((prev) => prev + 1)}
                        >
                            Next
                        </button>
                    </div>

                </div>

            </div>

        </div>
    );
};

export default AuditLogs;
