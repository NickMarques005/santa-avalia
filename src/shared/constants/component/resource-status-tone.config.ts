// Paleta única de tons pra badges de status de recurso — mesma base de cor do EventStatusBadge/AppEventStatusBadge, pra "concluído" cair sempre no mesmo tom entre recursos.
export type ResourceStatusTone =
  | "info"
  | "success"
  | "neutral"
  | "warning"
  | "danger"
  | "archived";

export interface ResourceStatusToneColors {
  text: string;
  bg: string;
  dot: string;
}

export const resourceStatusToneColors: Record<ResourceStatusTone, ResourceStatusToneColors> = {
  info: { text: "#2563eb", bg: "#dbe9fb", dot: "#3b82f6" },
  success: { text: "#0ca172", bg: "#dafce0", dot: "#10b981" },
  neutral: { text: "#6b7280", bg: "#e1eafc", dot: "#9ca3af" },
  warning: { text: "#d97706", bg: "#faf2d2", dot: "#f59e0b" },
  danger: { text: "#dc2626", bg: "#f8dede", dot: "#ef4444" },
  archived: { text: "#5c4423", bg: "#fbecd2", dot: "#b8894a" },
};

export interface ResourceStatusEntry {
  label: string;
  tone: ResourceStatusTone;
}
