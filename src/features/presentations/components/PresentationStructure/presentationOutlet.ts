import { useOutletContext } from "react-router-dom";
import type { Presentation, PresentationProject } from "@/features/presentations/types/presentation.types";

/** O que a moldura (PresentationStructure) passa para as abas via <Outlet context>. */
export interface PresentationOutletContext {
  presentation: Presentation;
  projects: PresentationProject[];
  isLoadingProjects: boolean;
  /** Criador, participante com canManage ou administrador (mesma regra do backend). */
  canManage: boolean;
  /** Estrutura (projetos, forms, remover membros) só muda em rascunho. */
  isDraft: boolean;
  /** Gestão: desde que começou; participante: depois de encerrada. */
  canViewResults: boolean;
  /** Motivo de não poder iniciar ainda (null = pronta). */
  startBlocker: string | null;
  /** Abre o painel "Editar apresentação" (avatar, nome, descrição, período) — fica na moldura. */
  openEditInfo: () => void;
}

export const usePresentationOutlet = () => useOutletContext<PresentationOutletContext>();
