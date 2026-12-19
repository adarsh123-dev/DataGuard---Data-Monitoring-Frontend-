
import { useCallback, useEffect, useMemo, useState } from "react";

import {
    Plus,
    Search,
    Database,
    FileSpreadsheet,
    Cloud,
    RefreshCw,
    Trash2,
    X,
    Activity,
    CheckCircle2,
    AlertCircle,
    Clock,
    Filter
} from "lucide-react";

import AddDataSourceModal from "../components/AddDataSourceModal";
import FileUploadForm from "../components/FileUploadForm";
import DatabaseConnectionForm from "../components/DatabaseConnectionForm";
import RestApiConnectionForm from "../components/RestApiConnectionForm";

import dataSourceService from "../services/dataSourceService";

const DataSources = () => {

    const [searchTerm, setSearchTerm] = useState("");
    const [typeFilter, setTypeFilter] = useState("ALL");
    const [statusFilter, setStatusFilter] = useState("ALL");

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedType, setSelectedType] = useState("");

    const [dataSources, setDataSources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    // Fetch data sources
    const fetchDataSources = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const response = await dataSourceService.getAllDataSources();

            setDataSources(
                Array.isArray(response) ? response : []
            );

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load data sources. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchDataSources();
    }, [fetchDataSources]);

    // Summary statistics
    const statistics = useMemo(() => ({
        total: dataSources.length,

        active: dataSources.filter(
            source => source.status?.toUpperCase() === "ACTIVE"
        ).length,

        failed: dataSources.filter(
            source => source.status?.toUpperCase() === "FAILED"
        ).length,

        pending: dataSources.filter(
            source => source.status?.toUpperCase() === "PENDING"
        ).length
    }), [dataSources]);

    // Search and filter
    const filteredSources = useMemo(() => {
        return dataSources.filter(source => {

            const matchesSearch =
                source.name?.toLowerCase().includes(
                    searchTerm.toLowerCase()
                ) ||
                source.type?.toLowerCase().includes(
                    searchTerm.toLowerCase()
                );

            const matchesType =
                typeFilter === "ALL" ||
                source.type === typeFilter;

            const matchesStatus =
                statusFilter === "ALL" ||
                source.status?.toUpperCase() === statusFilter;

            return matchesSearch && matchesType && matchesStatus;
        });
    }, [dataSources, searchTerm, typeFilter, statusFilter]);

    // Select source type
    const handleSourceSelect = (type) => {
        setSelectedType(type);
        setIsModalOpen(false);
    };

    const closeSourceForm = () => {
        setSelectedType("");
    };

    // Upload success
    const handleUploadSuccess = async () => {
        closeSourceForm();
        await fetchDataSources();
    };

    // Connection success
    const handleConnectionSuccess = async () => {
        await fetchDataSources();
    };

    // Delete source
    const handleDelete = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this data source?"
        );

        if (!confirmed) return;

        setDeletingId(id);
        setError("");

        try {
            await dataSourceService.deleteDataSource(id);
            await fetchDataSources();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete this data source."
            );
        } finally {
            setDeletingId(null);
        }
    };

    // Source icon
    const getSourceIcon = (type) => {
        switch (type) {
            case "CSV":
            case "EXCEL":
                return FileSpreadsheet;

            case "REST_API":
                return Cloud;

            default:
                return Database;
        }
    };

    // Status style
    const getStatusClass = (status) => {
        return status?.toLowerCase() || "unknown";
    };

    // Format date
    const formatDate = (date) => {
        if (!date) return "—";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "—";
        }

        return parsedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    const isFileUpload =
        selectedType === "CSV" || selectedType === "EXCEL";

    const isDatabase = selectedType === "MYSQL";
    const isRestApi = selectedType === "REST_API";

    return (
        <div className="data-sources-page">

            {/* Page Header */}
            <div className="page-heading">
                <div>
                    <span className="page-eyebrow">
                        DATA MANAGEMENT
                    </span>

                    <h1>Data Sources</h1>

                    <p>
                        Connect, organize and monitor all your data
                        sources from one central workspace.
                    </p>
                </div>

                <button
                    className="primary-action-button"
                    onClick={() => setIsModalOpen(true)}
                >
                    <Plus size={19} />
                    Add Data Source
                </button>
            </div>

            {/* Statistics */}
            <div className="source-stats-grid">

                <div className="source-stat-card">
                    <div className="source-stat-icon total">
                        <Database size={22} />
                    </div>

                    <div>
                        <span>Total Sources</span>
                        <h2>{statistics.total}</h2>
                    </div>
                </div>

                <div className="source-stat-card">
                    <div className="source-stat-icon active">
                        <CheckCircle2 size={22} />
                    </div>

                    <div>
                        <span>Active Sources</span>
                        <h2>{statistics.active}</h2>
                    </div>
                </div>

                <div className="source-stat-card">
                    <div className="source-stat-icon failed">
                        <AlertCircle size={22} />
                    </div>

                    <div>
                        <span>Failed Sources</span>
                        <h2>{statistics.failed}</h2>
                    </div>
                </div>

                <div className="source-stat-card">
                    <div className="source-stat-icon pending">
                        <Clock size={22} />
                    </div>

                    <div>
                        <span>Pending Sources</span>
                        <h2>{statistics.pending}</h2>
                    </div>
                </div>

            </div>

            {/* Main Content */}
            <div className="sources-content">

                {/* Section Header */}
                <div className="sources-section-header">
                    <div>
                        <h2>Connected Sources</h2>
                        <p>
                            View and manage your connected datasets.
                        </p>
                    </div>

                    <button
                        className="source-refresh-button"
                        onClick={fetchDataSources}
                        disabled={loading}
                    >
                        <RefreshCw
                            size={17}
                            className={
                                loading ? "refresh-spinning" : ""
                            }
                        />
                        Refresh
                    </button>
                </div>

                {/* Search and Filters */}
                <div className="source-filters">

                    <div className="source-search">
                        <Search size={18} />

                        <input
                            type="text"
                            placeholder="Search by source name or type..."
                            value={searchTerm}
                            onChange={(e) =>
                                setSearchTerm(e.target.value)
                            }
                        />
                    </div>

                    <div className="source-filter-select">
                        <Filter size={17} />

                        <select
                            value={typeFilter}
                            onChange={(e) =>
                                setTypeFilter(e.target.value)
                            }
                        >
                            <option value="ALL">All Types</option>
                            <option value="CSV">CSV</option>
                            <option value="EXCEL">Excel</option>
                            <option value="MYSQL">MySQL</option>
                            <option value="REST_API">REST API</option>
                        </select>
                    </div>

                    <div className="source-filter-select">
                        <Activity size={17} />

                        <select
                            value={statusFilter}
                            onChange={(e) =>
                                setStatusFilter(e.target.value)
                            }
                        >
                            <option value="ALL">All Status</option>
                            <option value="ACTIVE">Active</option>
                            <option value="FAILED">Failed</option>
                            <option value="PENDING">Pending</option>
                        </select>
                    </div>

                </div>

                {/* Error */}
                {error && (
                    <div className="data-source-error">
                        <span>{error}</span>

                        <button onClick={fetchDataSources}>
                            Try Again
                        </button>
                    </div>
                )}

                {/* Loading */}
                {loading ? (

                    <div className="sources-loading">
                        <RefreshCw
                            size={28}
                            className="refresh-spinning"
                        />

                        <p>Loading your data sources...</p>
                    </div>

                ) : filteredSources.length > 0 ? (

                    /* Data Sources Table */
                    <div className="sources-table-wrapper">

                        <table className="sources-table">

                            <thead>
                                <tr>
                                    <th>DATA SOURCE</th>
                                    <th>TYPE</th>
                                    <th>STATUS</th>
                                    <th>CREATED ON</th>
                                    <th>DESCRIPTION</th>
                                    <th>ACTIONS</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredSources.map((source) => {

                                    const SourceIcon =
                                        getSourceIcon(source.type);

                                    return (
                                        <tr key={source.id}>

                                            <td>
                                                <div className="source-name-cell">

                                                    <div className="source-table-icon">
                                                        <SourceIcon size={20} />
                                                    </div>

                                                    <div>
                                                        <strong>
                                                            {source.name}
                                                        </strong>

                                                        <span>
                                                            ID: {source.id}
                                                        </span>
                                                    </div>

                                                </div>
                                            </td>

                                            <td>
                                                <span className="source-type-badge">
                                                    {source.type?.replaceAll(
                                                        "_",
                                                        " "
                                                    )}
                                                </span>
                                            </td>

                                            <td>
                                                <span
                                                    className={`source-status ${getStatusClass(source.status)}`}
                                                >
                                                    <span className="status-dot" />
                                                    {source.status || "UNKNOWN"}
                                                </span>
                                            </td>

                                            <td>
                                                <span className="source-date">
                                                    {formatDate(source.createdAt)}
                                                </span>
                                            </td>

                                            <td>
                                                <span className="source-description-cell">
                                                    {source.description || "—"}
                                                </span>
                                            </td>

                                            <td>
                                                <button
                                                    className="source-delete-button"
                                                    onClick={() =>
                                                        handleDelete(source.id)
                                                    }
                                                    disabled={
                                                        deletingId === source.id
                                                    }
                                                    title="Delete source"
                                                    aria-label={`Delete ${source.name}`}
                                                >
                                                    {deletingId === source.id
                                                        ? <RefreshCw
                                                            size={17}
                                                            className="refresh-spinning"
                                                        />
                                                        : <Trash2 size={17} />
                                                    }
                                                </button>
                                            </td>

                                        </tr>
                                    );
                                })}
                            </tbody>

                        </table>
                    </div>

                ) : (

                    /* Empty State */
                    <div className="empty-sources">

                        <div className="empty-source-icon">
                            <Database size={36} />
                        </div>

                        <h2>
                            {searchTerm ||
                            typeFilter !== "ALL" ||
                            statusFilter !== "ALL"
                                ? "No matching data sources"
                                : "No data sources connected"}
                        </h2>

                        <p>
                            Connect your first data source to start
                            monitoring and improving your data quality.
                        </p>

                        {!searchTerm &&
                         typeFilter === "ALL" &&
                         statusFilter === "ALL" && (

                            <button
                                className="primary-action-button"
                                onClick={() => setIsModalOpen(true)}
                            >
                                <Plus size={18} />
                                Connect Data Source
                            </button>

                        )}

                    </div>

                )}

                {/* Table Footer */}
                {!loading && filteredSources.length > 0 && (
                    <div className="sources-table-footer">
                        Showing {filteredSources.length} of{" "}
                        {dataSources.length} data sources
                    </div>
                )}

            </div>

            {/* Source Selection Modal */}
            <AddDataSourceModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSelect={handleSourceSelect}
            />

            {/* Connection Forms */}
            {(isFileUpload || isDatabase || isRestApi) && (

                <div
                    className="modal-overlay"
                    onClick={closeSourceForm}
                >
                    <div
                        className="add-source-modal upload-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="modal-header">
                            <div>
                                <span className="modal-eyebrow">
                                    DATA CONNECTION
                                </span>

                                <h2>
                                    {selectedType === "CSV"
                                        ? "Upload CSV File"
                                        : selectedType === "EXCEL"
                                            ? "Upload Excel File"
                                            : isDatabase
                                                ? "Connect MySQL Database"
                                                : "Connect REST API"}
                                </h2>

                                <p>
                                    {isDatabase
                                        ? "Configure your MySQL database connection."
                                        : isRestApi
                                            ? "Configure your external REST API endpoint."
                                            : "Select a file to import your data."}
                                </p>
                            </div>

                            <button
                                className="modal-close-button"
                                onClick={closeSourceForm}
                                aria-label="Close form"
                            >
                                <X size={21} />
                            </button>
                        </div>

                        {isFileUpload ? (
                            <FileUploadForm
                                onClose={closeSourceForm}
                                onSuccess={handleUploadSuccess}
                            />
                        ) : isDatabase ? (
                            <DatabaseConnectionForm
                                onClose={closeSourceForm}
                                onSuccess={handleConnectionSuccess}
                            />
                        ) : (
                            <RestApiConnectionForm
                                onClose={closeSourceForm}
                                onSuccess={handleConnectionSuccess}
                            />
                        )}

                    </div>
                </div>

            )}

        </div>
    );
};

export default DataSources;
