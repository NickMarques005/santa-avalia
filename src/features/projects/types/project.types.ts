import { WithAudit } from "../../../shared/types/audit/audit.types";
import { DisciplineItem } from "../../disciplines/types/discipline.types";
import { DynamicImage } from "../../../shared/types/features/image/image.types";

// Ciclo de vida do projeto no dia do evento — deveria ser derivado do
// agregado das Evaluations vinculadas a ele, nunca setado manualmente. NA
// PRÁTICA, HOJE, `Evaluation` não existe de verdade no backend: o campo é
// persistido com `default: "scheduled"` e nunca recalculado (stub), então
// todo projeto carrega "scheduled" pra sempre, publicado ou não. Não usar
// pra badge/filtro de "Agendado" — isso é `isScheduled` agora (ver abaixo).
// Mantido só como placeholder até a Tarefa 4 (Evaluations) implementar o
// cálculo real.
//
//   scheduled     → nenhuma Evaluation iniciada, dentro do prazo
//   in_progress   → ao menos 1 Evaluation com status "in_progress" agora
//   incomplete    → 0 < completed < N (algumas avaliações feitas, faltam outras)
//   presented     → completed === N (todas as avaliações esperadas concluídas)
//   not_presented → prazo passou e nenhuma Evaluation foi iniciada
//
// "draft" NÃO existe mais aqui — ele virou o campo `isPublished` (ver abaixo),
// que controla se o projeto ainda pode ser editado livremente ou se a
// configuração (disciplinas/formulários/avaliadores) já está travada.
export type ProjectStatus =
  | "scheduled"
  | "in_progress"
  | "incomplete"
  | "presented"
  | "not_presented";

export type ProjectImage = DynamicImage;

/** Membro do grupo */
export interface ProjectGroupMember {
  id: string;
  name: string;
  email?: string | null;
  ra?: string | null; // registro acadêmico (caso necessário)
  avatar?: string | null;
  // publicId do Cloudinary — necessário pro backend mover de temp/ pra
  // definitivo e limpar o avatar anterior ao substituir/remover.
  avatarImageId?: string | null;
  isLeader?: boolean;
}

/** Campos básicos do projeto */
export interface ProjectBase {
  id: string;
  name: string;
  image?: ProjectImage;
  description?: string | null;
  groupMembers: ProjectGroupMember[];
  formIds?: string[]; // forms aplicados ao projeto
  eventId: string; // evento
  disciplineIds?: string[]; // disciplinas relacionadas
  totalGrade?: number | null;

  // Trava de edição — enquanto false (rascunho), disciplinas/formulários/
  // avaliadores podem ser livremente adicionados, removidos e reestruturados.
  // Quando true, a configuração vira snapshot: mudanças de alto risco
  // (remover/reestruturar algo com Evaluation "completed" vinculada) passam
  // a exigir despublicar o projeto — ou, durante o evento, um override de
  // emergência feito por organizador/admin.
  isPublished: boolean;
  publishedAt?: string | null;

  // Definição real de "Agendado" hoje: publicado + ao menos 1
  // FormAssignment com sessão designada (ProjectSessionAssignment),
  // computado no backend (ver listProjectsService/getProjectByIdService).
  // Independente de `status`, que continua fake até a Tarefa 4.
  isScheduled?: boolean;

  status?: ProjectStatus;
  submissionDate?: string | null; // ISO string
  compactDisciplines?: DisciplineItem[];
  evaluationIds?: string[];
  avatarUrl?: string;
}

export interface ProjectComputedFields {
  avgGrade?: number | null;
  evaluationsCount?: number;
  pendingEvaluationsCount?: number;
  attachmentsCount?: number;
  commentsCount?: number;
  formCount?: number;
  disciplineCount?: number;
  nextPresentationAt?: string | null; // ISO
}

/** Projeto com audit (createdAt/updatedAt) */
export type Project = WithAudit<ProjectBase>;