import {
  NotificationData,
  FormNotificationData,
  EventNotificationData,
  EventInvitationNotificationData,
  EventEntryRequestNotificationData,
  UpdateNotificationData,
  TaskNotificationData,
  PresentationNotificationData,
} from "@/features/notifications/types/notification.types";
import { presentationPath } from "@/features/presentations/constants/presentationPaths";
import { CompleteFormBuilderPaths } from "@/shared/constants/paths/app/form-builder/formBuilderPaths";
import { getEventPostEventPath, getEventViewPath } from "@/shared/constants/paths/app/event/eventPaths";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import {
  buildCurrentEventLivePath,
  LIVE_OR_VIEW_STATE,
} from "@/shared/constants/paths/app/event/currentEventLivePaths";
import { CompleteSettingsPaths } from "@/shared/constants/paths/app/settings/settingsPaths";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { CompleteEvaluationsPaths } from "@/features/evaluations/constants/evaluationPaths";

export type NotificationRoute =
  | { type: "internal"; path: string; state?: typeof LIVE_OR_VIEW_STATE }
  | { type: "external"; url: string };

const internal = (path: string): NotificationRoute => ({ type: "internal", path });

// Leva ao live; se o evento já não estiver em andamento, o layout do live redireciona para a visualização.
const liveOrView = (subKey: "DASHBOARD" | "EVALUATIONS" | "EVALUATIONS_MINE", eventId: string): NotificationRoute => ({
  type: "internal",
  path: buildCurrentEventLivePath(subKey, eventId),
  state: LIVE_OR_VIEW_STATE,
});

// Avisos do andamento do evento → aba do live que responde a eles.
const LIVE_TRIGGER_TAB: Record<string, "DASHBOARD" | "EVALUATIONS" | "EVALUATIONS_MINE"> = {
  event_started: "DASHBOARD",
  event_started_info: "DASHBOARD",
  // Prazo estendido / horário alterado (encerrado e cancelado têm popup e ficam de fora).
  event_schedule_changed: "DASHBOARD",
  event_ending_soon: "EVALUATIONS",
  evaluation_pending_reminder: "EVALUATIONS_MINE",
};

/**
 * Resolve, a partir dos IDs já presentes no `content` tipado de cada
 * notificação, para onde o clique no card deve navegar. Mapa centralizado
 * no frontend — nenhum ID novo depende do backend, e a rota pode mudar sem
 * precisar de deploy do backend (ver plano/decisão em PROGRESS).
 */
export function resolveNotificationRoute(
  notification: NotificationData,
): NotificationRoute | null {
  const { type, content } = notification.properties;

  switch (type) {
    case "form": {
      const { formId } = content as FormNotificationData;
      return internal(`${CompleteFormBuilderPaths.BUILD_FORM}/${formId}`);
    }

    case "event": {
      const { eventId, metadata } = content as EventNotificationData;
      // Andamento do evento (avaliador começou, não compareceu, sessão…): leva às avaliações do live.
      if (notification.liveOnly) return liveOrView("EVALUATIONS", eventId);
      // Evento encerrado: os resultados ficam no pós-evento.
      if (metadata?.popup === "event_closed") return internal(getEventPostEventPath(eventId));
      // Avisos de avaliação (designação, sessão abriu, lembrete, reabertura) trazem a(s) avaliação(ões) no metadata:
      // o clique leva direto a ela (ou à lista, quando são várias) em vez de à página do evento.
      const evaluationId = typeof metadata?.evaluationId === "string" ? metadata.evaluationId : null;
      const evaluationIds = Array.isArray(metadata?.evaluationIds)
        ? metadata.evaluationIds.filter((id): id is string => typeof id === "string")
        : [];
      const singleEvaluationId = evaluationId ?? (evaluationIds.length === 1 ? evaluationIds[0] : null);
      if (singleEvaluationId) {
        return internal(CompleteEvaluationsPaths.MAKE_EVALUATION.replace(":evaluationId", singleEvaluationId));
      }
      if (evaluationIds.length > 1) return internal(CompleteEvaluationsPaths.ROOT);
      const liveTab = metadata?.popup ? undefined : LIVE_TRIGGER_TAB[notification.trigger];
      if (liveTab) return liveOrView(liveTab, eventId);
      return internal(getEventViewPath(eventId));
    }

    case "event_invitation": {
      // Destinatário é quem recebeu o convite — pode ainda não ser membro,
      // então a rota mais segura é a página de visualização do evento.
      const { eventId } = content as EventInvitationNotificationData;
      return internal(getEventViewPath(eventId));
    }

    case "event_entry_request": {
      // Destinatário é sempre organizador do evento — pode acessar a área
      // de edição/gestão de convites e solicitações.
      const { eventId } = content as EventEntryRequestNotificationData;
      return internal(
        CompleteCurrentEventEditPaths.MEMBER_INVITATIONS.replace(":id", eventId),
      );
    }

    case "solicitation":
    case "account":
      // Não existe página própria de "minhas solicitações" — é em
      // Configurações > Conta que o usuário vê o reflexo do que mudou.
      return internal(CompleteSettingsPaths.ACCOUNT_MANAGEMENT);

    case "update": {
      const { changelogUrl } = content as UpdateNotificationData;
      return changelogUrl ? { type: "external", url: changelogUrl } : null;
    }

    case "task": {
      const { taskId, eventId } = content as TaskNotificationData;
      const base = eventId
        ? `${CompleteDesktopPaths.ACTIVITIES_TASKS}/eventos`
        : `${CompleteDesktopPaths.ACTIVITIES_TASKS}/meus`;
      return internal(`${base}?taskId=${taskId}`);
    }

    case "presentation": {
      const { presentationId } = content as PresentationNotificationData;
      return internal(
        presentationPath(presentationId, notification.trigger === "presentation_finished" ? "resultados" : "geral"),
      );
    }

    default:
      return null;
  }
}
