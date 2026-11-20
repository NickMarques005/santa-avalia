import type { FormThemeColor } from "@/features/form/types/form-theme.types";

/**
 * De onde o painel foi aberto:
 * - `project`: pelo card de um projeto — o form vai só para ele, vinculando direto da lista.
 * - `global`: pela seção/visão geral — escolhe o form e depois para quais projetos (todos ou específicos).
 */
export type LinkPresentationFormScope =
  | { mode: "project"; projectId: string }
  | { mode: "global"; preselectedProjectIds?: string[] };

export interface PickedLibraryForm {
  id: string;
  title: string;
  themeColor?: FormThemeColor | null;
}
