import { useState, useEffect } from "react";
import { UserData } from "@/shared/types/user/user.types";
import { useUserService } from "@/shared/hooks/api/user/useUserService";
import { Response } from "@/shared/types/api/response.types";
import { UserContext } from "./UserContext";

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserData | null>(null);
  // Sinaliza que a verificação inicial de sessão terminou (com ou sem usuário).
  const [userInitialized, setUserInitialized] = useState(false);
  const { fetchUser, isUserPending } = useUserService();

  const updateUserFields = (fields: Partial<UserData>) => {
    setUser((prev) => {
      if (prev === null) {
        console.error("Usuário não autenticado para poder ser atualizado");
        return null;
      }
      return { ...prev, ...fields };
    });
  };

  const refreshUser = async (): Promise<Response<UserData>> => {
    try {
      const result = await fetchUser();

      if (result.data?.data) {
        const userData = result.data.data;
        setUser(userData);
        return { data: userData, success: true };
      }

      clearUser();
      return {
        data: undefined,
        success: false,
        error: "Usuário não encontrado",
      };
    } catch (error) {
      clearUser();
      return {
        data: undefined,
        success: false,
        error: error instanceof Error ? error.message : "Erro inesperado",
      };
    }
  };

  const clearUser = () => {
    setUser(null);
  };

  // Verifica sessão do usuário
  const verifySessionUser = async (): Promise<
    Response<UserData> | undefined
  > => {
    if (!user) {
      try {
        const result = await refreshUser();
        return result;
      } catch (error) {
        console.error("Erro ao buscar usuário: ", error);
        clearUser();
        return { success: false };
      }
    }
  };

  useEffect(() => {
    const init = async () => {
      await verifySessionUser();
      setUserInitialized(true);
    };

    init();
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        userLoading: isUserPending,
        userInitialized,
        refreshUser,
        verifySessionUser,
        clearUser,
        updateUserFields,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
