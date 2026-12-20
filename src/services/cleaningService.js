import api from "../api/axiosConfig";

const cleaningService = {

    // Start a cleaning job
    startCleaning: async (qualityScanId) => {

        const response = await api.post(
            "/api/cleaning/start",
            {
                qualityScanId: Number(qualityScanId)
            }
        );

        return response.data;
    },

    // Get cleaning job history
    getAllCleaningJobs: async () => {

        const response = await api.get("/api/cleaning");

        return response.data;
    }

};

export default cleaningService;