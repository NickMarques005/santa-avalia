import { LoadingStructure } from "@/types/loading/LoadingTypes";
import { useLoading } from "../loading/useLoading";
import { useAuthNavigation } from "../navigation/nav-types/useAuthNavigation";
import { useRequestToast } from "../toast/useRequestToast";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useAuthService } from "../api/auth/useAuthService";

export interface VerifyAccountLogic {
    verifyAccountLoading: LoadingStructure;
}

export const useVerifyAccount = (): VerifyAccountLogic => {
    const verifyAccountLoading = useLoading(true);
    const { navigateToVerifyAccountSuccess } = useAuthNavigation();
    const { success, error } = useRequestToast();
    const location = useLocation();

    const { performVerifyAccount } = useAuthService();

    const getTokenFromUrl = () => {
        const urlParams = new URLSearchParams(location.search);
        return urlParams.get('token'); // Retorna o valor do token
    }

    const handleAccountVerification = async (token: string | null) => {
        if (token == null) {
            console.log("Token não especificado");
            error("Token não encontrado. Verifique o link de verificação.");
            verifyAccountLoading.setLoading(false);
            return;
        }

        try {
            const response = await performVerifyAccount(token);
            console.log(response);
            if (response.success) {
                success(response.message || "Sua conta foi verificada com sucesso!");
                navigateToVerifyAccountSuccess();
            } else {
                error(response.error || "Houve um erro ao verificar conta.");
            }
        } catch (err) {
            console.error("Erro na verificação de conta: ", err);
            error("Erro inesperado ao verificar conta.");
        }
        finally{
            verifyAccountLoading.setLoading(false);
        }
    }

    useEffect(() => {
        const token = getTokenFromUrl();
        handleAccountVerification(token);
    }, [location.search]); // Dependência para que o efeito só rode quando a URL mudar

    return {
        verifyAccountLoading
    };
}