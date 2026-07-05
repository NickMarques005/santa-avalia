import { useCallback } from "react";
import { useRequestReactivationToken } from "@/resources/api/services/auth/useRequestReactivationToken.api";
import { useConfirmReactivationToken } from "@/resources/api/services/auth/useConfirmReactivationToken.api";

export function useReactivationAccountService() {
  const requestTokenMutation = useRequestReactivationToken();
  const confirmTokenMutation = useConfirmReactivationToken();

  const requestReactivationToken = useCallback(
    (identifier: string) => requestTokenMutation.mutateAsync({ identifier }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const confirmReactivationToken = useCallback(
    (token: string, message?: string) =>
      confirmTokenMutation.mutateAsync({ token, message }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  return {
    requestReactivationToken,
    confirmReactivationToken,

    isRequestingToken: requestTokenMutation.isPending,
    isConfirmingToken: confirmTokenMutation.isPending,

    requestTokenError: requestTokenMutation.error,
    confirmTokenError: confirmTokenMutation.error,

    requestTokenMutation,
    confirmTokenMutation,
  };
}
