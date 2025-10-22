// hooks/sso/useGetRedirectResult.ts
import { useEffect } from "react";
import { firebaseAuthService } from "@/resources/firebase/services/FirebaseAuthService";
import { useLoading } from "../../loading/useLoading";
import { useAuthService } from "../../api/auth/useAuthService";
import { useProviderAuthHandler } from "../useProviderAuthHandler";

interface UseGetRedirectResultParams {
  action: "signIn" | "signUp"; // Define se é login ou cadastro
  providerName: "Google" | "Microsoft"; // Apenas para feedback e debug
}

export const useGetRedirectResult = ({
  action,
  providerName,
}: UseGetRedirectResultParams) => {
  const redirectLoading = useLoading(false);
  const { handleSSOAuth } = useProviderAuthHandler();
  const { ssoSignIn, ssoSignUp } = useAuthService();

  useEffect(() => {
    const processRedirect = async () => {
      try {
        console.log("Tentando buscar resultado de redirecionamento....");
        // Recupera o resultado da autenticação via redirect
        const result = await firebaseAuthService.getSSORedirectResult();

        console.log("Resultado do redirecionamento: ", result);
        if (!result) return;

        redirectLoading.setLoading(true);

        console.log("Processando resultado de SSO!!!!!!");

        const { idToken, credentials } = result;

        await handleSSOAuth({
          idToken,
          credentials,
          ssoAction:
            action === "signIn" ? ssoSignIn.mutateAsync : ssoSignUp.mutateAsync,
          successMessagePrefix:
            action === "signIn"
              ? "Bem-vindo(a) ao SantaAvalia,"
              : "Cadastro realizado com sucesso,",
          providerName,
          setLoading: redirectLoading.setLoading,
        });
      } catch (err) {
        console.error("Erro ao processar redirect result:", err);
        redirectLoading.setLoading(false);
      }
    };

    processRedirect();
  }, []);

  return {
    redirectLoading: redirectLoading.loading,
  };
};
