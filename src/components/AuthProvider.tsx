import { useEffect, useState, type ReactNode } from "react";
import { AuthContext } from "../context/AuthContext.ts";
import * as authService from "../services/authService.ts";
import type { UserDto } from "../types/api.ts";

function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<UserDto | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let ignore = false;

        authService.getCurrentUser()
            .then((user) => {
                if (!ignore) {
                    setUser(user);
                    setLoading(false);
                }
            })
            .catch((error) => {
                if (!ignore) {
                    console.error("Failed to get current user:", error);
                    setLoading(false);
                }
            });

        return () => {
            ignore = true;
        };
    }, []);

    const login = async (username: string, password: string) => {
        const user = await authService.login(username, password);
        setUser(user);
    };

    const register = async (username: string, password: string) => {
        await authService.register(username, password);
        await login(username, password);
    };

    const logout = async () => {
        await authService.logout();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;