
import api from "../api/axiosConfig";

const qualityScanService = {

    // Get all quality scans
    getAllScans: async () => {
        const response = await api.get("/api/quality-scans");
        return response.data;
    },

    // Create a new quality scan
    createScan: async (dataSourceId) => {
        const response = await api.post(
            "/api/quality-scans",
            { dataSourceId }
        );

        return response.data;
    },

    // Get individual quality scan details
    getScanById: async (scanId) => {
        const response = await api.get(
            `/api/quality-scans/${scanId}`
        );

        return response.data;
    }

};

export default qualityScanService;
