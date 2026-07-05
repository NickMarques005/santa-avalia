import { useState } from "react";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useLoading } from "@/shared/hooks/loading/useLoading";
import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";
import { useReactivationAccountService } from "@/shared/hooks/api/auth/useReactivationAccountService";

type ConfirmStatus = "idle" | "sent" | "expired" | "used" | "invalid";

const ERROR_CODE_MAP: Record<string, ConfirmStatus> = {
  TOKEN_EXPIRED: "expired",
  TOKEN_ALREADY_USED: "used",
  TOKEN_INVALID: "invalid",
  ACCOUNT_NOT_INACTIVE: "invalid",
};

export const useReactivationConfirmHandler = (token: string) => {
  const { error } = useRequestToast();
  const { loading: isLoading, setLoading } = useLoading(false);
  const { confirmReactivationToken } = useReactivationAccountService();
  const [confirmStatus, setConfirmStatus] = useState<ConfirmStatus>("idle");

  const handleConfirm = async (message: string) => {
    if (!token) return;

    try {
      setLoading(true);
      // message é opcional — enviada apenas se o usuário preencheu algo
      await confirmReactivationToken(token, message || undefined);
      setConfirmStatus("sent");
    } catch (err) {
      if (isDefaultRequestError(err)) {
        const mapped = ERROR_CODE_MAP[err.code ?? ""];
        if (mapped) {
          setConfirmStatus(mapped);
        } else {
          error(err.message);
        }
      } else {
        error("Ocorreu um erro inesperado. Tente novamente.");
      }
    } finally {
      setLoading(false);
    }
  };

  return { isLoading, confirmStatus, handleConfirm };
};
