import { WithAudit } from "../../../shared/types/audit/audit.types";
import { DisciplineItem } from "../../disciplines/types/discipline.types";
import { DynamicImage } from "../../../shared/types/features/image/image.types";

// Situação do projeto frente às avaliações — calculada pelo backend a partir
// das avaliações vinculadas a ele (cada avaliador de cada vínculo conta como 1).
// Só vem preenchida nas listagens/detalhe de projeto de um evento.
//
//   scheduled     - nenhuma avaliação iniciada (evento ainda aberto)
//   in_progress   - alguma avaliação iniciada ou concluída, faltam outras (evento aberto)
//   evaluated     - todas as avaliações esperadas foram concluídas
//   incomplete    - evento encerrado com só parte das avaliações concluída
//   not_evaluated - evento encerrado sem nenhuma avaliação concluída
//
// "draft" não existe aqui — ele é o campo `isPublished` (ver abaixo), que
// controla se o projeto ainda pode ser editado livremente ou se a
// configuração (disciplinas/formulários/avaliadores) já está travada.
export type ProjectStatus =
  | "scheduled"
  | "in_progress"
  | "evaluated"
  | "incomplete"
  | "not_evaluated";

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

  // "Agendado": publicado + ao menos 1 FormAssignment com sessão designada
  // (ProjectSessionAssignment), computado no backend (ver
  // listProjectsService/getProjectByIdService). Independente de `status`, que
  // acompanha o andamento das avaliações.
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