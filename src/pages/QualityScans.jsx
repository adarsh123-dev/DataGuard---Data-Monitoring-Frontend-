
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Activity,
    Search,
    Plus,
    RefreshCw,
    CheckCircle,
    XCircle,
    Clock,
    AlertTriangle,
    Eye,
    LoaderCircle,
    ClipboardCheck
} from "lucide-react";

import qualityScanService from "../services/qualityScanService";
import dataSourceService from "../services/dataSourceService";

import "../App.css";

const QualityScans = () => {

    const navigate = useNavigate();

    const [scans, setScans] = useState([]);
    const [dataSources, setDataSources] = useState([]);

    const [loading, setLoading] = useState(true);
    const [creating, setCreating] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [selectedDataSource, setSelectedDataSource] = useState("");

    useEffect(() => {
        fetchScans();
        fetchDataSources();
    }, []);

    const fetchScans = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await qualityScanService.getAllScans();

            setScans(Array.isArray(response) ? response : []);

        } catch (err) {
            console.error("Fetch scans error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load quality scans."
            );

        } finally {
            setLoading(false);
        }
    };

    const fetchDataSources = async () => {
        try {
            const response = await dataSourceService.getAllDataSources();

            setDataSources(Array.isArray(response) ? response : []);

        } catch (err) {
            console.error("Fetch data sources error:", err);
        }
    };

    const handleCreateScan = async (e) => {
        e.preventDefault();

        if (!selectedDataSource) {
            setError("Please select a data source.");
            return;
        }

        try {
            setCreating(true);
            setError("");
            setSuccess("");

            await qualityScanService.createScan(
                Number(selectedDataSource)
            );

            setSuccess("Quality scan started successfully.");
            setShowCreateModal(false);
            setSelectedDataSource("");

            await fetchScans();

        } catch (err) {
            console.error("Create scan error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to start quality scan."
            );

        } finally {
            setCreating(false);
        }
    };

    const filteredScans = useMemo(() => {

        return scans.filter((scan) => {

            const matchesSearch =
                String(scan.id).includes(search) ||
                String(scan.dataSourceId).includes(search);

            const matchesStatus =
                statusFilter === "ALL" ||
                scan.status?.toUpperCase() === statusFilter;

            return matchesSearch && matchesStatus;
        });

    }, [scans, search, statusFilter]);

    const getStatusClass = (status) => {

        switch (status?.toUpperCase()) {

            case "COMPLETED":
                return "scan-history-completed";

            case "FAILED":
                return "scan-history-failed";

            case "PROCESSING":
            case "IN_PROGRESS":
                return "scan-history-processing";

            default:
                return "scan-history-default";
        }
    };

    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleString();
    };

    const stats = {
        total: scans.length,
        completed: scans.filter(
            scan => scan.status === "COMPLETED"
        ).length,
        failed: scans.filter(
            scan => scan.status === "FAILED"
        ).length,
        processing: scans.filter(
            scan => ["PROCESSING", "IN_PROGRESS"].includes(scan.status)
        ).length
    };

    return (
        <div className="quality-scans-page">

            {/* Header */}
            <div className="quality-scans-header">

                <div>
                    <h1>Quality Scans</h1>
                    <p>
                        Monitor data quality and review your scan history.
                    </p>
                </div>

                <div className="quality-scans-actions">

                    <button
                        className="scan-refresh-button"
                        onClick={fetchScans}
                        disabled={loading}
                    >
                        <RefreshCw size={17} />
                        Refresh
                    </button>

                    <button
                        className="scan-create-button"
                        onClick={() => {
                            setError("");
                            setSuccess("");
                            setShowCreateModal(true);
                        }}
                    >
                        <Plus size={18} />
                        Create New Scan
                    </button>

                </div>

            </div>

            {/* Notifications */}
            {error && (
                <div className="scan-notification scan-error-notification">
                    <AlertTriangle size={18} />
                    {error}
                    <button onClick={() => setError("")}>×</button>
                </div>
            )}

            {success && (
                <div className="scan-notification scan-success-notification">
                    <CheckCircle size={18} />
                    {success}
                    <button onClick={() => setSuccess("")}>×</button>
                </div>
            )}

            {/* Statistics */}
            <div className="scan-history-stats">

                <div className="scan-history-stat-card">
                    <Activity size={23} />
                    <span>Total Scans</span>
                    <h2>{stats.total}</h2>
                </div>

                <div className="scan-history-stat-card">
                    <CheckCircle size={23} />
                    <span>Completed</span>
                    <h2>{stats.completed}</h2>
                </div>

                <div className="scan-history-stat-card">
                    <XCircle size={23} />
                    <span>Failed</span>
                    <h2>{stats.failed}</h2>
                </div>

                <div className="scan-history-stat-card">
                    <Clock size={23} />
                    <span>Processing</span>
                    <h2>{stats.processing}</h2>
                </div>

            </div>

            {/* Scan History */}
            <div className="scan-history-section">

                <div className="scan-history-title">
                    <div>
                        <h2>Scan History</h2>
                        <p>View and manage your previous quality scans.</p>
                    </div>

                    <span>{filteredScans.length} scans</span>
                </div>

                {/* Search and Filter */}
                <div className="scan-history-filters">

                    <div className="scan-history-search">
                        <Search size={18} />

                        <input
                            type="text"
                            placeholder="Search by scan ID or data source ID..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="ALL">All Statuses</option>
                        <option value="COMPLETED">Completed</option>
                        <option value="FAILED">Failed</option>
                        <option value="PROCESSING">Processing</option>
                        <option value="IN_PROGRESS">In Progress</option>
                    </select>

                </div>

                {/* Table */}
                <div className="scan-history-table-wrapper">

                    <table className="scan-history-table">

                        <thead>
                            <tr>
                                <th>Scan ID</th>
                                <th>Data Source</th>
                                <th>Status</th>
                                <th>Total Records</th>
                                <th>Valid Records</th>
                                <th>Invalid Records</th>
                                <th>Total Issues</th>
                                <th>Created At</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {loading ? (

                                <tr>
                                    <td colSpan="9" className="scan-history-empty">
                                        <LoaderCircle className="spin" size={24} />
                                        <p>Loading scan history...</p>
                                    </td>
                                </tr>

                            ) : filteredScans.length === 0 ? (

                                <tr>
                                    <td colSpan="9" className="scan-history-empty">
                                        <ClipboardCheck size={35} />
                                        <p>No quality scans found.</p>
                                    </td>
                                </tr>

                            ) : (

                                filteredScans.map((scan) => (

                                    <tr key={scan.id}>

                                        <td>#{scan.id}</td>

                                        <td>
                                            Source #{scan.dataSourceId}
                                        </td>

                                        <td>
                                            <span className={`scan-history-status ${getStatusClass(scan.status)}`}>
                                                {scan.status}
                                            </span>
                                        </td>

                                        <td>{scan.totalRecords ?? 0}</td>

                                        <td>{scan.validRecords ?? 0}</td>

                                        <td>{scan.invalidRecords ?? 0}</td>

                                        <td>{scan.totalIssues ?? 0}</td>

                                        <td>{formatDate(scan.createdAt)}</td>

                                        <td>
                                            <button
                                                className="scan-view-details-button"
                                                onClick={() =>
                                                    navigate(`/quality-scans/${scan.id}`)
                                                }
                                            >
                                                <Eye size={16} />
                                                Details
                                            </button>
                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

            {/* Create Scan Modal */}
            {showCreateModal && (

                <div className="scan-modal-overlay">

                    <div className="scan-create-modal">

                        <div className="scan-modal-header">
                            <div>
                                <h2>Create Quality Scan</h2>
                                <p>Select a data source to start scanning.</p>
                            </div>

                            <button
                                className="scan-modal-close"
                                onClick={() => setShowCreateModal(false)}
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleCreateScan}>

                            <label>Select Data Source</label>

                            <select
                                value={selectedDataSource}
                                onChange={(e) =>
                                    setSelectedDataSource(e.target.value)
                                }
                                required
                            >
                                <option value="">Choose a data source</option>

                                {dataSources.map((source) => (
                                    <option
                                        key={source.id}
                                        value={source.id}
                                    >
                                        {source.name}
                                    </option>
                                ))}

                            </select>

                            {dataSources.length === 0 && (
                                <p className="scan-no-sources">
                                    No data sources available. Please add a data source first.
                                </p>
                            )}

                            <div className="scan-modal-actions">

                                <button
                                    type="button"
                                    className="scan-cancel-button"
                                    onClick={() => setShowCreateModal(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="scan-submit-button"
                                    disabled={creating || dataSources.length === 0}
                                >
                                    {creating ? (
                                        <>
                                            <LoaderCircle className="spin" size={17} />
                                            Starting...
                                        </>
                                    ) : (
                                        <>
                                            <Activity size={17} />
                                            Start Scan
                                        </>
                                    )}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
};

export default QualityScans;
