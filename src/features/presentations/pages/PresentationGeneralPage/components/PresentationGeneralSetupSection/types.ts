import type { PresentationSetupStep, PresentationSetupStepId } from "@/features/presentations/helpers/presentationSetup";

export interface PresentationGeneralSetupSectionProps {
  steps: PresentationSetupStep[];
  doneCount: number;
  canManage: boolean;
  hasProjects: boolean;
  onRunStep: (id: PresentationSetupStepId) => void;
}
