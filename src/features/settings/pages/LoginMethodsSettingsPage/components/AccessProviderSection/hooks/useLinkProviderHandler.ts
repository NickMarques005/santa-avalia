import { ProviderId } from "@/shared/types/auth/authProvider.types";
import { useOAuthProviderLinker } from "./useOAuthProviderLinker";
import { useSettingsLoginMethodsService } from "@/features/settings/hooks/useSettingsLoginMethodsService";
import { firebaseProviderService } from "@/resources/firebase/services/FirebaseProviderService";
import { useAuthService } from "@/features/auth/hooks/useAuthService";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useLinkEmailPasswordModalLinker } from "./useEmailPasswordModaLinker";
import { useLoginMethods } from "@/app/contexts/global/user/LoginMethodsContext";
import { useMultiLoading } from "@/shared/hooks/loading/useMultiLoading";

export const useLinkProviderHandler = () => {
  const { handleOAuthLinkProvider } = useOAuthProviderLinker();
  const { showLinkEmailPasswordModal } = useLinkEmailPasswordModalLinker();
  const { refreshProviders } = useLoginMethods();

  const { unlinkUserProvider } = useSettingsLoginMethodsService();
  const { getCustomToken } = useAuthService();
  const { error, success } = useRequestToast();

  const { isSpecificLoading, setSpecificLoading } =
    useMultiLoading<ProviderId>();

  const handleLinkByProvider = async (providerId: ProviderId) => {
    if (providerId === "password") {
      showLinkEmailPasswordModal();
      return;
    }

    setSpecificLoading(providerId, true);
    try {
      const message = await handleOAuthLinkProvider(providerId);
      await refreshProviders();
      success(message || "Provedor vinculado com sucesso!", "Provedor vinculado com sucesso");
    } catch (err) {
      console.error("Erro ao linkar provedor: ", err);
      error("Erro ao vincular provedor. Tente novamente.");
    }
    finally {
      setSpecificLoading(providerId, false);
    }
  };

  const handleUnlinkProvider = async (providerId: ProviderId) => {
    try {
      setSpecificLoading(providerId, true);
      const res = await getCustomToken.refetch();
      if (!res.data?.data) {
        return error("Erro ao desvincular provedor: custom token ausente.");
      }

      const customToken = res.data.data.customToken;
      const user = await firebaseProviderService.signInWithCustomToken(
        customToken
      );

      await firebaseProviderService.unlinkProvider(user, providerId);
      const unlinkRes = await unlinkUserProvider.mutateAsync({ providerId });

      // Atualizar provedores linkados
      await refreshProviders();

      success(unlinkRes.message || "Provedor desvinculado com sucesso.", "Provedor desvinculado com sucesso");
    } catch (err) {
      console.error("Erro ao desvincular provedor:", err);
      error("Erro ao desvincular provedor. Tente novamente.");
    } finally {
      setSpecificLoading(providerId, false);
      await firebaseProviderService.logoutClient();
    }
  };

  return {
    handleLinkByProvider,
    handleUnlinkProvider,
    isProviderLoading: isSpecificLoading
  };
};
