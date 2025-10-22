import { ReactNode, useEffect, useState } from "react";
import { LoginMethodsContext } from "./LoginMethodsContext";
import { LoginMethodsContextType } from "./types";
import { ProviderId } from "@/shared/types/auth/authProvider.types";
import { useSettingsLoginMethodsService } from "@/shared/hooks/api/settings/useSettingsLoginMethodsService";
import { useUser } from "../UserContext";

interface Props {
  children: ReactNode;
}

export const LoginMethodsProvider = ({ children }: Props) => {
  const { getLoginProviders } = useSettingsLoginMethodsService();
  const { user } = useUser(); // só busca se o usuário estiver disponível

  const [linkedProviders, setLinkedProviders] = useState<ProviderId[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [hasFetchedOnce, setHasFetchedOnce] = useState(false);

  const fetchProviders = async () => {
    setIsProcessing(true);
    try {
      const response = await getLoginProviders.refetch();
      if (response.data?.data?.providers) {
        setLinkedProviders(response.data.data.providers);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    if (user && !hasFetchedOnce) {
      fetchProviders().then(() => setHasFetchedOnce(true));
    }
  }, [user]);

  const value: LoginMethodsContextType = {
    linkedProviders,
    isProcessing,
    refreshProviders: fetchProviders,
  };

  return (
    <LoginMethodsContext.Provider value={value}>
      {children}
    </LoginMethodsContext.Provider>
  );
};