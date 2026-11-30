import { useState } from "react";
import { useRequestCreationService } from "@/features/request/hooks/useRequestCreationService";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { ACCOUNT_VALIDATION_BODY_DEFAULTS } from "@/features/request/constants/defaultRequestBodies";
import { RequestSubmitStatus } from "@/features/request/types/request.types";
import { getErrorMessage } from "@/shared/utils/error/getErrorMessage";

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

        success("Aguarde a aprovação da sua solicitação.", "Solicitação enviada com sucesso");
        setSubmitStatus("sent");

        updateUserMeta({
          pendingRequest: {
            type: "account_validation",
            submitStatus: "sent",
          },
        });

        return true;
      } catch (err) {
        error(getErrorMessage(err, "Não foi possível enviar a solicitação. Tente novamente."));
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
