import { useAccountValidationRequest } from "@/features/request/hooks/useAccountValidationRequest";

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
