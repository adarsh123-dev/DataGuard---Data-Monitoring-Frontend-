
import { useRef, useState } from "react";
import {
    UploadCloud,
    FileSpreadsheet,
    X,
    CheckCircle2,
    AlertCircle,
    LoaderCircle,
    FileText,
    ShieldCheck
} from "lucide-react";

import dataSourceService from "../services/dataSourceService";

const FileUploadForm = ({ onClose, onSuccess }) => {
    const fileInputRef = useRef(null);

    const [file, setFile] = useState(null);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [isDragging, setIsDragging] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const allowedExtensions = [".csv", ".xls", ".xlsx"];
    const maxFileSize = 10 * 1024 * 1024;

    // Validate selected file
    const validateFile = (selectedFile) => {
        setError("");

        if (!selectedFile) return;

        const fileName = selectedFile.name.toLowerCase();
        const extension = fileName.substring(fileName.lastIndexOf("."));

        if (!allowedExtensions.includes(extension)) {
            setFile(null);
            setError("Unsupported file format. Please select CSV, XLS or XLSX.");
            return;
        }

        if (selectedFile.size === 0) {
            setFile(null);
            setError("The selected file is empty.");
            return;
        }

        if (selectedFile.size > maxFileSize) {
            setFile(null);
            setError("File size must not exceed 10 MB.");
            return;
        }

        setFile(selectedFile);

        if (!name.trim()) {
            setName(selectedFile.name.replace(/\.[^/.]+$/, ""));
        }
    };

    // File browser selection
    const handleFileChange = (event) => {
        validateFile(event.target.files?.[0]);
        event.target.value = "";
    };

    // Drag and drop
    const handleDragOver = (event) => {
        event.preventDefault();

        if (!loading) {
            setIsDragging(true);
        }
    };

    const handleDragLeave = (event) => {
        event.preventDefault();

        if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsDragging(false);
        }
    };

    const handleDrop = (event) => {
        event.preventDefault();
        setIsDragging(false);

        if (loading) return;

        validateFile(event.dataTransfer.files?.[0]);
    };

    // Keyboard accessibility for drop zone
    const handleDropZoneKeyDown = (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();

            if (!loading) {
                fileInputRef.current?.click();
            }
        }
    };

    // Remove selected file
    const removeFile = () => {
        if (loading) return;

        setFile(null);
        setError("");
    };

    // Format file size
    const formatFileSize = (size) => {
        if (size < 1024 * 1024) {
            return `${(size / 1024).toFixed(1)} KB`;
        }

        return `${(size / (1024 * 1024)).toFixed(2)} MB`;
    };

    // Get file type
    const getFileType = () => {
        if (!file) return "";

        return file.name.split(".").pop().toUpperCase();
    };

    // Upload file
    const handleUpload = async () => {
        if (!file) {
            setError("Please select a file first.");
            return;
        }

        if (!name.trim()) {
            setError("Please enter a data source name.");
            return;
        }

        const formData = new FormData();

        formData.append("name", name.trim());
        formData.append("description", description.trim());
        formData.append("file", file);

        setLoading(true);
        setError("");

        try {
            const response = await dataSourceService.uploadFile(formData);

            if (onSuccess) {
                await onSuccess(response);
            }

            if (onClose) {
                onClose();
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to upload file. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="upload-form">

            {/* Header */}
            <div className="upload-form-heading">
                <div className="upload-heading-icon">
                    <FileSpreadsheet size={23} />
                </div>

                <div>
                    <span className="upload-heading-label">
                        FILE IMPORT
                    </span>

                    <h3>Upload Data File</h3>

                    <p>
                        Import your CSV or Excel data to start monitoring
                        data quality.
                    </p>
                </div>
            </div>

            {/* Source Information */}
            <div className="upload-section-heading">
                <h4>Source Information</h4>
                <span>STEP 01</span>
            </div>

            <div className="database-form-grid">

                <div className="form-group full-width">
                    <label htmlFor="sourceName">
                        Data Source Name <span>*</span>
                    </label>

                    <input
                        id="sourceName"
                        type="text"
                        placeholder="e.g. Customer Records"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        maxLength={150}
                        disabled={loading}
                    />

                    <small>
                        Give your data source a recognizable name.
                    </small>
                </div>

                <div className="form-group full-width">
                    <label htmlFor="sourceDescription">
                        Description <span className="optional-label">(Optional)</span>
                    </label>

                    <textarea
                        id="sourceDescription"
                        placeholder="Describe the data stored in this file..."
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                        maxLength={500}
                        rows={3}
                        disabled={loading}
                    />
                </div>

            </div>

            {/* File Upload */}
            <div className="upload-section-heading">
                <h4>Select Data File</h4>
                <span>STEP 02</span>
            </div>

            <div
                className={`file-drop-zone ${
                    isDragging ? "dragging" : ""
                } ${file ? "has-file" : ""}`}
                role="button"
                tabIndex={loading ? -1 : 0}
                aria-label="Choose a CSV or Excel file"
                aria-disabled={loading}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => {
                    if (!loading) {
                        fileInputRef.current?.click();
                    }
                }}
                onKeyDown={handleDropZoneKeyDown}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".csv,.xls,.xlsx"
                    hidden
                    onChange={handleFileChange}
                    disabled={loading}
                />

                <div className="upload-cloud-icon">
                    <UploadCloud size={32} />
                </div>

                <h4>
                    {isDragging
                        ? "Drop your file here"
                        : "Drag and drop your file here"}
                </h4>

                <p>
                    or <span>browse files</span> from your computer
                </p>

                <div className="upload-supported-formats">
                    <span>CSV</span>
                    <span>XLS</span>
                    <span>XLSX</span>
                </div>

                <small>
                    Maximum file size: 10 MB
                </small>
            </div>

            {/* Selected File */}
            {file && (
                <div className="selected-file-card">

                    <div className="selected-file-icon">
                        <FileSpreadsheet size={24} />
                    </div>

                    <div className="selected-file-info">
                        <strong title={file.name}>
                            {file.name}
                        </strong>

                        <div className="selected-file-meta">
                            <span>{getFileType()} File</span>
                            <span className="file-meta-dot">•</span>
                            <span>{formatFileSize(file.size)}</span>
                        </div>
                    </div>

                    <div className="selected-file-status">
                        <CheckCircle2 size={19} />
                        <span>Ready</span>
                    </div>

                    <button
                        type="button"
                        className="remove-file-button"
                        onClick={removeFile}
                        disabled={loading}
                        aria-label="Remove selected file"
                    >
                        <X size={18} />
                    </button>
                </div>
            )}

            {/* Security Information */}
            <div className="upload-security-note">
                <ShieldCheck size={17} />

                <span>
                    Your file is uploaded securely and associated with
                    your account.
                </span>
            </div>

            {/* Error */}
            {error && (
                <div className="upload-error" role="alert">
                    <AlertCircle size={18} />
                    <span>{error}</span>
                </div>
            )}

            {/* Footer */}
            <div className="upload-form-footer">

                <button
                    type="button"
                    className="modal-cancel-button"
                    onClick={onClose}
                    disabled={loading}
                >
                    Cancel
                </button>

                <button
                    type="button"
                    className="primary-action-button"
                    disabled={!file || !name.trim() || loading}
                    onClick={handleUpload}
                >
                    {loading ? (
                        <>
                            <LoaderCircle
                                size={18}
                                className="refresh-spinning"
                            />
                            Uploading...
                        </>
                    ) : (
                        <>
                            <UploadCloud size={18} />
                            Upload File
                        </>
                    )}
                </button>

            </div>

        </div>
    );
};

export default FileUploadForm;
