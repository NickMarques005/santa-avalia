import { createContext, useContext } from "react";
import { useLoading } from "@/shared/hooks/loading/useLoading";
import { useUser } from "../user/UserProvider";
import { firebaseAuthService } from "@/resources/firebase/services/FirebaseAuthService";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useAuthService } from "@/shared/hooks/api/auth/useAuthService";

interface AuthContextType {
    logoutUser: (navigateTo?: () => Promise<void>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const loading = useLoading();
    const { performSignOutUser } = useAuthService();
    const { clearUser } = useUser();
    const { success, error } = useRequestToast();

    const logoutUser = async (navigateTo?: () => Promise<void>) => {
        try {
            // Etapa 1: Faz logout no servidor (invalida a sessão backend)
            const response = await performSignOutUser();
            console.log(response);

            // Etapa 2: Faz logout no Firebase (cliente)
            await firebaseAuthService.logoutFromFirebase();

            // Etapa 3: Navega de volta para página inicial ou específica e Limpa o usuário do contexto (sessão frontend)
            navigateTo && await navigateTo();
            clearUser();
            
            // Etapa 4: Mensagem de sucesso indicando que foi deslogado
            success("Você deslogou da sua conta com sucesso.");

        } catch (err) {
            console.error("Erro ao fazer logout:", err);
            error("Erro inesperado ao fazer logout. Tente novamente");
        }
    };

    return (
        <AuthContext.Provider value={{ logoutUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);