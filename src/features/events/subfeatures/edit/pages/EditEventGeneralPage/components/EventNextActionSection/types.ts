import type { IconType } from "react-icons";
import type { AcademicEvent } from "@/shared/types/event/event.types";
import type {
  EventReadinessFixTarget,
  EventReadinessIssue,
} from "@/features/events/types/event.readiness.types";

export interface EventNextActionSectionProps {
  event: AcademicEvent;
}

// Cada chave é uma "forma" que a seção assume ao longo da vida do evento.
export type NextActionKey =
  | "publish"
  | "manage_resources"
  | "follow_evaluations"
  | "close_event"
  | "publish_results"
  | "journey_completed"
  | "duplicate_event"
  | "reopen_event";

// Tom visual da seção (cor de acento + fundo)
export type NextActionTone = "brand" | "success" | "warning" | "neutral";

export interface NextActionCta {
  label: string;
  icon: IconType;
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
  // Por que o botão está desabilitado (tooltip nativo)
  disabledReason?: string;
}

export interface NextActionPending {
  id: string;
  label: string;
  // "blocker" impede a ação; "warning" é só uma sugestão
  severity: "blocker" | "warning";
  // Leva o usuário pra onde a pendência se resolve
  onResolve?: () => void;
}

// Fato curto de contexto (prazo, contagem, data) — preenche o card quando não há pendências
export interface NextActionHighlight {
  id: string;
  icon: IconType;
  label: string;
  value: string;
}

export interface EventNextAction {
  key: NextActionKey;
  // Rótulo acima do título; padrão "Próxima ação" (a jornada concluída não tem próxima ação).
  eyebrow?: string;
  tone: NextActionTone;
  icon: IconType;
  title: string;
  description: string;
  highlights: NextActionHighlight[];
  cta: NextActionCta | null;
  pendingsTitle: string | null;
  pendings: NextActionPending[];
}

// Entrada pura do resolver — tudo que decide qual forma a seção assume. O hook
// monta isso a partir dos contextos; o resolver não conhece React.
export interface NextActionInput {
  event: AcademicEvent;
  now: number;
  // Total real de projetos (API) — `event.projectIds` nunca é preenchido no back.
  projectCount: number;
  permissions: {
    canPublish: boolean;
    canManageResources: boolean;
    canDuplicate: boolean;
  };
  publication: {
    // O backend já respondeu a prontidão — antes disso não dá pra afirmar nada
    isReadinessLoaded: boolean;
    blockers: EventReadinessIssue[];
    warnings: EventReadinessIssue[];
    isPublishing: boolean;
  };
  lifecycle: {
    isDuplicating: boolean;
    isReopening: boolean;
  };
}

export interface NextActionHandlers {
  publish: () => void;
  duplicate: () => void;
  reopen: () => void;
  goToResources: () => void;
  goToPostEvent: () => void;
  goToLive: () => void;
  goToReadinessFix: (target: EventReadinessFixTarget) => void;
}
