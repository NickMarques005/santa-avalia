import { WithAudit } from "../../../shared/types/audit/audit.types";
import { DynamicImage } from "../../../shared/types/features/image/image.types";

// Snapshot de responsável acadêmico — não é uma entidade/usuário real, só um
// retrato (nome + avatar + username opcional) no momento em que foi
// adicionado à disciplina. `id`/`username` só existem quando a origem foi um
// membro do evento selecionado via busca; ausentes quando criado do zero.
export interface AcademicResponsible {
  id?: string;
  name: string;
  avatarUrl?: string;
  username?: string;
}

export interface DisciplineBase {
  id: string;
  image?: DynamicImage;
  avatarUrl?: string;
  name: string;
  description?: string;
  isTemplate?: boolean;
  // Uma disciplina pode ter múltiplos responsáveis (coordenadores/professores).
  // Sempre um array (nunca null/undefined) — vazio quando não há nenhum.
  academicResponsibles: AcademicResponsible[];
}

// Disciplina de evento não suporta arquivamento (diferente de Template de
// Disciplina, que legitimamente usa) — ver texto de tarefas do backend sobre
// o bug de arquivamento indevido persistido nesse recurso.
export type Discipline = WithAudit<DisciplineBase>;

export interface DisciplineItem {
  id: string;
  imageUrl?: string;
  avatarUrl?: string;
  description?: string;
  name: string;
}

// Campos calculados/agregados no backend
export interface DisciplineComputedFields {
  projectsCount: number;
  evaluatorsCount?: number;
}
