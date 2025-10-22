import { useGetLoginProviders } from "@/resources/api/services/settings/providers/getLoginProviders";
import { useLinkUserProvider } from "@/resources/api/services/settings/providers/linkUserProvider";
import { useUnlinkUserProvider } from "@/resources/api/services/settings/providers/unlinkUserProvider";

export const useSettingsLoginMethodsService = () => {
  const getLoginProviders = useGetLoginProviders();
  const linkUserProvider = useLinkUserProvider();
  const unlinkUserProvider = useUnlinkUserProvider();

  return {
    getLoginProviders,
    linkUserProvider,
    unlinkUserProvider,
  };
};
