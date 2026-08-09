import { Discipline } from "../../disciplines/types/discipline.types";

export interface TemplateDiscipline extends Discipline {
  usageCount: number;
  lastUsedAt?: string | null;
  isOfficial?: boolean;
  category?: string;
}

export interface CreateTemplateDisciplineDto {
  name: string;
  description?: string;
  avatarUrl?: string;
  isOfficial?: boolean;
  category?: string;
}

export interface UpdateTemplateDisciplineDto {
  name?: string;
  description?: string;
  avatarUrl?: string;
  category?: string;
}

export interface ApplyTemplateDisciplineDto {
  templateId: string;
  eventId: string;
}