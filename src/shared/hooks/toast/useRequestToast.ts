import { requestToastService } from "@/resources/toast/requestToastService";

export const useRequestToast = () => {
  const success = (message: string, title?: string) => requestToastService.success(message, title);
  const error = (message: string) => requestToastService.error(message);

  return { success, error };
};
