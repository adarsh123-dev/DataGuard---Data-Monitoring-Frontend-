
import { useEffect, useState } from "react";

import {
    X,
    Activity,
    Database,
    AlertCircle,
    LoaderCircle,
    Play
} from "lucide-react";

import api from "../api/axiosConfig";
import qualityScanService from "../services/qualityScanService";

const CreateScanModal = ({ onClose, onSuccess }) => {

    const [sources, setSources] = useState([]);
    const [selectedSource, setSelectedSource] = useState("");

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    // Fetch registered data sources
    useEffect(() => {

        const fetchSources = async () => {

            try {

                const response = await api.get("/api/data-sources");

                setSources(response.data);

            } catch (error) {

                setError(
                    error.response?.data?.message ||
                    "Unable to load data sources."
                );

            } finally {

                setLoading(false);

            }
        };

        fetchSources();

    }, []);

    // Start quality scan
    const handleSubmit = async (event) => {

        event.preventDefault();

        if (!selectedSource) {
            setError("Please select a data source.");
            return;
        }

        try {

            setSubmitting(true);
            setError("");

            await qualityScanService.createScan(
                Number(selectedSource)
            );

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to start the quality scan."
            );

            return;

        } finally {

            setSubmitting(false);

        }

        onSuccess();
        onClose();
    };

    return (

        <div className="scan-modal-overlay">

            <div className="scan-modal">

                {/* Modal Header */}
                <div className="scan-modal-header">

                    <div className="scan-modal-title">

                        <div className="scan-modal-icon">
                            <Activity size={23} />
                        </div>

                        <div>
                            <h2>Create Quality Scan</h2>
                            <p>Choose a data source to analyze.</p>
                        </div>

                    </div>

                    <button
                        type="button"
                        className="scan-modal-close"
                        onClick={onClose}
                        disabled={submitting}
                    >
                        <X size={20} />
                    </button>

                </div>

                {/* Modal Form */}
                <form onSubmit={handleSubmit}>

                    <div className="scan-modal-body">

                        {error && (

                            <div className="scan-modal-error">
                                <AlertCircle size={18} />
                                <span>{error}</span>
                            </div>

                        )}

                        <label htmlFor="scan-source">
                            Select Data Source
                        </label>

                        {loading ? (

                            <div className="scan-source-loading">
                                <LoaderCircle
                                    size={18}
                                    className="refresh-spinning"
                                />
                                Loading data sources...
                            </div>

                        ) : (

                            <div className="scan-source-select">

                                <Database size={18} />

                                <select
                                    id="scan-source"
                                    value={selectedSource}
                                    onChange={(event) =>
                                        setSelectedSource(event.target.value)
                                    }
                                    disabled={submitting}
                                    required
                                >

                                    <option value="">
                                        Choose a data source
                                    </option>

                                    {sources.map(source => (

                                        <option
                                            key={source.id}
                                            value={source.id}
                                        >
                                            {source.name}
                                        </option>

                                    ))}

                                </select>

                            </div>

                        )}

                        {!loading && sources.length === 0 && (

                            <p className="scan-source-hint">
                                No data sources available. Add a data
                                source before creating a scan.
                            </p>

                        )}

                    </div>

                    {/* Modal Footer */}
                    <div className="scan-modal-footer">

                        <button
                            type="button"
                            className="scan-cancel-button"
                            onClick={onClose}
                            disabled={submitting}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="quality-create-button"
                            disabled={
                                loading ||
                                submitting ||
                                !selectedSource
                            }
                        >

                            {submitting ? (

                                <LoaderCircle
                                    size={18}
                                    className="refresh-spinning"
                                />

                            ) : (

                                <Play size={18} />

                            )}

                            {submitting ? "Scanning..." : "Start Scan"}

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );
};

export default CreateScanModal;
