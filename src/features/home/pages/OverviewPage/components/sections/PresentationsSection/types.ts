import type { AwardIcon } from "@/features/awards/types/award.types";
import type { PresentationPeriod, PresentationStatus } from "@/features/presentations/types/presentation.types";

// Formato do futuro GET /presentations/me/home (hoje vem do mock).

export interface HomeLivePresentation {
  id: string;
  name: string;
  image: string | null;
  /** Projeto da vez; null = entre um projeto e outro. */
  currentProject: { name: string; image: string | null } | null;
  presentedCount: number;
  projectCount: number;
  /** Avaliações minhas ainda não enviadas nesta apresentação. */
  myPendingCount: number;
  /** Avaliação do projeto da vez que é minha (atalho "Avaliar agora"). */
  myCurrentEvaluationId: string | null;
  canManage: boolean;
}

export type HomeReadinessKey = "projects" | "forms" | "evaluators";

export interface HomeUpcomingPresentation {
  id: string;
  name: string;
  image: string | null;
  startDate: string;
  projectCount: number;
  participantCount: number;
  canManage: boolean;
  /** Só para quem gerencia: o que falta para começar. */
  readiness: { key: HomeReadinessKey; ok: boolean }[];
}

export type HomePresentationActionKind =
  | "overdue"
  | "evaluate"
  | "claim"
  | "unassigned"
  | "outdated_forms"
  | "setup";

export interface HomePresentationAction {
  kind: HomePresentationActionKind;
  presentationId: string;
  presentationName: string;
  count: number;
  /** Quando é uma avaliação só, o atalho vai direto para ela. */
  evaluationId?: string | null;
}

export interface HomeRecentPresentation {
  id: string;
  name: string;
  image: string | null;
  status: PresentationStatus;
  period: PresentationPeriod | null;
  projectCount: number;
  /** Encerrada e com resultado visível para mim. */
  resultsAvailable: boolean;
}

export interface HomePresentationResult {
  id: string;
  name: string;
  finishedAt: string;
  average: number | null;
  maxGrade: number;
  /** Prêmios com projeto (gestão: sempre; participante: depois de divulgados). Sem pódio. */
  awards: { id: string; name: string; icon: AwardIcon; winners: { projectId: string; name: string; image: string | null }[] }[];
}

export interface HomePresentations {
  live: HomeLivePresentation[];
  upcoming: HomeUpcomingPresentation | null;
  /** Já ordenadas por urgência. */
  actions: HomePresentationAction[];
  recent: HomeRecentPresentation[];
  lastResult: HomePresentationResult | null;
}
