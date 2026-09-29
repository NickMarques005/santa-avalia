import { EventStatus } from "@/features/events/types/event.structure.types";

export interface EventStatusConfig {
  label: string;
  color: string;
  bg: string;
  border: string;
  dot: string;
}

export const EVENT_STATUS_CONFIG: Record<EventStatus, EventStatusConfig> = {
  in_progress: {
    label: "Em andamento",
    color: "#059669",
    bg: "#ecfdf5",
    border: "#a7f3d0",
    dot: "#10b981",
  },
  upcoming: {
    label: "Próximo",
    color: "#2563eb",
    bg: "#eff6ff",
    border: "#bfdbfe",
    dot: "#3b82f6",
  },
  completed: {
    label: "Concluído",
    color: "#6b7280",
    bg: "#f3f4f6",
    border: "#e5e7eb",
    dot: "#9ca3af",
  },
  draft: {
    label: "Rascunho",
    color: "#d97706",
    bg: "#fffbeb",
    border: "#fde68a",
    dot: "#f59e0b",
  },
  cancelled: {
    label: "Cancelado",
    color: "#dc2626",
    bg: "#fef2f2",
    border: "#fecaca",
    dot: "#ef4444",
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
  dot: string;
}

// Arquivado é um eixo ortogonal ao status (não é um EventStatus) — fica de
// fora do Record acima, mesmo padrão do EventStatusBadge maior.
export const ARCHIVED_APP_EVENT_STATUS_BADGE_CONFIG: AppEventStatusBadgeConfig = {
  label: "Arquivado",
  text: "#5c4423",
  bg: "#fdf6e9",
  dot: "#b8894a",
};

export const APP_EVENT_STATUS_BADGE_CONFIG: Record<
  EventStatus,
  AppEventStatusBadgeConfig
> = {
  in_progress: {
    label: "Em andamento",
    text: "#059669",
    bg: "#ecfdf5",
    dot: "#10b981",
  },
  upcoming: {
    label: "Próximo",
    text: "#2563eb",
    bg: "#eff6ff",
    dot: "#3b82f6",
  },
  completed: {
    label: "Concluído",
    text: "#6b7280",
    bg: "#f3f4f6",
    dot: "#9ca3af",
  },
  draft: {
    label: "Rascunho",
    text: "#d97706",
    bg: "#fffbeb",
    dot: "#f59e0b",
  },
  cancelled: {
    label: "Cancelado",
    text: "#dc2626",
    bg: "#fef2f2",
    dot: "#ef4444",
  },
};
