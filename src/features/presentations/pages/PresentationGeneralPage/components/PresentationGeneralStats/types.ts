import type { Presentation, PresentationProject } from "@/features/presentations/types/presentation.types";
import type { PresentationOverview } from "../../hooks/usePresentationOverview";

export interface PresentationGeneralStatsProps {
  presentation: Presentation;
  projects: PresentationProject[];
  overview: PresentationOverview;
  canEdit: boolean;
  canEditStructure: boolean;
  onAddProject: () => void;
  onLinkForms: () => void;
  onManageParticipants: () => void;
  onEditPeriod: () => void;
}
