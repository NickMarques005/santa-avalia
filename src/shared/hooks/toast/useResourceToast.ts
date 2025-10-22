import { resourceToastService } from "@/resources/toast/resourceToastService";
import { ServiceToastArgs } from "@/shared/types/toast/toast.types";

export const useResourceToast = () => {
  const success = (args: ServiceToastArgs) => resourceToastService.success(args);
  const info = (args: ServiceToastArgs) => resourceToastService.info(args);
  const error = (args: ServiceToastArgs) => resourceToastService.error(args);

  return { success, error, info };
};
