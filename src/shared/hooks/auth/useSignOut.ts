import { useAuth } from "@/providers/auth/AuthProvider";

export const useSignOut = () => {
    const { logoutUser } = useAuth();

    const handleLogout = () => {
        logoutUser();
    }

    return {
        handleLogout
    }
}