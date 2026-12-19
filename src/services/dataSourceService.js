import api from "../api/axiosConfig";

const dataSourceService = {

    // Get all data sources
    getAllDataSources: async () => {
        const response = await api.get("/api/data-sources");
        return response.data;
    },

    // Get data source by ID
    getDataSourceById: async (id) => {
        const response = await api.get(
            `/api/data-sources/${id}`
        );
        return response.data;
    },

    // Create MySQL or REST API data source
    createDataSource: async (dataSourceData) => {
        const response = await api.post(
            "/api/data-sources",
            dataSourceData
        );
        return response.data;
    },

    // Upload CSV or Excel file
    uploadFile: async (formData) => {
        const response = await api.post(
            "/api/data-sources/upload",
            formData,
            {
                headers: {
                    "Content-Type": undefined
                }
            }
        );
        return response.data;
    },

    // Test saved data source connection
    testConnection: async (id) => {
        const response = await api.post(
            `/api/data-sources/${id}/test`
        );
        return response.data;
    },

    // Delete data source
    deleteDataSource: async (id) => {
        const response = await api.delete(
            `/api/data-sources/${id}`
        );
        return response.data;
    }

};

export default dataSourceService;