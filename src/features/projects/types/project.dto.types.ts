// project.dto.types.ts
import { ProjectGroupMember } from "../../../shared/types/project/project.types";

// POST events/:eventId/projects — sem `status` (nunca aceito pelo backend,
// é sempre calculado/derivado).
export interface CreateProjectDto {
  name: string;
  description?: string;
  image?: { url: string; imageId: string | null } | null;
  avatarUrl?: string;
  groupMembers: ProjectGroupMember[];
  disciplineIds?: string[];
}

// PATCH events/:eventId/projects/:id — disciplineIds aqui substitui o
// array inteiro (adicionar E remover numa chamada só), usado tanto pelo
// sidebar de edição básica quanto pelo painel "Anexar Disciplinas".
export type UpdateProjectDto = Partial<CreateProjectDto> & {
  submissionDate?: string | null;
};
