import { useEffect, useState } from "react";

import {
    Sparkles,
    Database,
    ClipboardList,
    LoaderCircle,
    Play,
    RefreshCw,
    CheckCircle,
    History
} from "lucide-react";

import dataSourceService from "../services/dataSourceService";
import qualityScanService from "../services/qualityScanService";
import cleaningService from "../services/cleaningService";

import "../App.css";

const DataCleaning = () => {

    const [dataSources, setDataSources] = useState([]);
    const [scans, setScans] = useState([]);
    const [jobs, setJobs] = useState([]);

    const [selectedSource, setSelectedSource] = useState("");
    const [selectedScan, setSelectedScan] = useState("");

    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [latestJob, setLatestJob] = useState(null);

    // Load sources, scans and cleaning history

    const fetchPageData = async () => {

        try {

            setLoading(true);
            setError("");

            const [sourcesData, scansData, jobsData] =
                await Promise.all([
                    dataSourceService.getAllDataSources(),
                    qualityScanService.getAllScans(),
                    cleaningService.getAllCleaningJobs()
                ]);

            setDataSources(
                Array.isArray(sourcesData) ? sourcesData : []
            );

            setScans(
                Array.isArray(scansData) ? scansData : []
            );

            setJobs(
                Array.isArray(jobsData) ? jobsData : []
            );

        } catch (error) {

            console.error(error);

            setError("Unable to load cleaning data.");

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPageData();
    }, []);

    // Filter completed scans for selected source

    const completedScans = scans.filter(
        (scan) =>
            String(scan.dataSourceId) === selectedSource &&
            scan.status === "COMPLETED"
    );

    // Handle source selection

    const handleSourceChange = (event) => {

        setSelectedSource(event.target.value);
        setSelectedScan("");
        setError("");
        setSuccess("");
    };

    // Start cleaning

    const handleStartCleaning = async () => {

        if (!selectedScan) {
            setError("Please select a completed quality scan.");
            return;
        }

        try {

            setProcessing(true);
            setError("");
            setSuccess("");

            const result = await cleaningService.startCleaning(
                selectedScan
            );

            setLatestJob(result);

            setSuccess("Cleaning job started successfully.");

            setJobs((previous) => [
                result,
                ...previous.filter((job) => job.id !== result.id)
            ]);

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.message ||
                "Unable to start cleaning job."
            );

        } finally {

            setProcessing(false);
        }
    };

    // Format date

    const formatDate = (date) => {

        if (!date) return "-";

        return new Date(date).toLocaleString();
    };

    return (

        <div className="data-cleaning-page">

            {/* Page Header */}

            <div className="cleaning-page-header">

                <div className="cleaning-heading-icon">
                    <Sparkles size={26} />
                </div>

                <div>
                    <h1>Data Cleaning</h1>
                    <p>
                        Clean and improve your dataset quality.
                    </p>
                </div>

            </div>

            {/* Error Message */}

            {error && (
                <div className="cleaning-error">
                    {error}
                </div>
            )}

            {/* Success Message */}

            {success && (
                <div className="cleaning-success">
                    <CheckCircle size={20} />
                    {success}
                </div>
            )}

            {/* Loading */}

            {loading ? (

                <div className="cleaning-loading">
                    <LoaderCircle className="spin" size={22} />
                    Loading cleaning data...
                </div>

            ) : (

                <>

                    {/* Cleaning Configuration */}

                    <section className="cleaning-section">

                        <div className="cleaning-section-heading">
                            <Database size={22} />
                            <h2>Cleaning Configuration</h2>
                        </div>

                        <div className="cleaning-form-grid">

                            <div className="cleaning-form-group">

                                <label>Data Source</label>

                                <select
                                    className="cleaning-source-select"
                                    value={selectedSource}
                                    onChange={handleSourceChange}
                                    disabled={processing}
                                >

                                    <option value="">
                                        Select data source
                                    </option>

                                    {dataSources.map((source) => (

                                        <option
                                            key={source.id}
                                            value={source.id}
                                        >
                                            {source.name}
                                        </option>

                                    ))}

                                </select>

                            </div>

                            <div className="cleaning-form-group">

                                <label>Quality Scan</label>

                                <select
                                    className="cleaning-source-select"
                                    value={selectedScan}
                                    onChange={(event) =>
                                        setSelectedScan(event.target.value)
                                    }
                                    disabled={!selectedSource || processing}
                                >

                                    <option value="">
                                        Select completed scan
                                    </option>

                                    {completedScans.map((scan) => (

                                        <option
                                            key={scan.id}
                                            value={scan.id}
                                        >
                                            Scan #{scan.id} — {scan.status}
                                        </option>

                                    ))}

                                </select>

                            </div>

                        </div>

                        {selectedSource && completedScans.length === 0 && (

                            <p>
                                No completed quality scans available
                                for this data source.
                            </p>

                        )}

                        <button
                            className="cleaning-start-button"
                            disabled={!selectedScan || processing}
                            onClick={handleStartCleaning}
                        >

                            {processing ? (
                                <LoaderCircle size={18} className="spin" />
                            ) : (
                                <Play size={18} />
                            )}

                            {processing ? "Processing..." : "Start Cleaning"}

                        </button>

                    </section>

                    {/* Latest Cleaning Result */}

                    {latestJob && (

                        <section className="cleaning-section">

                            <div className="cleaning-section-heading">
                                <ClipboardList size={22} />
                                <h2>Latest Cleaning Result</h2>
                            </div>

                            <div className="cleaning-result-grid">

                                <div className="cleaning-result-card">
                                    <span>Total Records</span>
                                    <strong>
                                        {latestJob.totalRecords ?? 0}
                                    </strong>
                                </div>

                                <div className="cleaning-result-card">
                                    <span>Cleaned Records</span>
                                    <strong>
                                        {latestJob.cleanedRecords ?? 0}
                                    </strong>
                                </div>

                                <div className="cleaning-result-card">
                                    <span>Quarantined Records</span>
                                    <strong>
                                        {latestJob.quarantinedRecords ?? 0}
                                    </strong>
                                </div>

                                <div className="cleaning-result-card">
                                    <span>Failed Records</span>
                                    <strong>
                                        {latestJob.failedRecords ?? 0}
                                    </strong>
                                </div>

                            </div>

                            <p>
                                Status: {latestJob.status}
                            </p>

                        </section>

                    )}

                    {/* Cleaning History */}

                    <section className="cleaning-section">

                        <div className="cleaning-section-heading">
                            <History size={22} />
                            <h2>Cleaning History</h2>
                        </div>

                        <button
                            className="cleaning-refresh-button"
                            onClick={fetchPageData}
                        >
                            <RefreshCw size={16} />
                            Refresh
                        </button>

                        {jobs.length === 0 ? (

                            <div className="cleaning-empty-state">

                                <ClipboardList size={36} />

                                <h3>No cleaning jobs found</h3>

                                <p>
                                    Your cleaning history will appear here.
                                </p>

                            </div>

                        ) : (

                            <div className="cleaning-table-wrapper">

                                <table className="cleaning-history-table">

                                    <thead>
                                        <tr>
                                            <th>Job ID</th>
                                            <th>Scan ID</th>
                                            <th>Status</th>
                                            <th>Total</th>
                                            <th>Cleaned</th>
                                            <th>Quarantined</th>
                                            <th>Failed</th>
                                            <th>Created At</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {jobs.map((job) => (

                                            <tr key={job.id}>

                                                <td>#{job.id}</td>
                                                <td>#{job.qualityScanId}</td>
                                                <td>{job.status}</td>
                                                <td>{job.totalRecords ?? 0}</td>
                                                <td>{job.cleanedRecords ?? 0}</td>
                                                <td>{job.quarantinedRecords ?? 0}</td>
                                                <td>{job.failedRecords ?? 0}</td>
                                                <td>{formatDate(job.createdAt)}</td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        )}

                    </section>

                </>

            )}

        </div>
    );
};

export default DataCleaning;