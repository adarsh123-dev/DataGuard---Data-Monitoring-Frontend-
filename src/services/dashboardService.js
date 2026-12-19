
import api from "../api/axiosConfig";

const dashboardService = {
    getStatistics: async () => {
        const response = await api.get("/api/dashboard/statistics");
        return response.data;
    }
};

export default dashboardService;
