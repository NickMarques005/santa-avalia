import {
  ProjectGroupMember,
  ProjectStatus,
} from "@/features/projects/types/project.types";
import { WithAudit } from "@/shared/types/audit/audit.types";
import { FormStatus } from "@/features/form/types/form.types";
import { AcademicResponsible, DisciplineItem } from "@/features/disciplines/types/discipline.types";
import { AttentionMessage } from "@/shared/types/ui/attentionMessage.types";
import type { ProjectPublishReadiness } from "@/features/projects/helpers/computeProjectPublishReadiness.helper";

interface EditProjectItemBase {
  id: string;
  name: string;
  description?: string | null;
  avatarUrl?: string;
  status?: ProjectStatus;
  // Ver ProjectBase.isScheduled (project.types.ts) — real definição de
  // "Agendado" hoje (publicado + sessão designada), computada no backend.
  isScheduled?: boolean;
  // Avaliação (não descartada) em andamento/pausada/concluída, computado no backend. Com isso o projeto
  // não pode ser excluído (só arquivado) — ver events/helpers/resourceLockReasons.helper.ts.
  hasStartedEvaluations?: boolean;
  isPublished: boolean;
  submissionDate?: string | null;
  groupMembers: ProjectGroupMember[];
  compactDisciplines?: DisciplineItem[];

  // Derivado de attentionReasons (computeProjectAttentionMessages.helper.ts):
  // sem vínculo, form vinculado não publicado, vínculo restrito sem avaliador. Alimenta o
  // HoverManyInfoIconWrap na tabela/grid e o filtro "Em atenção".
  attentionMessages?: AttentionMessage[];

  // Vem do backend (listagem por evento): por que o projeto está "Em atenção". Vazio = sem pendência.
  attentionReasons?: { code: "no-form" | "unpublished-form" | "restricted-no-evaluator"; message: string }[];

  // Derivado client-side (useEventProjectsPublishability) a partir dos vínculos do evento — decide se
  // "Publicar" (linha e publicação em lote) fica liberado e o motivo quando não. Só UX; o backend
  // revalida.
  publishReadiness?: ProjectPublishReadiness;

  // Índices crus de id (não confundir com compactDisciplines/formCount,
  // que são pra exibição) — necessários pros painéis de vínculo (anexar
  // disciplina, vincular formulário) saberem o que já está vinculado sem
  // precisar carregar o detalhe completo de cada projeto da lista.
  disciplineIds?: string[];
  formIds?: string[];

  // computed fields, resolvidos pelo backend — nunca arrays de ids crus
  avgGrade?: number | null;
  disciplineCount?: number;
  formCount?: number;
  evaluationsCount?: number;
  pendingEvaluationsCount?: number;
  attachmentsCount?: number;

  // ─────────────────────────────────────────────────────────────────
  // NOTA TÉCNICA PARA BACKEND — consistência entre os 3 agregados abaixo
  // ─────────────────────────────────────────────────────────────────
  // Os três campos evaluationsCount / pendingEvaluationsCount / presentedCount
  // precisam somar exatamente evaluationsCount, sempre. Isso só é verdade se
  // "pendente" e "apresentado" forem definidos pelo mesmo critério combinado
  // (status + comparação de scheduledAt com "agora"), não por status sozinho.
  //
  // Armadilha: se presentedCount filtrar só por status IN ('completed','no_show'),
  // uma Evaluation com status "available" cujo scheduledAt já passou (ninguém
  // preencheu a tempo) não entra em presentedCount (status não bate) nem
  // deveria continuar contando como "pendente no prazo" em pendingEvaluationsCount
  // (o horário já venceu — é diferente de "ainda dentro do prazo"). Sem tratar
  // esse caso, a soma dos dois fica menor que evaluationsCount e o furo é
  // silencioso (nenhum erro, só números que não fecham).
  //
  // Definição correta, com os dois critérios combinados:
  //   presentedCount = COUNT WHERE
  //     status IN ('completed','no_show')
  //     OR (status IN ('available','in_progress','paused') AND scheduledAt < now)
  //     // horário marcado já passou, independente de status — "já era hora
  //     // de acontecer", não "alguém preencheu"
  //
  //   pendingEvaluationsCount = COUNT WHERE
  //     status NOT IN ('completed','no_show')
  //     AND (scheduledAt IS NULL OR scheduledAt >= now)
  //     // ainda não aconteceu E ainda dentro do prazo (ou sem prazo definido)
  //
  //   evaluationsCount = pendingEvaluationsCount + presentedCount  (sempre, por construção)
  //
  // Agregados de agendamento (mesma tabela Evaluation, campo scheduledAt,
  // que é snapshot copiado de FormAssignedEvaluator.scheduledAt na publicação
  // do evento — ver evaluation.types.ts e form-assigned-evaluator.types.ts):
  //   nextScheduledEvaluationAt = MIN(scheduledAt) WHERE scheduledAt > now
  //     AND status NOT IN ('completed','no_show')
  //   lastPresentedAt = MAX(scheduledAt) WHERE status IN ('completed','no_show')
  //     OR scheduledAt < now
  //
  // Substitui o antigo nextPresentationAt, que assumia uma única data por
  // projeto; um projeto pode ter N Evaluations com N horários distintos
  // (múltiplos formulários, múltiplos avaliadores, cada um com seu horário).
  nextScheduledEvaluationAt?: string | null;
  presentedCount?: number;
  lastPresentedAt?: string | null;
}

export type EditProjectItem = WithAudit<EditProjectItemBase>;

// ─────────────────────────────────────────────────────────────────────
// Tipos de detalhe — só carregados na página de visualização do projeto
// (GET /events/:eventId/projects/:projectId), nunca numa listagem paginada.
// ─────────────────────────────────────────────────────────────────────

export interface ProjectDisciplineLink {
  id: string;
  name: string;
  avatarUrl?: string;
  isTemplate?: boolean;
  academicResponsibles: AcademicResponsible[];
}

export interface ProjectAttachment {
  id: string;
  name: string;
  url: string;
  sizeLabel?: string;
  uploadedAt?: string;
}

export interface ProjectActivityLogEntry {
  id: string;
  message: string;
  actorName?: string;
  actorAvatarUrl?: string;
  createdAt: string;
}

// Formulário anexado ao projeto — resumo suficiente pra renderizar o card
// de "Formulários anexados" sem precisar carregar o EditFormDetail inteiro.
export interface ProjectFormAttachment {
  id: string;
  title: string;
  status: FormStatus;
  isPublished: boolean;
  responsesCount?: number;
  formSnapshotUrl?: string;
}

// Estende o item de lista com o que só faz sentido carregar sob demanda:
// descrição completa, lista cheia de disciplinas vinculadas (não só o
// preview compacto de EditProjectItem.compactDisciplines), formulários
// anexados, anexos e atividade recente.
export type EditProjectDetail = EditProjectItem & {
  fullDescription?: string;
  // Não confiar nesse campo vindo populado do GET de detalhe — não há
  // confirmação de que o backend hidrata isso (ver
  // progress/RDN-3D-linked-resources-compact-endpoints.md). EditProjectDetailPage
  // resolve as disciplinas vinculadas por conta própria, buscando
  // disciplineIds via useListEventDisciplines({ ids }).
  disciplines?: ProjectDisciplineLink[];
  forms?: ProjectFormAttachment[];
  attachments?: ProjectAttachment[];
  recentActivity?: ProjectActivityLogEntry[];
};

// Join client-side de FormAssignment (peso/modo de acesso/avaliadores) com
// os campos de exibição do form (título/status/snapshot) — FormAssignment
// só carrega formId, não tem esses campos embutidos, então
// mapFormAssignmentsToProjectFormAssignmentView cruza com a listagem de
// forms do evento (useListEventForms) por id. Substitui
// ProjectFormAttachment em ProjectFormsSection (que não tinha noção de
// FormAssignment nenhuma).
export interface ProjectFormAssignmentView {
  assignmentId: string;
  formId: string;
  formTitle: string;
  formStatus: FormStatus;
  formSnapshotUrl?: string;
  accessMode: "restricted" | "open";
  relativeWeight?: number | null;
  gradedEvaluatorsCount: number;
  gradedEvaluators: { userId: string; name: string; avatarUrl?: string }[];
}
