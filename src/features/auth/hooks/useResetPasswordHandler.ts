import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useAuthService } from "./useAuthService";
import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";

export interface UseResetPasswordLogic {
  requestResetHandler: (email: string) => Promise<boolean>;
  validateTokenHandler: (token: string) => Promise<boolean>;
  changePasswordHandler: (token: string, newPassword: string) => Promise<boolean>;
  changePasswordLoading: boolean;
  validateTokenLoading: boolean;
  requestResetLoading: boolean;
}

export const useResetPasswordHandler = (): UseResetPasswordLogic => {
  const {
    requestPasswordReset,
    validateResetPasswordToken,
    resetPassword
  } = useAuthService();

  const { success, error } = useRequestToast();

  const requestResetHandler = async (email: string) => {
    try {
      const response = await requestPasswordReset.mutateAsync({ email });

      if (response.success) {
        success(response.message || "E-mail enviado com sucesso.", "E-mail de redefinição enviado");
        return true;
      } else {
        error(response.error || "Erro ao enviar e-mail.");
        return false;
      }
    } catch (err) {
      console.error("Erro ao requisitar redefinição:", err);
      if (isDefaultRequestError(err)) error(err.message);
      else error("Erro inesperado ao enviar e-mail.");
      return false;
    }
  };

  const validateTokenHandler = async (token: string) => {
    try {
      const response = await validateResetPasswordToken.mutateAsync(token);

      if (response.success) {
        return true;
      } else {
        error(response.error || "Token inválido ou expirado.");
        return false;
      }
    } catch (err) {
      console.error("Erro ao validar token:", err);
      if (isDefaultRequestError(err)) error(err.message);
      else error("Erro inesperado ao validar token.");
      return false;
    }
  };

  const changePasswordHandler = async (token: string, newPassword: string) => {
    try {
      const response = await resetPassword.mutateAsync({ token, newPassword });

      if (response.success) {
        success(response.message || "Senha alterada com sucesso.", "Senha redefinida com sucesso");
        return true;
      } else {
        error(response.error || "Erro ao alterar senha.");
        return false;
      }
    } catch (err) {
      console.error("Erro ao alterar senha:", err);
      if (isDefaultRequestError(err)) error(err.message);
      else error("Erro inesperado ao alterar senha.");
      return false;
    }
  };

  return {
    requestResetHandler,
    validateTokenHandler,
    changePasswordHandler,
    validateTokenLoading: validateResetPasswordToken.isPending,
    changePasswordLoading: resetPassword.isPending,
    requestResetLoading: requestPasswordReset.isPending
  };
};