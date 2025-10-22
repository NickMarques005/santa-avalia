
import { WithAudit } from "../../audit/audit.types";
import { CompactDisciplineView } from "../discipline/discipline.types";
import { DynamicImage } from "../image/image.types";

export type ProjectStatus = "draft" | "submitted" | "presented" | "not_presented";

export type ProjectImage = DynamicImage;

/** Membro do grupo */
export interface ProjectGroupMember {
  id: string;
  name: string;
  email?: string | null;
  ra?: string | null;      // registro acadêmico (caso necessário)
  avatar?: string | null;
  isLeader?: boolean;
}

/** Campos básicos do projeto */
export interface ProjectBase {
  id: string;
  name: string;
  image?: ProjectImage
  description?: string | null;
  groupMembers: ProjectGroupMember[];
  formIds: string[];       // forms aplicados ao projeto
  eventId: string;         // evento
  disciplineIds?: string[]; // disciplinas relacionadas
  totalGrade?: number | null;
  status?: ProjectStatus;
  submissionDate?: string | null; // ISO string
  compactDisciplines?: CompactDisciplineView[];
  evaluationIds?: string[];
}

export interface CompactProjectView {
  id: string;
  imageUrl?: string;
  name: string;
  status?: ProjectStatus;
}

/** Projeto com audit (createdAt/updatedAt) */
export type Project = WithAudit<ProjectBase>;