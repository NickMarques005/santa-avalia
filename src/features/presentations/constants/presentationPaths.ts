import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";

export type PresentationTab = "geral" | "resultados" | "recursos" | "configuracoes";

/** Página de uma apresentação (dentro de "Minhas apresentações"), já na aba pedida. */
export const presentationPath = (presentationId: string, tab: PresentationTab = "geral") =>
  `${CompleteDesktopPaths.WORKSPACE_MY_PRESENTATIONS}/${presentationId}/${tab}`;
