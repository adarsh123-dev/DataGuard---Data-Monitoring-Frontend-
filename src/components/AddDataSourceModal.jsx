
import { useState } from "react";
import {
    X,
    Database,
    FileSpreadsheet,
    Server,
    ArrowRight
} from "lucide-react";

const AddDataSourceModal = ({ isOpen, onClose, onSelect }) => {
    const [selectedType, setSelectedType] = useState("");

    if (!isOpen) return null;

    const sourceTypes = [
        {
            id: "CSV",
            title: "CSV File",
            description: "Upload a comma-separated values file.",
            icon: FileSpreadsheet,
            color: "green"
        },
        {
            id: "EXCEL",
            title: "Excel File",
            description: "Upload an Excel spreadsheet.",
            icon: FileSpreadsheet,
            color: "blue"
        },
        {
            id: "DATABASE",
            title: "Database",
            description: "Connect to a supported database.",
            icon: Server,
            color: "purple"
        }
    ];

    const handleContinue = () => {
        if (!selectedType) return;
        onSelect(selectedType);
        setSelectedType("");
    };

    const handleClose = () => {
        setSelectedType("");
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={handleClose}>
            <div
                className="add-source-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="modal-header">
                    <div>
                        <span className="modal-eyebrow">
                            DATA MANAGEMENT
                        </span>
                        <h2>Add Data Source</h2>
                        <p>Choose how you want to connect your data.</p>
                    </div>

                    <button
                        className="modal-close-button"
                        onClick={handleClose}
                        aria-label="Close modal"
                    >
                        <X size={21} />
                    </button>
                </div>

                <div className="source-type-list">
                    {sourceTypes.map((type) => {
                        const Icon = type.icon;

                        return (
                            <button
                                key={type.id}
                                className={`source-type-option ${
                                    selectedType === type.id ? "selected" : ""
                                }`}
                                onClick={() => setSelectedType(type.id)}
                            >
                                <div className={`source-type-icon ${type.color}`}>
                                    <Icon size={23} />
                                </div>

                                <div className="source-type-content">
                                    <strong>{type.title}</strong>
                                    <span>{type.description}</span>
                                </div>

                                <span className="source-type-radio">
                                    {selectedType === type.id ? "✓" : ""}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <div className="modal-footer">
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
    );
};

export default AddDataSourceModal;
