import api from "../api/axiosConfig";

const authService = {

    register: async (userData) => {
        const response = await api.post(
            "/api/auth/register",
            userData
        );
        return response.data;
    },

    login: async (credentials) => {
        const response = await api.post(
            "/api/auth/login",
            credentials
        );
        return response.data;
    },

    getCurrentUser: async () => {
        const response = await api.get("/api/auth/me");
        return response.data;
    }

};

export default authService;