
import { ErrorCode } from "@/shared/types/api/errorCode.types";
import { authSession } from "../helper/authSessionClient";

export const handleApiErrorCodeInterceptor = (code: ErrorCode) => {
  switch (code) {
    case "SESSION_EXPIRED":
      authSession.handleSessionExpired(); // Modal, logout e redirecionamento
      break;

    case "UNAUTHORIZED_ROLE":
      console.warn("Acesso negado devido ao cargo do usuário");
      break;

    default:
      // código não reconhecido
      break;
  }
};
