
import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check whether a user has an active login session
    const refreshUser = async () => {
        try {
            const response = await api.get("/auth/me");

            if (response.status === 200) {
                setUser(response.data.user);
                return response.data.user;
            }

            setUser(null);
            return null;
        } catch (error) {
            setUser(null);
            return null;
        }
    };

    useEffect(() => {
        const checkAuth = async () => {
            await refreshUser();
            setLoading(false);
        };

        checkAuth();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                loading,
                refreshUser,
                isAuthenticated: Boolean(user),
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
}
