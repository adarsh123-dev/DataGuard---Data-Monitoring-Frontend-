import { createContext, useContext, useEffect, useState } from "react";
import authService from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUser = async () => {
            const token = sessionStorage.getItem("accessToken");

            if (token) {
                try {
                    const currentUser =
                        await authService.getCurrentUser();

                    setUser(currentUser);

                } catch (error) {
                    sessionStorage.removeItem("accessToken");
                    setUser(null);
                }
            }

            setLoading(false);
        };

        loadUser();
    }, []);

    const login = async (credentials) => {
        const response = await authService.login(credentials);

        sessionStorage.setItem(
            "accessToken",
            response.accessToken
        );

        setUser(response.user);

        return response;
    };

    const register = async (userData) => {
        const response = await authService.register(userData);

        sessionStorage.setItem(
            "accessToken",
            response.accessToken
        );

        setUser(response.user);

        return response;
    };

    const logout = () => {
        sessionStorage.removeItem("accessToken");
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout,
                isAuthenticated: !!user
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};