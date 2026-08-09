import { useState, useEffect } from "react";
import { UserData } from "@/features/user/types/user.types";
import { useUserService } from "@/shared/hooks/api/user/useUserService";
import { Response } from "@/shared/types/api/response.types";
import { UserContext } from "./UserContext";
import { GetUserMeta } from "@/shared/types/api/payloads/user.payloads";

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserData | null>(null);
  const [userMeta, setUserMeta] = useState<GetUserMeta | null>(null);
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

  const updateUserMeta = (meta: Partial<GetUserMeta>) => {
    setUserMeta((prev) => ({ ...(prev ?? {}), ...meta }));
  };

  const refreshUser = async (): Promise<Response<UserData> | undefined> => {
    try {
      const result = await fetchUser();

      if (result.data?.data) {
        const userData = result.data.data;
        setUser(userData);

        // Extrai meta se vier na resposta
        if (result.data?.meta) {
          setUserMeta(result.data.meta as GetUserMeta);
        }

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
    setUserMeta(null);
  };

  const verifySessionUser = async (): Promise<
    Response<UserData> | undefined
  > => {
    if (!user) {
      try {
        return await refreshUser();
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
        userMeta,
        userLoading: isUserPending,
        userInitialized,
        refreshUser,
        verifySessionUser,
        clearUser,
        updateUserFields,
        updateUserMeta,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
