import { useAccountValidationRequest } from "@/features/request/hooks/useAccountValidationRequest";
import { RequestSubmitStatus } from "@/features/request/types/request.types";

interface UseRequestAppAccessReturn {
  requestAccess: () => Promise<{ success: boolean }>;
  isLoading: boolean;
  submitStatus: RequestSubmitStatus;
}

export const useAccountValidationPopoverBehavior =
  (): UseRequestAppAccessReturn => {
    const { isLoading, sendWithResult, submitStatus } =
      useAccountValidationRequest();

    const requestAccess = async (): Promise<{ success: boolean }> => {
      const success = await sendWithResult();
      return { success };
    };

    return { requestAccess, isLoading, submitStatus };
  };
