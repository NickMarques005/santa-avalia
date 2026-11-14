import type { Presentation } from "@/features/presentations/types/presentation.types";

export interface PresentationGeneralParticipantsPanelProps {
  participants: NonNullable<Presentation["participants"]>;
  creatorId?: string;
  // Sem ele, o link "Gerenciar" não aparece (sem permissão ou encerrada).
  onManage?: () => void;
}
