import {
  buildProjectFormLinksPath,
  getCompleteResourcePath,
} from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import type { EventReadinessFixTarget } from "@/features/events/types/event.readiness.types";

// Rótulo do botão "corrigir" de cada pendência (o backend só diz ONDE corrigir — `meta.fixTarget`;
// a rota e o texto são decisão do front).
export const READINESS_FIX_LABEL: Record<EventReadinessFixTarget, string> = {
  info: "Ir para Informações",
  members: "Ir para Membros",
  projects: "Ir para Projetos",
  forms: "Ir para Formulários",
  form_assignments: "Ir para Vínculos",
  sessions: "Ir para Sessões",
  settings: "Ir para Configurações",
};

export function getReadinessFixPath(eventId: string, target: EventReadinessFixTarget): string {
  switch (target) {
    case "info":
      return CompleteCurrentEventEditPaths.INFO.replace(":id", eventId);
    case "members":
      return CompleteCurrentEventEditPaths.MEMBERS.replace(":id", eventId);
    case "projects":
      return getCompleteResourcePath(eventId, "PROJECTS");
    case "forms":
      return getCompleteResourcePath(eventId, "FORMS");
    case "form_assignments":
      return buildProjectFormLinksPath(eventId);
    case "sessions":
      return CompleteCurrentEventEditPaths.SESSIONS.replace(":id", eventId);
    case "settings":
      return CompleteCurrentEventEditPaths.SETTINGS.replace(":id", eventId);
  }
}
