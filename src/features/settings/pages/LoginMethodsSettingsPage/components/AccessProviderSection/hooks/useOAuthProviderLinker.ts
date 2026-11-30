import { firebaseProviderService } from "@/resources/firebase/services/FirebaseProviderService";
import { useGetCustomToken } from "@/features/auth/services/getCustomToken";
import { useSettingsLoginMethodsService } from "@/features/settings/hooks/useSettingsLoginMethodsService";
import { ProviderId } from "@/shared/types/auth/authProvider.types";

export const useOAuthProviderLinker = () => {
  const { linkUserProvider } = useSettingsLoginMethodsService();
  const getCustomToken = useGetCustomToken();

  const handleOAuthLinkProvider = async (providerId: ProviderId): Promise<string> => {
    try {
      const res = await getCustomToken.refetch();
      if (!res.data?.data) {
        throw new Error("Erro ao vincular provedor: custom token ausente.");
      }

      const customToken = res.data.data.customToken;
      const user = await firebaseProviderService.signInWithCustomToken(customToken);

      const result = await firebaseProviderService.linkProvider(user, providerId);
      const idToken = await result.user.getIdToken();

      const linkRes = await linkUserProvider.mutateAsync({ idToken, providerId });

      return linkRes.message || "Provedor vinculado com sucesso!";
    } catch (err) {
      console.error("Erro ao vincular OAuth provider:", err);
      throw err;
    } finally {
      await firebaseProviderService.logoutClient();
    }
  };

  return { handleOAuthLinkProvider };
};
