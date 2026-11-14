import type { PublicDisciplineItem } from "@/features/events/types/event.public.types";

// Contrato da API pública de projetos (`GET /api/public/projects/**` e `.../events/:slug/projects`).
// Fonte única dos tipos públicos de projeto (os tipos de mock antigos foram removidos).
// Não existe `status` do projeto no contrato público (o status do backend ainda é um stub).

export interface PublicProjectItem {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  avatarUrl: string | null;
  eventSlug: string;
  eventName: string;
  /** ISO-8601 UTC — base da ordenação "mais recente". */
  createdAt: string;
  /** Média final na escala `maxScore`; `null` até o organizador publicar os resultados (ou projeto sem nota). */
  avgGrade: number | null;
  /** `null` até o organizador publicar os resultados. */
  evaluationsCount: number | null;
  /** Escala do `avgGrade` (ex.: 10); `null` até o organizador publicar os resultados. */
  maxScore: number | null;
}

/** Integrante do grupo — sem RA e sem e-mail (dado pessoal). */
export interface PublicGroupMember {
  id: string;
  name: string;
  avatarUrl: string | null;
  isLeader: boolean;
}

export interface PublicProjectEventRef {
  slug: string;
  name: string;
  avatarUrl: string | null;
}

/**
 * Avaliação ENVIADA exibível (não-enviadas/não-compareceu nunca vêm). Nome/avatar `null` quando o evento é anônimo
 * (exceto para a gestão). `finalGrade` está na mesma escala do `maxScore` do projeto.
 */
export interface PublicProjectEvaluation {
  id: string;
  evaluatorName: string | null;
  evaluatorAvatarUrl: string | null;
  finalGrade: number | null;
  generalFeedback: string | null;
  /** Só `true` para a gestão: o comentário está escondido do público. */
  feedbackHidden: boolean;
  submittedAt: string | null;
}

/** `manager` = organizador, quem gerencia avaliações do evento ou admin. */
export type PublicEvaluationsAudience = "public" | "author" | "manager";

/** Por que a lista está como está (dirige o estado vazio). */
export type PublicEvaluationsAccessState =
  | "visible"
  | "no_evaluations"
  | "event_not_finished"
  | "results_unpublished"
  | "authors_only";

export interface PublicEvaluationsAccess {
  state: PublicEvaluationsAccessState;
  audience: PublicEvaluationsAudience;
  /** Gestão vendo antes de publicar: o público ainda não vê nota nem avaliações. */
  preview: boolean;
  /** "Avaliações públicas" ligado no evento. */
  feedbackPublic: boolean;
  evaluatorsAnonymous: boolean;
  /** Id do evento para tornar as avaliações públicas daqui; `null` sem `canManageSettings` (ou já públicas/arquivado). */
  settingsEventId: string | null;
  /** Id do evento para publicar os resultados (pós-evento); só na prévia e com `canPublish`. */
  publishEventId: string | null;
}

export interface PublicProjectDetails extends PublicProjectItem {
  /** Slug vigente. Diferente do da URL ⇒ `navigate(replace)`. */
  canonicalSlug: string;
  event: PublicProjectEventRef;
  /** `[]` quando o evento escondeu as disciplinas. */
  disciplines: PublicDisciplineItem[];
  groupMembers: PublicGroupMember[];
  /** `[]` quando não há o que o visitante possa ver — o motivo vem em `evaluationsAccess.state`. */
  evaluations: PublicProjectEvaluation[];
  evaluationsAccess: PublicEvaluationsAccess;
}

/** Posição do ranking (empate divide a posição: 1, 1, 3) — a lista vem `[]` até algum evento publicar os resultados. */
export interface PublicProjectRankingItem {
  rank: number;
  id: string;
  slug: string;
  name: string;
  avatarUrl: string | null;
  avgGrade: number | null;
  evaluationsCount: number | null;
  /** Escala do `avgGrade`. */
  maxScore: number | null;
  /** Disciplinas do projeto; vazio com disciplinas ocultas no evento. */
  disciplines: { id: string; name: string }[];
}

export interface PublicProjectRankingEvent {
  slug: string;
  name: string;
  avatarUrl: string | null;
  projectsCount: number;
  /** 0 quando o evento oculta as disciplinas. */
  disciplinesCount: number;
  /** ISO — o evento sai do Top 10 três meses depois desta data. */
  publishedAt: string;
}

/** Um item de `data` em `GET /public/projects/ranking`: o top N de um evento. */
export interface PublicProjectEventRanking {
  event: PublicProjectRankingEvent;
  items: PublicProjectRankingItem[];
}

/** Extras do `meta` das listas de projeto: a ordenação realmente aplicada (`gradeDesc/gradeAsc` hoje caem em `dateDesc`). */
export interface PublicProjectListMeta {
  sort: string;
  /** Disciplina do filtro `discipline`; `null` se o id não existir, ausente sem filtro. */
  discipline?: { id: string; name: string } | null;
}
