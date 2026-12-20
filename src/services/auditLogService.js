import api from "../api/axiosConfig";

// Get all audit logs with pagination
export const getAuditLogs = async (page = 0, size = 10) => {
    const response = await api.get("/api/audit-logs", {
        params: {
            page,
            size
        }
    });

    return response.data;
};

// Get total audit log count
export const getAuditLogCount = async () => {
    const response = await api.get("/api/audit-logs/count");

    return response.data;
};

// Search audit logs by action
export const searchAuditLogs = async (
    action,
    page = 0,
    size = 10
) => {
    const response = await api.get("/api/audit-logs/search", {
        params: {
            action,
            page,
            size
        }
    });

    return response.data;
};

// Get audit log details by ID
export const getAuditLogById = async (id) => {
    const response = await api.get(`/api/audit-logs/${id}`);

    return response.data;
};