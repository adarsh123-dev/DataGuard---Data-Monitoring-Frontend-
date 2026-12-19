
import { useState } from "react";
import {
    Plus,
    Search,
    Database,
    FileSpreadsheet,
    Cloud,
    ArrowRight
} from "lucide-react";

import AddDataSourceModal from "../components/AddDataSourceModal";

const DataSources = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedType, setSelectedType] = useState("");

    const dataSources = [];

    const filteredSources = dataSources.filter((source) =>
        source.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSourceSelect = (type) => {
        setSelectedType(type);
        setIsModalOpen(false);
    };

    return (
        <div className="data-sources-page">

            <div className="page-heading">
                <div>
                    <span className="page-eyebrow">DATA MANAGEMENT</span>
                    <h1>Data Sources</h1>
                    <p>
                        Connect, manage and monitor all your data sources
                        from one place.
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

            <div className="source-summary">
                <div className="source-summary-icon">
                    <Database size={25} />
                </div>
                <div>
                    <span>Total Data Sources</span>
                    <h2>{dataSources.length}</h2>
                </div>
            </div>

            <div className="source-toolbar">
                <div className="source-search">
                    <Search size={19} />
                    <input
                        type="text"
                        placeholder="Search data sources..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {filteredSources.length > 0 ? (
                <div className="source-grid">
                    {filteredSources.map((source) => (
                        <div className="source-card" key={source.id}>
                            <h3>{source.name}</h3>
                            <p>{source.type}</p>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="empty-sources">
                    <div className="empty-source-icon">
                        <Database size={36} />
                    </div>

                    <h2>No data sources found</h2>
                    <p>
                        Connect your first data source to start monitoring
                        and improving your data quality.
                    </p>

                    <button
                        className="primary-action-button"
                        onClick={() => setIsModalOpen(true)}
                    >
                        <Plus size={18} />
                        Connect Your First Data Source
                        <ArrowRight size={17} />
                    </button>

                    <div className="supported-sources">
                        <div>
                            <FileSpreadsheet size={18} />
                            <span>CSV & Excel</span>
                        </div>
                        <div>
                            <Database size={18} />
                            <span>Database</span>
                        </div>
                        <div>
                            <Cloud size={18} />
                            <span>Cloud Sources</span>
                        </div>
                    </div>
                </div>
            )}

            {selectedType && (
                <div className="selected-source-message">
                    Selected source type: <strong>{selectedType}</strong>
                </div>
            )}

            <AddDataSourceModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSelect={handleSourceSelect}
            />

        </div>
    );
};

export default DataSources;
