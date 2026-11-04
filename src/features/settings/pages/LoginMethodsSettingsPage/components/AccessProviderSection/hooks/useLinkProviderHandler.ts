import { ProviderId } from "@/shared/types/auth/authProvider.types";
import { useOAuthProviderLinker } from "./useOAuthProviderLinker";
import { useSettingsLoginMethodsService } from "@/features/settings/hooks/useSettingsLoginMethodsService";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useLinkEmailPasswordModalLinker } from "./useEmailPasswordModaLinker";
import { useLoginMethods } from "@/app/contexts/global/user/LoginMethodsContext";
import { useMultiLoading } from "@/shared/hooks/loading/useMultiLoading";

export const useLinkProviderHandler = () => {
  const { handleOAuthLinkProvider } = useOAuthProviderLinker();
  const { showLinkEmailPasswordModal } = useLinkEmailPasswordModalLinker();
  const { refreshProviders } = useLoginMethods();

  const { unlinkUserProvider } = useSettingsLoginMethodsService();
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
      error(
        err instanceof DefaultRequestError
          ? err.message
          : "Erro ao vincular provedor. Tente novamente.",
      );
    }
    finally {
      setSpecificLoading(providerId, false);
    }
  };

  const handleUnlinkProvider = async (providerId: ProviderId) => {
    try {
      setSpecificLoading(providerId, true);
      const unlinkRes = await unlinkUserProvider.mutateAsync({ providerId });

      // Atualizar provedores linkados
      await refreshProviders();

      success(unlinkRes.message || "Provedor desvinculado com sucesso.", "Provedor desvinculado com sucesso");
    } catch (err) {
      console.error("Erro ao desvincular provedor:", err);
      // Mensagem do servidor (ex.: não pode remover o único método de login)
      error(
        err instanceof DefaultRequestError
          ? err.message
          : "Erro ao desvincular provedor. Tente novamente.",
      );
      await refreshProviders();
    } finally {
      setSpecificLoading(providerId, false);
    }
  };

  return {
    handleLinkByProvider,
    handleUnlinkProvider,
    isProviderLoading: isSpecificLoading
  };
};
