import { infoToastService, InfoToastOptions } from "@/resources/toast/infoToastService";

export const useInfoToast = () => {
  const show = (message: string, options?: InfoToastOptions) =>
    infoToastService.show(message, options);

  return { show };
};
