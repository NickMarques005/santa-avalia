import {
  ProjectGroupMember,
  ProjectStatus,
} from "@/features/projects/types/project.types";
import { DisciplineItem } from "../discipline/discipline.types";
import { WithAudit } from "@/shared/types/audit/audit.types";

interface EditProjectItemBase {
  id: string;
  name: string;
  description?: string | null;
  avatarUrl?: string;
  status?: ProjectStatus;
  isPublished: boolean;
  submissionDate?: string | null;
  groupMembers: ProjectGroupMember[];
  compactDisciplines?: DisciplineItem[];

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
