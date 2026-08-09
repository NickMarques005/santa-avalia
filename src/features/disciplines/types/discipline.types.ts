import { WithAudit } from "../../../shared/types/audit/audit.types";
import { WithLifecycle } from "../../../shared/types/lifecycle/lifecycle.types";
import { DynamicImage } from "../../../shared/types/features/image/image.types";

export interface DisciplineBase {
  id: string;
  image?: DynamicImage;
  avatarUrl?: string;
  name: string;
  description?: string;
  isTemplate?: boolean;
  academicResponsibleName?: string;
  academicResponsibleAvatarUrl?: string;
}

export type Discipline = WithAudit<WithLifecycle<DisciplineBase>>;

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
