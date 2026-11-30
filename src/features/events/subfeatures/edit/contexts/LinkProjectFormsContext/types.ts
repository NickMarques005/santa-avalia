import React from "react";
import { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";

// Painel "Vincular Formulário" (lado Projeto): só adiciona vínculos novos, como
// AlterFormLinkedProjectsContext (lado Form).
export interface LinkProjectFormsContextValue {
  isOpen: boolean;
  project: EditProjectItem | null;
  open: (project: EditProjectItem) => void;
  close: () => void;
}

export interface LinkProjectFormsProviderProps {
  children: React.ReactNode;
}
