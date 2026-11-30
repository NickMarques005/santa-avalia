import type { LiveEventProjectItem } from "@/features/events/types/event.live.project.types";

export type LiveProjectCardAction = "open" | "evaluations" | "manage" | "noShow";

export interface LiveEventProjectCardProps {
  project: LiveEventProjectItem;
  onClick?: (project: LiveEventProjectItem) => void;
  // Menu do hover; sem handler o card fica sem menu.
  onAction?: (action: LiveProjectCardAction, project: LiveEventProjectItem) => void;
  // Libera "Gerenciar projeto" (detalhe em Recursos).
  canManage?: boolean;
  // Libera "Marcar grupo como não compareceu" (quando o projeto permite — `project.canMarkNoShow`).
  canManageEvaluations?: boolean;
  className?: string;
}
