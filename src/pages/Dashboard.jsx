
import { useEffect, useState } from "react";
import {
    Database,
    ScanSearch,
    FileCheck,
    AlertTriangle,
    ArrowUpRight,
    Activity,
    CheckCircle2,
    RefreshCw
} from "lucide-react";

import dashboardService from "../services/dashboardService";

const Dashboard = () => {
    const [statistics, setStatistics] = useState({
        totalDataSources: 0,
        totalScans: 0,
        totalRecords: 0,
        totalValidRecords: 0,
        totalInvalidRecords: 0,
        totalIssues: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchStatistics = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await dashboardService.getStatistics();

            setStatistics(data);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load dashboard statistics."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStatistics();
    }, []);

    const statCards = [
        {
            title: "Total Data Sources",
            value: statistics.totalDataSources,
            description: "Connected data sources",
            icon: Database,
            color: "blue"
        },
        {
            title: "Total Quality Scans",
            value: statistics.totalScans,
            description: "Quality scans performed",
            icon: ScanSearch,
            color: "purple"
        },
        {
            title: "Total Records",
            value: statistics.totalRecords,
            description: "Records processed",
            icon: FileCheck,
            color: "green"
        },
        {
            title: "Quality Issues",
            value: statistics.totalIssues,
            description: "Issues detected",
            icon: AlertTriangle,
            color: "orange"
        }
    ];

    const formatNumber = (value) => {
        return Number(value || 0).toLocaleString("en-IN");
    };

    const validRecords = Number(statistics.totalValidRecords || 0);
    const invalidRecords = Number(statistics.totalInvalidRecords || 0);
    const totalRecords = Number(statistics.totalRecords || 0);

    const validPercentage = totalRecords > 0
        ? (validRecords / totalRecords) * 100
        : 0;

    return (
        <div className="dashboard-home">

            {/* Dashboard Heading */}
            <div className="dashboard-heading">
                <div>
                    <span className="dashboard-eyebrow">OVERVIEW</span>
                    <h1>Dashboard</h1>
                    <p>
                        Monitor your data quality and workspace activity.
                    </p>
                </div>

                <button
                    className="dashboard-refresh-button"
                    onClick={fetchStatistics}
                    disabled={loading}
                >
                    <RefreshCw
                        size={17}
                        className={loading ? "refresh-spinning" : ""}
                    />
                    {loading ? "Refreshing..." : "Refresh"}
                </button>
            </div>

            {/* API Error */}
            {error && (
                <div className="dashboard-error">
                    <AlertTriangle size={18} />
                    <span>{error}</span>
                    <button onClick={fetchStatistics}>
                        Try Again
                    </button>
                </div>
            )}

            {/* Statistics Cards */}
            <div className="statistics-grid">
                {statCards.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div className="stat-card" key={item.title}>
                            <div className="stat-card-top">
                                <div className={`stat-icon ${item.color}`}>
                                    <Icon size={21} />
                                </div>

                                <ArrowUpRight
                                    size={18}
                                    className="stat-arrow"
                                />
                            </div>

                            <div className="stat-value">
                                {loading ? "..." : formatNumber(item.value)}
                            </div>

                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </div>
                    );
                })}
            </div>

            {/* Dashboard Panels */}
            <div className="dashboard-panels">

                {/* Data Quality Overview */}
                <section className="dashboard-panel quality-panel">
                    <div className="panel-heading">
                        <div>
                            <h2>Data Quality Overview</h2>
                            <p>Monitor the health of your data.</p>
                        </div>

                        <Activity size={20} />
                    </div>

                    {loading ? (
                        <div className="quality-empty">
                            <p>Loading quality statistics...</p>
                        </div>
                    ) : (
                        <>
                            <div className="quality-summary">
                                <div className="quality-percentage">
                                    <span>Valid Records</span>
                                    <strong>
                                        {validPercentage.toFixed(1)}%
                                    </strong>
                                </div>

                                <div className="quality-progress">
                                    <div
                                        className="quality-progress-fill"
                                        style={{
                                            width: `${validPercentage}%`
                                        }}
                                    />
                                </div>

                                <div className="quality-records">
                                    <div>
                                        <span className="quality-dot valid-dot" />
                                        <span>Valid Records</span>
                                        <strong>
                                            {formatNumber(validRecords)}
                                        </strong>
                                    </div>

                                    <div>
                                        <span className="quality-dot invalid-dot" />
                                        <span>Invalid Records</span>
                                        <strong>
                                            {formatNumber(invalidRecords)}
                                        </strong>
                                    </div>
                                </div>
                            </div>

                            {totalRecords === 0 && (
                                <div className="quality-empty">
                                    <div className="quality-empty-icon">
                                        <CheckCircle2 size={32} />
                                    </div>
                                    <h3>No quality data yet</h3>
                                    <p>
                                        Connect a data source and run your
                                        first quality scan to see your
                                        data quality metrics here.
                                    </p>
                                </div>
                            )}
                        </>
                    )}
                </section>

                {/* Recent Activity */}
                <section className="dashboard-panel activity-panel">
                    <div className="panel-heading">
                        <div>
                            <h2>Recent Activity</h2>
                            <p>Your latest workspace activities.</p>
                        </div>

                        <Activity size={20} />
                    </div>

                    <div className="activity-empty">
                        <div className="activity-empty-icon">
                            <Activity size={27} />
                        </div>

                        <h3>No recent activity</h3>

                        <p>
                            Your data source and quality scan activities
                            will appear here.
                        </p>
                    </div>
                </section>

            </div>

            {/* Footer */}
            <div className="dashboard-footer">
                <span>DataGuard Data Quality Platform</span>
                <span>Workspace Overview</span>
            </div>

        </div>
    );
};

export default Dashboard;
