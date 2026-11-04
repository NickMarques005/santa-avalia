import { taskToastService } from "@/resources/toast/taskToastService";

type MainTaskData = Parameters<typeof taskToastService.mainTaskCompleted>[0];
type PhaseData = Parameters<typeof taskToastService.phaseCompleted>[0];

export const useTaskToast = () => {
  const mainTaskCompleted = (data: MainTaskData) => taskToastService.mainTaskCompleted(data);
  const phaseCompleted = (data: PhaseData) => taskToastService.phaseCompleted(data);

  return {
    mainTaskCompleted,
    phaseCompleted,
  };
};
