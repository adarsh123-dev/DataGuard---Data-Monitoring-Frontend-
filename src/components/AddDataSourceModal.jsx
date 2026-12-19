
import { useEffect, useState } from "react";

import {
    X,
    FileSpreadsheet,
    Database,
    Globe,
    ArrowRight,
    CheckCircle2,
    Server
} from "lucide-react";

const sourceTypes = [
    {
        id: "CSV",
        title: "CSV File",
        description: "Import structured data from CSV files.",
        icon: FileSpreadsheet,
        color: "green",
        category: "FILE UPLOAD"
    },
    {
        id: "EXCEL",
        title: "Excel File",
        description: "Import Excel spreadsheets and datasets.",
        icon: FileSpreadsheet,
        color: "blue",
        category: "FILE UPLOAD"
    },
    {
        id: "MYSQL",
        title: "MySQL Database",
        description: "Connect directly to your MySQL database.",
        icon: Database,
        color: "purple",
        category: "DATABASE"
    },
    {
        id: "REST_API",
        title: "REST API",
        description: "Connect external APIs using HTTPS.",
        icon: Globe,
        color: "orange",
        category: "API CONNECTION"
    }
];

const AddDataSourceModal = ({ isOpen, onClose, onSelect }) => {

    const [selectedType, setSelectedType] = useState("");

    useEffect(() => {
        if (!isOpen) {
            setSelectedType("");
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleContinue = () => {
        if (!selectedType) return;

        onSelect(selectedType);
        setSelectedType("");
    };

    const handleClose = () => {
        setSelectedType("");
        onClose();
    };

    const handleKeyDown = (event) => {
        if (event.key === "Escape") {
            handleClose();
        }

        if (event.key === "Enter" && selectedType) {
            handleContinue();
        }
    };

    return (
        <div
            className="modal-overlay"
            onClick={handleClose}
            onKeyDown={handleKeyDown}
        >
            <div
                className="add-source-modal source-selection-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="source-modal-title"
                onClick={(event) => event.stopPropagation()}
            >

                {/* Header */}
                <div className="source-modal-heading">

                    <div className="source-modal-heading-content">

                        <div className="source-modal-main-icon">
                            <Database size={23} />
                        </div>

                        <div>
                            <span className="modal-eyebrow">
                                DATA MANAGEMENT
                            </span>

                            <h2 id="source-modal-title">
                                Add Data Source
                            </h2>

                            <p>
                                Choose a connection type to get started
                                with your data quality monitoring.
                            </p>
                        </div>

                    </div>

                    <button
                        className="modal-close-button"
                        onClick={handleClose}
                        aria-label="Close modal"
                    >
                        <X size={20} />
                    </button>

                </div>

                {/* Section Heading */}
                <div className="source-selection-heading">
                    <div>
                        <h3>Choose connection type</h3>
                        <p>Select one option below.</p>
                    </div>

                    <span className="source-selection-count">
                        4 OPTIONS
                    </span>
                </div>

                {/* Source Options */}
                <div className="source-selection-grid">

                    {sourceTypes.map((type) => {

                        const Icon = type.icon;
                        const isSelected = selectedType === type.id;

                        return (
                            <button
                                type="button"
                                key={type.id}
                                className={`source-selection-card ${type.color} ${
                                    isSelected ? "selected" : ""
                                }`}
                                onClick={() => setSelectedType(type.id)}
                                aria-pressed={isSelected}
                            >

                                <div className="source-selection-card-top">

                                    <div className={`source-selection-icon ${type.color}`}>
                                        <Icon size={23} />
                                    </div>

                                    {isSelected ? (
                                        <CheckCircle2
                                            size={21}
                                            className="source-selected-check"
                                        />
                                    ) : (
                                        <span className="source-selection-radio" />
                                    )}

                                </div>

                                <div className="source-selection-card-content">

                                    <span className="source-selection-category">
                                        {type.category}
                                    </span>

                                    <h3>{type.title}</h3>

                                    <p>{type.description}</p>

                                </div>

                                <div className="source-selection-card-bottom">
                                    <span>
                                        {type.id === "CSV" || type.id === "EXCEL"
                                            ? "Upload file"
                                            : type.id === "MYSQL"
                                                ? "Database connection"
                                                : "API connection"}
                                    </span>

                                    <ArrowRight size={16} />
                                </div>

                            </button>
                        );
                    })}

                </div>

                {/* Footer */}
                <div className="source-selection-footer">

                    <div className="source-selection-info">
                        <Server size={16} />

                        <span>
                            Your connection credentials are protected.
                        </span>
                    </div>

                    <div className="source-selection-actions">

                        <button
                            className="modal-cancel-button"
                            onClick={handleClose}
                        >
                            Cancel
                        </button>

                        <button
                            className="primary-action-button"
                            disabled={!selectedType}
                            onClick={handleContinue}
                        >
                            Continue
                            <ArrowRight size={17} />
                        </button>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default AddDataSourceModal;
