import { useState } from "react";
import { useRequestCreationService } from "@/shared/hooks/api/requests/useRequestCreationService";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { ACCOUNT_VALIDATION_BODY_DEFAULTS } from "@/shared/constants/defaults/requests/defaultRequestBodies";
import { RequestSubmitStatus } from "@/shared/types/features/request/request.types";

interface UseAccountValidationRequestReturn {
  submitStatus: RequestSubmitStatus;
  isLoading: boolean;
  send: (message?: string) => Promise<void>;
  sendWithResult: (message?: string) => Promise<boolean>;
  reset: () => void;
}

const resolveInitialStatus = (
  pendingRequest:
    | { type: string; submitStatus: RequestSubmitStatus }
    | null
    | undefined,
): RequestSubmitStatus => {
  if (pendingRequest?.type === "account_validation") {
    return pendingRequest.submitStatus;
  }
  return "idle";
};

export const useAccountValidationRequest =
  (): UseAccountValidationRequestReturn => {
    const { success, error } = useRequestToast();
    const { userMeta, updateUserMeta } = useUser();

    const [submitStatus, setSubmitStatus] = useState<RequestSubmitStatus>(() =>
      resolveInitialStatus(userMeta?.pendingRequest),
    );

    const { requestAccountValidation, isRequestingAccountValidation } =
      useRequestCreationService(false);

    const execute = async (message?: string): Promise<boolean> => {
      if (
        submitStatus === "sent" ||
        submitStatus === "pending" ||
        submitStatus === "already_sent"
      ) {
        return false;
      }

      setSubmitStatus("pending");

      try {
        await requestAccountValidation({
          title: ACCOUNT_VALIDATION_BODY_DEFAULTS.title,
          message: message?.trim() || ACCOUNT_VALIDATION_BODY_DEFAULTS.message,
        });

        success("Solicitação enviada com sucesso! Aguarde a aprovação.");
        setSubmitStatus("sent");

        updateUserMeta({
          pendingRequest: {
            type: "account_validation",
            submitStatus: "sent",
          },
        });

        return true;
      } catch (err: any) {
        const msg =
          err?.response?.data?.error ??
          "Não foi possível enviar a solicitação. Tente novamente.";
        error(msg);
        setSubmitStatus("idle");
        return false;
      }
    };

    return {
      submitStatus,
      isLoading: isRequestingAccountValidation,
      send: async (message?) => {
        await execute(message);
      },
      sendWithResult: execute,
      reset: () => setSubmitStatus("idle"),
    };
  };
