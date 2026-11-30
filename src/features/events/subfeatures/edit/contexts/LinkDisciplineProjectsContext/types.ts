import React from "react";
import { EditDisciplineDetail } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";

// O painel (LinkDisciplineProjectsFloatingPanel) só usa id/name da
// disciplina — mantido enxuto de propósito pra aceitar tanto o
// EditDisciplineDetail completo (aberto a partir da página de detalhe)
// quanto o ProjectDisciplineLink mais leve (aberto a partir do card de
// disciplina vinculada na página de detalhe do Projeto).
export type LinkDisciplineProjectsTarget = Pick<EditDisciplineDetail, "id" | "name">;

// Floating panel (não sidebar) — sem onExited, fecha direto. Espelha
// LinkProjectDisciplinesContext (lado Projeto), na direção inversa: aqui é
// "escolher projetos pra anexar a esta disciplina".
export interface LinkDisciplineProjectsContextValue {
  isOpen: boolean;
  discipline: LinkDisciplineProjectsTarget | null;
  open: (discipline: LinkDisciplineProjectsTarget) => void;
  close: () => void;
}

export interface LinkDisciplineProjectsProviderProps {
  children: React.ReactNode;
}
