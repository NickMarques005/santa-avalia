import type { AwardIcon } from "@/features/awards/types/award.types";

/** ready = ainda não divulgado; published = já divulgado. */
export type ResultPreviewStatus = "ready" | "published";

/** management = vê as notas antes e depois da divulgação; participant = não recebe nota nenhuma. */
export type ResultPreviewAudience = "management" | "participant";

export interface ResultPreviewProject {
  id: string;
  name: string;
  score: number;
}

export interface ResultPreviewAward {
  id: string;
  name: string;
  icon: AwardIcon;
  projectName: string;
  disciplineName: string | null;
}

export interface ResultPreviewIllustrationProps {
  eventName: string;
  status: ResultPreviewStatus;
  audience: ResultPreviewAudience;
  /** `settings.evaluation.showGradesToPublic`: sem ela, a página pública não mostra nota. */
  gradesPublic: boolean;
  maxScore: number;
  /** Até 5, em ordem alfabética; com menos de 3, entram linhas de placeholder. */
  projects: ResultPreviewProject[];
  /** Só o destaque (1); vazio vira o card tracejado "Nenhuma premiação definida". */
  awards: ResultPreviewAward[];
}
