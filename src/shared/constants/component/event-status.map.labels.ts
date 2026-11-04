import { EventStatus } from "@/features/events/types/event.structure.types";

export interface EventStatusConfig {
  label: string;
  color: string;
  bg: string;
  border: string;
}

export const EVENT_STATUS_CONFIG: Record<EventStatus, EventStatusConfig> = {
  in_progress: {
    label: "Em andamento",
    color: "#059669",
    bg: "#ecfdf5",
    border: "#a7f3d0",
  },
  upcoming: {
    label: "Próximo",
    color: "#2563eb",
    bg: "#eff6ff",
    border: "#bfdbfe",
  },
  closed: {
    label: "Encerrado",
    color: "#6d4fe0",
    bg: "#f1edff",
    border: "#d9cffc",
  },
  completed: {
    label: "Concluído",
    color: "#15803d",
    bg: "#dcfce7",
    border: "#bbf7d0",
  },
  draft: {
    label: "Rascunho",
    color: "#d97706",
    bg: "#fffbeb",
    border: "#fde68a",
  },
  cancelled: {
    label: "Cancelado",
    color: "#dc2626",
    bg: "#fef2f2",
    border: "#fecaca",
  },
};

export const FORCE_ACTION_LABELS: Record<
  "publish" | "close" | "archive",
  string
> = {
  publish: "Publicar",
  close: "Encerrar",
  archive: "Arquivar",
};

export interface AppEventStatusBadgeConfig {
  label: string;
  text: string;
  bg: string;
}

// Arquivado é um eixo ortogonal ao status (não é um EventStatus) — fica de
// fora do Record acima, mesmo padrão do EventStatusBadge maior.
export const ARCHIVED_APP_EVENT_STATUS_BADGE_CONFIG: AppEventStatusBadgeConfig = {
  label: "Arquivado",
  text: "#c2410c",
  bg: "#ffedd5",
};

export const APP_EVENT_STATUS_BADGE_CONFIG: Record<
  EventStatus,
  AppEventStatusBadgeConfig
> = {
  in_progress: {
    label: "Em andamento",
    text: "#059669",
    bg: "#ecfdf5",
  },
  upcoming: {
    label: "Próximo",
    text: "#2563eb",
    bg: "#eff6ff",
  },
  closed: {
    label: "Encerrado",
    text: "#6d4fe0",
    bg: "#f1edff",
  },
  completed: {
    label: "Concluído",
    text: "#15803d",
    bg: "#dcfce7",
  },
  draft: {
    label: "Rascunho",
    text: "#d97706",
    bg: "#fffbeb",
  },
  cancelled: {
    label: "Cancelado",
    text: "#dc2626",
    bg: "#fef2f2",
  },
};
