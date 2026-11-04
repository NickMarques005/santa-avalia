export interface ActivityColorTint {
  bg: string;
  text: string;
}

export const activityEntityColorMap: Record<string, ActivityColorTint> = {
  "event-info": { bg: "#fee2e2", text: "#b91c1c" },
  project: { bg: "#fce7f3", text: "#db2777" },
  evaluation: { bg: "#fef3c7", text: "#b45309" },
  form: { bg: "#ede9fe", text: "#7c3aed" },
  "form-builder": { bg: "#ede9fe", text: "#7c3aed" },
  report: { bg: "#ffedd5", text: "#c2410c" },
  member: { bg: "#dcfce7", text: "#16a34a" },
  "manage-user": { bg: "#dcfce7", text: "#16a34a" },
  config: { bg: "#f3f4f6", text: "#4b5563" },
  "event-settings": { bg: "#f3f4f6", text: "#4b5563" },
  resource: { bg: "#e0f2fe", text: "#0369a1" },
  task: { bg: "#dcfce7", text: "#15803d" },
  system: { bg: "#e2e8f0", text: "#334155" },
  notification: { bg: "#ffe4e6", text: "#be123c" },
  user: { bg: "#ccfbf1", text: "#0f766e" },
};

export const activityDefaultColorTint: ActivityColorTint = {
  bg: "#f3f4f6",
  text: "#4b5563",
};

// Cor de destaque (borda + dot) de cards de EventActivity não lidos —
// alterna entre vermelho (puxando pro roxo) e azul por card, em vez de usar
// sempre a mesma cor fixa (ver getActivityUnreadAccent).
export type ActivityUnreadAccent = "rose" | "blue";

export const ACTIVITY_UNREAD_ACCENT_COLOR: Record<ActivityUnreadAccent, string> = {
  // Mesmo vermelho já usado pelo unread de MyActivityGridCard/ListCard —
  // mantém consistência entre os dois conjuntos de cards de atividade.
  rose: "#ef4444",
  blue: "#2563eb",
};

/**
 * Hash estável por `id` (não por posição na lista) — a mesma activity sempre
 * cai na mesma cor, independente de reordenar/paginar/filtrar a listagem.
 */
export function getActivityUnreadAccent(id: string): ActivityUnreadAccent {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) % 2 === 0 ? "rose" : "blue";
}
