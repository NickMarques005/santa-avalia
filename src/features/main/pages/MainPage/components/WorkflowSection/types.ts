import { ShowcaseTabId, WorkflowStepId } from "../../constants/previewSlots";

export interface WorkflowStep {
  id: WorkflowStepId;
  numeral: string;
  title: string;
  description: string;
  linkLabel: string;
  // Aba do Showcase aberta pelo link; sem ela o link leva à seção de Formulários
  showcaseTab?: ShowcaseTabId;
}

export interface WorkflowSectionProps {
  id?: string;
  showcaseSectionId: string;
  formsSectionId: string;
  onOpenShowcaseTab: (tab: ShowcaseTabId) => void;
}
