import type { NotificationData } from "@/features/notifications/types/notification.types";
import type { EventSocketUpdatePayload } from "@/features/events/types/event.update.types";
import type { EventPresenceUpdatePayload } from "@/features/events/types/event.presence.types";
import type { EventProgressSocketPayload } from "@/features/events/types/event.live.progress.types";
import type { ReportStatus } from "@/features/reports/types/report.types";
import type {
  CollabAnnouncePayload,
  CollabPresencePayload,
  CollabStopPayload,
} from "@/shared/types/collaboration/collaboration.types";

// Eventos que o servidor envia ao cliente
export interface ServerToClientEvents {
  // Notificações
  "notification:new": (notification: NotificationData) => void;

  // Form builder - awareness de colaboração
  "form:awareness": (data: FormAwarenessData) => void;

  // Form builder — snapshot de "Sessões de Edição Ativas" (quantos forms
  // distintos têm alguém editando agora, toda a plataforma), rebroadcastado
  // sempre que form:join/form:leave muda a contagem. Consumido pelo banner
  // do Form Builder overview pra atualizar sem esperar refetch.
  "form-builder:stats:update": (payload: FormBuilderStatsUpdatePayload) => void;

  // Avaliação - scores consolidados em tempo real
  "evaluation:update": (data: EvaluationUpdateData) => void;

  // Evento — broadcast de mutações na room event:{id}, discriminado por payload.kind
  "event:update": (payload: EventSocketUpdatePayload) => void;

  // Evento — snapshot completo de presença (quem está online) na room event:{id}
  "presence:update": (payload: EventPresenceUpdatePayload) => void;

  // Evento em andamento (Fase 3) — snapshot agregado do andamento das avaliações, coalescido pelo backend
  // (no máx. 1 a cada 2 s por evento) na room event:{id}.
  "event:progress": (payload: EventProgressSocketPayload) => void;

  // Colaboração — snapshot de quem está mexendo em quê agora, genérico por
  // domínio (sessions, resources, members, settings...), na mesma room
  // event:{id} (sem sala própria).
  "collab:presence": (payload: CollabPresencePayload) => void;

  // Relatórios — status de geração na room report:{reportId}
  // (progress/RDN-reports-backend-requests.md §7).
  "report:update": (payload: ReportSocketUpdatePayload) => void;
}

// Eventos que o cliente envia ao servidor
export interface ClientToServerEvents {
  // Notificações — sem `userId`: a sala vem da sessão autenticada do socket.
  subscribeNotifications: () => void;

  // Form builder — presença de sessão de edição (banner "Sessões de Edição
  // Ativas"). Sem `userId`: o servidor resolve a identidade a partir do
  // socket autenticado, nunca confia no payload do cliente pra isso.
  "form:join": (data: { formId: string }) => void;
  "form:leave": (data: { formId: string }) => void;

  // Avaliação
  "evaluation:join": (data: { projectId: string; eventId: string }) => void;
  "evaluation:leave": (data: { projectId: string }) => void;

  // Evento — entra/sai da room event:{id}
  subscribeEvent: (eventId: string) => void;
  unsubscribeEvent: (eventId: string) => void;

  // Colaboração — anuncia início/fim de uma ação pontual (drag, edição de
  // campo) pra sinalizar aos outros clientes na mesma room. Reaproveita a
  // room event:{id} já existente (via subscribeEvent) — não precisa de
  // join/leave própria.
  "collab:announce": (payload: CollabAnnouncePayload) => void;
  "collab:stop": (payload: CollabStopPayload) => void;

  // Relatórios — entra/sai da room report:{reportId}
  subscribeReport: (reportId: string) => void;
  unsubscribeReport: (reportId: string) => void;
}

export interface AwarenessUser {
  userId: string;
  name: string;
  avatar?: string;
}

export interface FormAwarenessData {
  formId: string;
  activeUsers: AwarenessUser[];
}

export interface FormBuilderStatsUpdatePayload {
  buildingNowCount: number;
}

export interface EvaluationUpdateData {
  projectId: string;
  scores: Record<string, number>;
  updatedBy: string;
}

// Confirmado contra a implementação real do backend (auditoria em
// progress/PROGRESS.md §24): nunca carrega downloadUrl — nem null. O
// cliente sempre busca o link em GET /reports/:id/download depois de ver
// status "ready"/"persisted" aqui.
export interface ReportSocketUpdatePayload {
  reportId: string;
  status: ReportStatus;
  errorMessage?: string | null;
  updatedAt: string;
}
