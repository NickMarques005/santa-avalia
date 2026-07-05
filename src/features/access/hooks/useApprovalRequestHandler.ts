import { useAccountValidationRequest } from "@/shared/hooks/request/useAccountValidationRequest";

export const useApprovalRequestHandler = () => {
  const { submitStatus, isLoading, send, reset } =
    useAccountValidationRequest();

  return {
    submitStatus,
    isLoading,
    handleSendApprovalRequest: send,
    resetStatus: reset,
  };
};
