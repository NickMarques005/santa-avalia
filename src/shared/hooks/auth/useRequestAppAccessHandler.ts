import { useState } from "react";
import { Response } from "@/shared/types/api/response.types";
import { useUserService } from "../api/user/useUserService";

interface UseRequestAppAccessReturn {
  requestAccess: () => Promise<Response<void>>;
  isLoading: boolean;
}

// Hook isolado para enviar solicitação de acesso ao app.
export const useRequestAppAccessHandler = (): UseRequestAppAccessReturn => {
  const [isLoading, setIsLoading] = useState(false);
  const {} = useUserService();

  const testSendRequest = () => {
    return {
      data: {
        success: true,
      },
    };
  };

  const requestAccess = async (): Promise<Response<void>> => {
    setIsLoading(true);
    try {
      const result = await testSendRequest();
      return result.data?.success
        ? { success: true }
        : { success: false, error: "Solicitação não processada" };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Erro inesperado",
      };
    } finally {
      setIsLoading(false);
    }
  };

  return { requestAccess, isLoading };
};
