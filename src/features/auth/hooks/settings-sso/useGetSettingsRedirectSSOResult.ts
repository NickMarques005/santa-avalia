import { useEffect } from "react";
import { firebaseProviderService } from "@/resources/firebase/services/FirebaseProviderService";
import { useSettingsLoginMethodsService } from "@/features/settings/hooks/useSettingsLoginMethodsService";
import { ProviderId } from "@/shared/types/auth/authProvider.types";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";

interface Props {
    setLoading: (value: React.SetStateAction<boolean>) => void;
}

export const useGetSettingsRedirectSSOResult = ({
    setLoading
}: Props) => {
  const { linkUserProvider, getLoginProviders } = useSettingsLoginMethodsService();
  const { success, error } = useRequestToast();

  useEffect(() => {
    const checkRedirectResult = async () => {
      try {
        console.log("Verificando resultado do redirect para vinculação...");

        const result = await firebaseProviderService.getRedirectResult();

        if (!result?.user) {
          console.log("ℹ Nenhum resultado de redirect encontrado.");
          return;
        }

        console.log("Resultado encontrado!!!");
        // Acionar loading de redirect
        setLoading(true);

        // Pegar o id Token da sessão
        const idToken = await result.user.getIdToken();

        // Validar link do provedor no servidor
        const linkRes = await linkUserProvider.mutateAsync({ idToken, providerId: result.providerId as ProviderId });

        // Atualizar a lista de provedores
        await getLoginProviders.refetch();

        success(linkRes.message || "Provedor vinculado com sucesso!", "Provedor vinculado com sucesso");
      } catch (err) {
        console.error("❌ Erro ao processar resultado de redirect SSO:", err);
        error("Erro ao vincular o provedor após o redirecionamento.");
      } finally {
        await firebaseProviderService.logoutClient(); // remove sessão temporária
        setLoading(false);
      }
    };

    checkRedirectResult();
  }, []);

  return null;
};