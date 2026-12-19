
import { useState } from "react";
import {
    Database,
    Plus,
    Search,
    Upload,
    FileSpreadsheet,
    Server,
    Cloud,
    MoreVertical,
    RefreshCw
} from "lucide-react";

const DataSources = () => {
    const [searchTerm, setSearchTerm] = useState("");

    const dataSources = [];

    const filteredSources = dataSources.filter((source) =>
        source.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="data-sources-page">

            <div className="dashboard-heading">
                <div>
                    <span className="dashboard-eyebrow">DATA MANAGEMENT</span>
                    <h1>Data Sources</h1>
                    <p>Connect, manage and monitor your data sources.</p>
                </div>

                <button className="primary-action-button">
                    <Plus size={18} />
                    Add Data Source
                </button>
            </div>

            <div className="data-source-summary">
                <div className="data-source-summary-icon">
                    <Database size={24} />
                </div>

                <div>
                    <span>Total Data Sources</span>
                    <h2>{dataSources.length}</h2>
                </div>
            </div>

            <div className="data-source-toolbar">
                <div className="data-source-search">
                    <Search size={18} />
                    <input
                        type="search"
                        placeholder="Search data sources..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <button className="secondary-action-button">
                    <RefreshCw size={17} />
                    Refresh
                </button>
            </div>

            {filteredSources.length > 0 ? (
                <div className="data-source-grid">
                    {filteredSources.map((source) => (
                        <div className="data-source-card" key={source.id}>
                            <div className="data-source-card-header">
                                <div className="data-source-type-icon">
                                    <Database size={22} />
                                </div>

                                <button className="source-menu-button">
                                    <MoreVertical size={19} />
                                </button>
                            </div>

                            <h3>{source.name}</h3>
                            <p>{source.description}</p>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="data-source-empty">
                    <div className="data-source-empty-icon">
                        <Database size={34} />
                    </div>

                    <h2>
                        {searchTerm
                            ? "No matching data sources"
                            : "No Data Sources Connected"}
                    </h2>

                    <p>
                        {searchTerm
                            ? "Try another search term."
                            : "Get started by connecting a database or uploading a CSV or Excel file."}
                    </p>

                    {!searchTerm && (
                        <div className="data-source-options">
                            <div className="data-source-option">
                                <div className="source-option-icon blue">
                                    <Server size={22} />
                                </div>
                                <strong>Database</strong>
                                <span>Connect your database</span>
                            </div>

                            <div className="data-source-option">
                                <div className="source-option-icon green">
                                    <FileSpreadsheet size={22} />
                                </div>
                                <strong>CSV / Excel</strong>
                                <span>Upload your data file</span>
                            </div>

                            <div className="data-source-option">
                                <div className="source-option-icon purple">
                                    <Cloud size={22} />
                                </div>
                                <strong>Cloud Storage</strong>
                                <span>Connect cloud data</span>
                            </div>
                        </div>
                    )}

                    {!searchTerm && (
                        <button className="primary-action-button">
                            <Upload size={18} />
                            Connect Your First Data Source
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default DataSources;
