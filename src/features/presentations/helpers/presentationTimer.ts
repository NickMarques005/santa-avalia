import type { Presentation } from "@/features/presentations/types/presentation.types";

/** Minutos do cronômetro por projeto, só com a apresentação em andamento; null = sem cronômetro agora. */
export const presentationTimerMinutes = (presentation: Presentation | null | undefined): number | null =>
  presentation?.status === "in_progress" ? (presentation.settings?.evaluation?.projectTimerMinutes ?? null) : null;

/** No modo "um projeto por vez", só o da vez pode ter o cronômetro correndo (o servidor também barra). */
export const timerStartBlockedReason = (presentation: Presentation, projectId: string): string | null =>
  presentation.settings?.evaluation?.mode === "sequential" && presentation.currentProjectId !== projectId
    ? "Só o projeto da vez pode ter o cronômetro correndo."
    : null;
