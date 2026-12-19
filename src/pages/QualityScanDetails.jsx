
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    ArrowLeft,
    Activity,
    CheckCircle,
    XCircle,
    AlertTriangle,
    LoaderCircle,
    Search,
    Filter
} from "lucide-react";

import qualityScanService from "../services/qualityScanService";
import "../App.css";

const QualityScanDetails = () => {

    const { scanId } = useParams();
    const navigate = useNavigate();

    const [scan, setScan] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [severity, setSeverity] = useState("ALL");

    const fetchScanDetails = async () => {
        try {
            setLoading(true);
            setError("");

            const response =
                await qualityScanService.getScanById(scanId);

            setScan(response);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load scan details."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchScanDetails();
    }, [scanId]);

    const issues = scan?.issues || [];

    const filteredIssues = issues.filter((issue) => {
        const matchesSearch =
            `${issue.issueType || ""} ${issue.description || ""} ${issue.columnName || ""} ${issue.originalValue || ""}`
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesSeverity =
            severity === "ALL" ||
            issue.severity?.toUpperCase() === severity;

        return matchesSearch && matchesSeverity;
    });

    if (loading) {
        return (
            <div className="quality-details-loading">
                <LoaderCircle className="spin" size={35} />
                <p>Loading scan details...</p>
            </div>
        );
    }

    if (error || !scan) {
        return (
            <div className="quality-details-error">
                <AlertTriangle size={30} />
                <h3>Unable to load scan</h3>
                <p>{error || "Scan not found."}</p>
                <button onClick={() => navigate("/quality-scans")}>
                    Back to Quality Scans
                </button>
            </div>
        );
    }

    const qualityScore = scan.qualityScore ?? 0;

    return (
        <div className="quality-details-page">

            <div className="quality-details-header">
                <div>
                    <button
                        className="back-button"
                        onClick={() => navigate("/quality-scans")}
                    >
                        <ArrowLeft size={17} />
                        Back to Scans
                    </button>

                    <h1>Quality Scan Details</h1>
                    <p>Detailed report for scan #{scan.id}</p>
                </div>

                <span className={`scan-status scan-history-${scan.status?.toLowerCase()}`}>
                    {scan.status}
                </span>
            </div>

            <div className="scan-details-stats">

                <div className="scan-stat-card">
                    <Activity size={23} />
                    <h3>{scan.totalRecords ?? 0}</h3>
                    <p>Total Records</p>
                </div>

                <div className="scan-stat-card">
                    <CheckCircle size={23} />
                    <h3>{scan.validRecords ?? 0}</h3>
                    <p>Valid Records</p>
                </div>

                <div className="scan-stat-card">
                    <XCircle size={23} />
                    <h3>{scan.invalidRecords ?? 0}</h3>
                    <p>Invalid Records</p>
                </div>

                <div className="scan-stat-card">
                    <AlertTriangle size={23} />
                    <h3>{scan.totalIssues ?? 0}</h3>
                    <p>Total Issues</p>
                </div>

            </div>

            <div className="quality-score-card">
                <div>
                    <h2>Data Quality Score</h2>
                    <p>Overall data quality based on valid records</p>
                </div>

                <div className="quality-score-value">
                    {qualityScore.toFixed(2)}%
                </div>

                <div className="quality-progress">
                    <div
                        className="quality-progress-fill"
                        style={{
                            width: `${Math.min(100, Math.max(0, qualityScore))}%`
                        }}
                    />
                </div>
            </div>

            <div className="scan-information-card">
                <h2>Scan Information</h2>

                <div className="scan-information-grid">
                    <div>
                        <span>Scan ID</span>
                        <strong>#{scan.id}</strong>
                    </div>

                    <div>
                        <span>Data Source ID</span>
                        <strong>{scan.dataSourceId}</strong>
                    </div>

                    <div>
                        <span>Started At</span>
                        <strong>
                            {scan.startedAt
                                ? new Date(scan.startedAt).toLocaleString()
                                : "N/A"}
                        </strong>
                    </div>

                    <div>
                        <span>Completed At</span>
                        <strong>
                            {scan.completedAt
                                ? new Date(scan.completedAt).toLocaleString()
                                : "N/A"}
                        </strong>
                    </div>

                    <div>
                        <span>Created At</span>
                        <strong>
                            {scan.createdAt
                                ? new Date(scan.createdAt).toLocaleString()
                                : "N/A"}
                        </strong>
                    </div>
                </div>
            </div>

            <div className="scan-issues-section">

                <div className="scan-issues-header">
                    <div>
                        <h2>Detected Quality Issues</h2>
                        <p>{filteredIssues.length} issues found</p>
                    </div>

                    <div className="scan-issue-filters">
                        <div className="scan-search-box">
                            <Search size={17} />
                            <input
                                type="text"
                                placeholder="Search issues..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <div className="scan-severity-filter">
                            <Filter size={16} />
                            <select
                                value={severity}
                                onChange={(e) => setSeverity(e.target.value)}
                            >
                                <option value="ALL">All Severity</option>
                                <option value="HIGH">High</option>
                                <option value="MEDIUM">Medium</option>
                                <option value="LOW">Low</option>
                            </select>
                        </div>
                    </div>
                </div>

                {filteredIssues.length === 0 ? (
                    <div className="empty-issues">
                        <CheckCircle size={35} />
                        <h3>No issues found</h3>
                        <p>No quality issues match your search.</p>
                    </div>
                ) : (
                    <div className="scan-issues-table-wrapper">
                        <table className="scan-issues-table">
                            <thead>
                                <tr>
                                    <th>Issue Type</th>
                                    <th>Description</th>
                                    <th>Row</th>
                                    <th>Column</th>
                                    <th>Original Value</th>
                                    <th>Severity</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredIssues.map((issue) => (
                                    <tr key={issue.id}>
                                        <td>{issue.issueType}</td>
                                        <td>{issue.description}</td>
                                        <td>{issue.rowNumber ?? "N/A"}</td>
                                        <td>{issue.columnName || "N/A"}</td>
                                        <td>{issue.originalValue || "N/A"}</td>
                                        <td>
                                            <span className={`severity-badge severity-${issue.severity?.toLowerCase() || "default"}`}>
                                                {issue.severity || "N/A"}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

            </div>

        </div>
    );
};

export default QualityScanDetails;
