import { taskToastService } from "@/resources/toast/taskToastService";

export const useTaskToast = () => {
  const mainTaskCompleted = (label: string) => taskToastService.mainTaskCompleted(label);
  const phaseCompleted = (data: {
    phaseLabel: string;
    nextPhaseLabel: string | null;
    nextPhaseBlurb: string | null;
  }) => taskToastService.phaseCompleted(data);

  return { mainTaskCompleted, phaseCompleted };
};
