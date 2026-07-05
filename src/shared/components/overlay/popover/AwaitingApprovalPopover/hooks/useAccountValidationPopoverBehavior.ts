import { useAccountValidationRequest } from "@/shared/hooks/request/useAccountValidationRequest";
import { RequestSubmitStatus } from "@/shared/types/features/request/request.types";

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
