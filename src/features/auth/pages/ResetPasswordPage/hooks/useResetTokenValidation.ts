import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useAuthService } from "@/shared/hooks/api/auth/useAuthService";
import { useLoading } from "@/shared/hooks/loading/useLoading";

export const useValidateResetTokenHandler = () => {
  const location = useLocation();
  const { error } = useRequestToast();
  const { validateResetPasswordToken } = useAuthService();
  const validateTokenLoading = useLoading(true);
  const [isTokenValid, setIsTokenValid] = useState<boolean>(true);

  const getTokenFromUrl = () => {
    const params = new URLSearchParams(location.search);
    return params.get("token");
  };

  const validateToken = async (token: string | null) => {
    if (!token) {
      setIsTokenValid(false);
      validateTokenLoading.setLoading(false);
      return;
    }

    try {
      const response = await validateResetPasswordToken.mutateAsync(token);
      setIsTokenValid(response.success);
      if (!response.success) {
        error(response.error || "Token inválido ou expirado.");
      }
    } catch (err) {
      setIsTokenValid(false);
      if (isDefaultRequestError(err)) {
        error(err.message);
      } else {
        error("Erro inesperado ao validar token.");
      }
    } finally {
      validateTokenLoading.setLoading(false);
    }
  };

  useEffect(() => {
    const token = getTokenFromUrl();
    validateToken(token);
  }, [location.search]);

  return {
    validateTokenLoading,
    isTokenValid,
  };
};
