import { AcademicEvent } from "../../../shared/types/event/event.types";
import { EventPeriod } from "@/shared/types/common/period/period.types";

// Payload de PATCH /events/:id/info — nomes de location divergem de propósito do
// tipo de domínio EventLocation (latitude/longitude): o backend espera lat/lng.
// O rename acontece só na borda, em mapEditEventInfoFormToPayload.
export interface UpdateEventLocationPayload {
  name?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
}

// null limpa a referência da imagem no evento (e libera o asset no Cloudinary).
export type UpdateEventImagePayload = { url: string; imageId: string | null } | null;

// Mesmo shape de EventPeriod — todos os campos opcionais no PATCH parcial.
export type UpdateEventPeriodPayload = Partial<EventPeriod>;

export interface UpdateEventInfoPayload {
  name?: string;
  shortDescription?: string;
  description?: string;
  period?: UpdateEventPeriodPayload;
  location?: UpdateEventLocationPayload;
  image?: UpdateEventImagePayload;
}

// Kinds discriminados na room event:{id} — só "info" tem emissor no backend por
// enquanto; os demais chegam nas próximas tarefas (1.2/1.3/1.4).
export type EventSocketKind =
  | "info"
  | "member"
  | "resource"
  | "settings"
  | "lifecycle"
  | "activity"
  | "task";

export interface EventInfoSocketPayload {
  kind: "info";
  eventId: string;
  updatedAt: string;
  updatedById: string;
  event: AcademicEvent;
}

// Contrato ÚNICO de subtypes de ciclo de vida — espelha `EventLifecycleSubType` do backend
// (event.socket.types.ts). `started`/`closed` já são emitidos pelo agendador (`completed` = promoção automática a concluído); `cancelled`/
// `extended`/`rescheduled` ficam declarados para os controles manuais das Fases 2–3.
export type EventLifecycleSubType =
  | "published"
  | "unpublished"
  | "started"
  | "closed"
  | "completed"
  | "cancelled"
  | "reopened"
  | "extended"
  | "rescheduled"
  | "results_published"
  | "results_unpublished"
  | "archived"
  | "unarchived"
  | "deleted";

export interface EventLifecycleSocketPayload {
  kind: "lifecycle";
  subType: EventLifecycleSubType;
  eventId: string;
  updatedAt: string;
  // "system" quando a transição veio do agendador (started/completed), não de um usuário.
  updatedById: string;
  // ausente quando subType === "deleted" — o front redireciona pra fora do
  // evento nesse caso, não precisa do documento atualizado.
  event?: AcademicEvent;
  // só em "published": agenda criada (início/fim), para outra aba/usuário mostrar sem refetch.
  schedule?: import("./event.readiness.types").EventPublishSchedule;
}

export interface EventSettingsSocketPayload {
  kind: "settings";
  // grupos de topo alterados nesse PATCH (RDN 1.3) — usado como base pra uma
  // futura invalidação seletiva; por ora o merge no client é sempre "settings"
  // inteiro, então groups fica disponível mas não é obrigatório consumir.
  groups: string[];
  eventId: string;
  updatedAt: string;
  updatedById: string;
  event: AcademicEvent;
}

export type EventMemberSocketSubType =
  | "entry_request_created"
  | "entry_request_resolved"
  | "entry_invite_sent"
  | "entry_invite_resolved"
  | "member_added"
  | "member_removed"
  | "organizer_assigned"
  | "organizer_unassigned";

export interface EventMemberSocketPayload {
  kind: "member";
  subType: EventMemberSocketSubType;
  eventId: string;
  updatedAt: string;
  updatedById: string;
  memberId?: string;
  invitationId?: string;
  // presente na maioria dos subtypes (traz organizerIds/memberIds atualizados);
  // não depender dele pra invalidação — a lista de membros/convites é
  // refeita via query invalidation, não merge de cache.
  event?: AcademicEvent;
}

// RDN Tarefa 3 — cobre CRUD de projetos/disciplinas/forms/form-assignments
// (e, futuramente, occurrence). "discipline" é o único resourceType com
// emissor tratado no frontend por enquanto; os demais chegam nas próximas
// fases (Forms/Projetos/FormAssignment).
export type EventResourceType =
  | "discipline"
  | "form"
  | "project"
  | "form_assignment"
  | "occurrence"
  | "session"
  | "evaluation"
  | "task";

export type EventResourceSubType =
  | "discipline_created"
  | "discipline_updated"
  | "discipline_deleted"
  | "form_created"
  | "form_updated"
  | "form_deleted"
  | "form_published"
  | "form_archived"
  | "form_restored"
  // Revisão do form publicado (edição durante o evento).
  | "form_revision_opened"
  | "form_revision_draft_updated"
  | "form_revision_discarded"
  | "form_revised"
  | "project_created"
  | "project_updated"
  | "project_deleted"
  | "project_published"
  | "project_unpublished"
  | "project_status_changed"
  | "form_assignment_created"
  | "form_assignment_updated"
  | "form_assignment_deleted"
  | "occurrence_projects_assigned"
  | "session_updated"
  | "session_assignment_changed"
  | "sessions_regenerated"
  | "evaluation_status_changed"
  // Fase 3a-1 — emitidos pelo backend para resourceType "evaluation"; `data` = resumo de andamento
  // (sem respostas/nota). A avaliação completa só vai ao avaliador (`evaluation:updated`, room pessoal).
  | "evaluation_answers_saved"
  | "evaluation_submitted"
  | "evaluation_locked"
  | "evaluation_unlocked"
  | "evaluation_no_show"
  | "evaluation_no_show_undone"
  // Vínculo aberto: pegou / desistiu da vaga.
  | "evaluation_claimed"
  | "evaluation_released"
  // Fase 4a — reabrir (unlock de avaliação enviada/ausente) e descartar/restaurar da consolidação.
  | "evaluation_reopened"
  | "evaluation_discarded"
  | "evaluation_discard_restored"
  // Nota recalculada por uma revisão do formulário.
  | "evaluation_rescored"
  | "evaluation_timer_updated"
  | "task_created"
  | "task_updated"
  | "task_status_changed"
  | "task_completed"
  | "task_deleted"
  | "task_assigned";

export interface EventResourceSocketPayload {
  kind: "resource";
  subType: EventResourceSubType;
  resourceType: EventResourceType;
  resourceId: string;
  eventId: string;
  updatedAt: string;
  updatedById: string;
  // presente na maioria dos subtypes (ausente em "*_deleted") — não depender
  // dele pra invalidação, listas em página são refeitas via query
  // invalidation, não merge de cache (mesmo padrão do kind "member").
  data?: unknown;
}

/**
 * `kind: "task"` — conquistas do checklist automático de progresso do evento
 * (EventMainTask, `useGetEventProgress`/`EventMainTasksSection`). Sem
 * relação com `resourceType:"task"` acima, que é CRUD de tarefa manual
 * (ManualTask) — famílias separadas, mesmo slot de `kind` reservado desde
 * sempre (ver comentário de `EventSocketKind`).
 */
export type EventMainTaskSocketSubType = "main_task_completed" | "main_task_phase_completed";

export type EventMainTaskSocketData =
  | { key: string } // EventMainTaskKey — string aqui pra não acoplar a event-task.types
  | { phase: number; nextPhase: number | null };

export interface EventMainTaskSocketPayload {
  kind: "task";
  subType: EventMainTaskSocketSubType;
  eventId: string;
  updatedAt: string;
  updatedById: string;
  data: EventMainTaskSocketData;
}

// União solta para os kinds ainda não implementados — permite switch/default
// sem quebrar em tipo desconhecido quando eles começarem a chegar.
export type EventSocketUpdatePayload =
  | EventInfoSocketPayload
  | EventLifecycleSocketPayload
  | EventSettingsSocketPayload
  | EventMemberSocketPayload
  | EventResourceSocketPayload
  | EventMainTaskSocketPayload
  | {
      kind: Exclude<
        EventSocketKind,
        "info" | "lifecycle" | "settings" | "member" | "resource" | "task"
      >;
      eventId: string;
      updatedAt: string;
      updatedById: string;
      [key: string]: unknown;
    };
