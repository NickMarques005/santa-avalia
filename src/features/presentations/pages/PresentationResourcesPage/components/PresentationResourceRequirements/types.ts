import type { Presentation, PresentationProject } from "@/features/presentations/types/presentation.types";

export interface PresentationResourceRequirementsProps {
  presentation: Presentation;
  projects: PresentationProject[];
  // Lista de avaliadores externos só existe para quem gerencia (o endpoint responde 403 aos demais).
  canManage: boolean;
}

// done: cumprido · pending: obrigatório faltando · locked: depende de outro · empty: complementar sem nada ainda
export type RequirementStatus = "done" | "pending" | "locked" | "empty";

export type RequirementId = "projects" | "forms" | "members" | "externalEvaluators" | "disciplines";

export interface RequirementItem {
  id: RequirementId;
  label: string;
  meta: string;
  status: RequirementStatus;
  // Seção para onde o item leva ao ser clicado.
  targetId: string;
}

export type RequirementsTone = "pending" | "ready" | "locked";

export interface RequirementsSummary {
  done: number;
  total: number;
  tone: RequirementsTone;
  title: string;
  description: string;
}
