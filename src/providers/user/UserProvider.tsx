import { createContext, useContext, useState, useEffect } from "react";
import { UserData } from "@/types/user/UserTypes";
import { UseUserService } from "@/hooks/api/user/useUserService";
import { useLoading } from "@/hooks/loading/useLoading";
import { Response } from '@/types/api/ResponseTypes';

interface UserContextType {
    user: UserData | null;
    userLoading: boolean;
    refreshUser: () => Promise<Response<UserData> | undefined>;
    verifySessionUser: () => Promise<void>;
    clearUser: () => void;
}

const UserContext = createContext<UserContextType>({} as UserContextType);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<UserData | null>(null);
    const userLoading = useLoading(true);
    const { performGetUserProfile } = UseUserService(userLoading.setLoading);

    const refreshUser = async () => {
        try {
            const response = await performGetUserProfile();
            console.log(response);
            if (response.data) {
                setUser(response.data);
            }

            return response;
        } catch (error) {
            console.error("Erro ao buscar usuário:", error);
            setUser(null);
        } finally {
            userLoading.setLoading(false);
        }
    };

    const clearUser = () => {
        setUser(null);
    };

    const verifySessionUser = async () => {
            if (!user) { // só tenta buscar se o user ainda não existir
                try {
                    console.log("Refresh USER!!!")
                    await refreshUser();
                } catch (error) {
                    console.log("Usuário não autenticado");
                    clearUser();
                }
            }
        };

    useEffect(() => {
        verifySessionUser();
    }, []);

    return (
        <UserContext.Provider value={{
            user,
            userLoading: userLoading.loading,
            refreshUser,
            verifySessionUser,
            clearUser
        }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);