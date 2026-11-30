import React from "react";
import { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";

// O painel (LinkProjectDisciplinesFloatingPanel) só usa id/name/disciplineIds
// do projeto — mantido enxuto de propósito pra aceitar tanto o
// EditProjectItem completo (aberto a partir da página de detalhe) quanto o
// DisciplineProjectLink mais leve (aberto a partir do card de projeto
// vinculado na página de detalhe da Disciplina).
export type LinkProjectDisciplinesTarget = Pick<
  EditProjectItem,
  "id" | "name" | "disciplineIds"
>;

// Floating panel (não sidebar) — sem onExited, fecha direto.
export interface LinkProjectDisciplinesContextValue {
  isOpen: boolean;
  project: LinkProjectDisciplinesTarget | null;
  open: (project: LinkProjectDisciplinesTarget) => void;
  close: () => void;
}

export interface LinkProjectDisciplinesProviderProps {
  children: React.ReactNode;
}
