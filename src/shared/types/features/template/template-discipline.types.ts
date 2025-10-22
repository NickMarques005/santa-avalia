import { Discipline } from "../discipline/discipline.types";

export interface TemplateDiscipline extends Discipline {
  createdAt?: string;
  updatedAt?: string;
  createdBy?: string;
  updatedBy?: string;
}

export interface CreateTemplateDisciplineDto {
  title: string;
  description?: string;
  content?: any;
  tags?: string[];
}

export interface UpdateTemplateDisciplineDto {
  title?: string;
  description?: string;
  content?: any;
  tags?: string[];
}