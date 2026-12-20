
import api from "../api/axiosConfig";

// Get notification preferences
export const getNotificationPreferences = async () => {
    const response = await api.get("/api/notifications/preferences");
    return response.data;
};

// Update notification preferences
export const updateNotificationPreferences = async (data) => {
    const response = await api.put(
        "/api/notifications/preferences",
        data
    );
    return response.data;
};

// Send test email
export const sendTestEmail = async () => {
    const response = await api.post("/api/notifications/test");
    return response.data;
};
