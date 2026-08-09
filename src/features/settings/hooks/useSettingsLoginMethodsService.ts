import { useGetLoginProviders } from "@/features/settings/services/providers/getLoginProviders";
import { useLinkUserProvider } from "@/features/settings/services/providers/linkUserProvider";
import { useUnlinkUserProvider } from "@/features/settings/services/providers/unlinkUserProvider";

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
