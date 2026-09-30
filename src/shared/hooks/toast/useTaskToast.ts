import { taskToastService } from "@/resources/toast/taskToastService";

export const useTaskToast = () => {
  const mainTaskCompleted = (label: string) => taskToastService.mainTaskCompleted(label);
  const phaseCompleted = (data: {
    phaseLabel: string;
    nextPhaseLabel: string | null;
    nextPhaseBlurb: string | null;
  }) => taskToastService.phaseCompleted(data);
  const setupStepCompleted = (label: string) => taskToastService.setupStepCompleted(label);
  const setupStepsCompleted = (count: number) => taskToastService.setupStepsCompleted(count);
  const setupCompleted = () => taskToastService.setupCompleted();

  return {
    mainTaskCompleted,
    phaseCompleted,
    setupStepCompleted,
    setupStepsCompleted,
    setupCompleted,
  };
};
