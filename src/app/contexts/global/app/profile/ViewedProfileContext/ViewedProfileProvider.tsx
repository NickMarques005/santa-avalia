import React, { useState, useCallback } from "react";
import { ViewedProfileContextType } from "./types";
import { ViewedProfileContext } from "./ViewedProfileContext";
import { ViewedProfile } from "@/features/user/types/profile.types";

export const ViewedProfileProvider = ({ children }: { children: React.ReactNode }) => {
  const [viewedProfile, setViewedProfile] = useState<ViewedProfile | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchViewedProfile = useCallback(async (username: string) => {
    setIsLoading(true);
    setError(null);

    try {
      // Simulação de delay para simular chamada real
      await new Promise((res) => setTimeout(res, 800));

      // Simulação de dados conforme estrutura correta
      const simulatedProfile: ViewedProfile = {
        _id: "12345",
        name: "João da Silva",
        username: "Joao123",
        email: "joao@email.com",
        avatar: undefined,
        role: "avaliador",
      };

      setViewedProfile(simulatedProfile);
    } catch (err) {
      setError("Erro ao buscar o perfil.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearViewedProfile = () => setViewedProfile(null);

  const contextValue: ViewedProfileContextType = {
    viewedProfile,
    isLoading,
    error,
    fetchViewedProfile,
    clearViewedProfile,
  };

  return (
    <ViewedProfileContext.Provider value={contextValue}>
      {children}
    </ViewedProfileContext.Provider>
  );
};
